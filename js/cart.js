// سلة التسوق - إدارة الطلبات
let cart = [];
let orderNumber = 1;
const TAX_RATE = 0; // نسبة الضريبة 15%

// إضافة صنف إلى سلة التسوق
const addToCart = (item) => {
    // البحث عن الصنف في السلة
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    
    if (existingItem) {
        // زيادة الكمية إذا كان الصنف موجوداً بالفعل
        existingItem.quantity += 1;
    } else {
        // إضافة الصنف إلى السلة إذا لم يكن موجوداً
        cart.push({
            ...item,
            quantity: 1
        });
    }
    
    // تحديث عرض السلة
    updateCartDisplay();
    // تحديث ملخص الطلب
    updateOrderSummary();
};

// تحديث كمية صنف في السلة
const updateItemQuantity = (itemId, newQuantity) => {
    // التأكد من أن الكمية الجديدة عدد صحيح موجب
    newQuantity = parseInt(newQuantity);
    if (isNaN(newQuantity) || newQuantity < 1) {
        newQuantity = 1;
    }
    
    // تحديث الكمية
    const itemIndex = cart.findIndex(item => item.id === itemId);
    if (itemIndex !== -1) {
        cart[itemIndex].quantity = newQuantity;
        updateCartDisplay();
        updateOrderSummary();
    }
};

// حذف صنف من السلة
const removeFromCart = (itemId) => {
    cart = cart.filter(item => item.id !== itemId);
    updateCartDisplay();
    updateOrderSummary();
};

// تحديث عرض السلة في واجهة المستخدم
const updateCartDisplay = () => {
    const orderItemsContainer = document.getElementById('order-items-container');
    
    // إذا كانت السلة فارغة
    if (cart.length === 0) {
        orderItemsContainer.innerHTML = '<div class="empty-order-message">لم يتم إضافة أصناف بعد</div>';
        return;
    }
    
    // عرض الأصناف في السلة
    orderItemsContainer.innerHTML = '';
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        orderItem.innerHTML = `
            <div class="order-item-info">
                <div class="order-item-name">${item.name}</div>
                <div class="order-item-price">${item.price.toFixed(2)} ج س</div>
            </div>
            <div class="order-item-actions">
                <div class="quantity-control">
                    <button class="quantity-btn decrease">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn increase">+</button>
                </div>
                <div class="order-item-total">${itemTotal.toFixed(2)} ج س</div>
                <div class="remove-item"><i class="fas fa-trash"></i></div>
            </div>
        `;
        
        // إضافة مستمعي الأحداث للأزرار
        const decreaseBtn = orderItem.querySelector('.decrease');
        const increaseBtn = orderItem.querySelector('.increase');
        const removeBtn = orderItem.querySelector('.remove-item');
        
        decreaseBtn.addEventListener('click', () => {
            if (item.quantity > 1) {
                updateItemQuantity(item.id, item.quantity - 1);
            }
        });
        
        increaseBtn.addEventListener('click', () => {
            updateItemQuantity(item.id, item.quantity + 1);
        });
        
        removeBtn.addEventListener('click', () => {
            removeFromCart(item.id);
        });
        
        orderItemsContainer.appendChild(orderItem);
    });
};

// حساب المجموع الفرعي للطلب (قبل الضريبة)
const calculateSubtotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
};

// حساب الضريبة
const calculateTax = (subtotal) => {
    return subtotal * TAX_RATE;
};

// حساب المجموع النهائي
const calculateTotal = (subtotal, tax) => {
    return subtotal + tax;
};

// تحديث ملخص الطلب في واجهة المستخدم
const updateOrderSummary = () => {
    const subtotal = calculateSubtotal();
    const tax = calculateTax(subtotal);
    const total = calculateTotal(subtotal, tax);
    
    document.getElementById('subtotal').textContent = `${subtotal.toFixed(2)} ج س`;
    document.getElementById('tax').textContent = `${tax.toFixed(2)} ج س`;
    document.getElementById('total').textContent = `${total.toFixed(2)} ج س`;
};

// إلغاء الطلب الحالي
const cancelOrder = () => {
    cart = [];
    updateCartDisplay();
    updateOrderSummary();
};

// إنهاء الطلب وإنشاء الفاتورة
const completeOrder = () => {
    if (cart.length === 0) {
        alert('لا يمكن تقديم الطلب، السلة فارغة!');
        return;
    }
    
    // إنشاء الفاتورة
    createReceipt();
    
    // عرض نافذة الفاتورة
    const receiptModal = document.getElementById('receipt-modal');
    receiptModal.classList.add('active');
    
    // زيادة رقم الطلب للطلب التالي
    orderNumber++;
    document.getElementById('order-id').textContent = orderNumber;
    
    // إفراغ السلة للطلب التالي
    cart = [];
    updateCartDisplay();
    updateOrderSummary();
};

// تهيئة وظائف السلة
const initCart = () => {
    // إضافة مستمعي الأحداث لأزرار الطلب
    document.getElementById('cancel-order').addEventListener('click', cancelOrder);
    document.getElementById('complete-order').addEventListener('click', completeOrder);
    
    // إضافة مستمعي الأحداث لأزرار طريقة الدفع
    const paymentButtons = document.querySelectorAll('.payment-btn');
    paymentButtons.forEach(button => {
        button.addEventListener('click', () => {
            paymentButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });
    
    // عرض رقم الطلب الحالي
    document.getElementById('order-id').textContent = orderNumber;
    
    // تهيئة عرض السلة
    updateCartDisplay();
    updateOrderSummary();
};
