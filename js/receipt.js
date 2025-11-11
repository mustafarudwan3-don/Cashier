// وظائف إنشاء وطباعة الفاتورة

// إنشاء الفاتورة
const createReceipt = () => {
    const receiptContent = document.getElementById('receipt-content');
    const subtotal = calculateSubtotal();
    const tax = calculateTax(subtotal);
    const total = calculateTotal(subtotal, tax);
    
    // الحصول على طريقة الدفع المحددة
    const paymentMethod = document.querySelector('.payment-btn.active').dataset.payment;
    const paymentMethodText = paymentMethod === 'cash' ? 'نقداً' : 'بنكك';
    
    // الحصول على التاريخ والوقت الحالي
    const now = new Date();
    const dateOptions = { year: 'numeric', month: 'numeric', day: 'numeric' };
    const timeOptions = { hour: '2-digit', minute: '2-digit' };
    const dateStr = now.toLocaleDateString('en-SA', dateOptions);
    const timeStr = now.toLocaleTimeString('en-SA', timeOptions);
    
    // إنشاء محتوى الفاتورة
    let receiptHTML = `
        <div class="receipt-header">
            <h2>مطعم الكاهلي</h2>
            <p>رقم الطلب: ${orderNumber}</p>
            <p>التاريخ: ${dateStr}</p>
            <p>الوقت: ${timeStr}</p>
        </div>
        <div class="receipt-items">
            <div class="receipt-item receipt-header-row">
                <span>الصنف</span>
                <span>الكمية</span>
                <span>السعر</span>
                <span>المجموع</span>
            </div>
    `;
    
    // إضافة الأصناف إلى الفاتورة
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        receiptHTML += `
            <div class="receipt-item">
                <span>${item.name}</span>
                <span>${item.quantity}</span>
                <span>${item.price.toFixed(2)}</span>
                <span>${itemTotal.toFixed(2)}</span>
            </div>
        `;
    });
    
    // إضافة ملخص الفاتورة
    receiptHTML += `
        <div class="receipt-summary">
            <div class="receipt-item">
                <span>المجموع الفرعي:</span>
                <span></span>
                <span></span>
                <span>${subtotal.toFixed(2)} ج س</span>
            </div>
            <div class="receipt-item">
                <span>الضريبة (0%):</span>
                <span></span>
                <span></span>
                <span>${tax.toFixed(2)} ج س</span>
            </div>
            <div class="receipt-item receipt-total">
                <span>الإجمالي:</span>
                <span></span>
                <span></span>
                <span>${total.toFixed(2)} ج س</span>
            </div>
        </div>
        <div class="receipt-footer">
            <p>طريقة الدفع: ${paymentMethodText}</p>
            <p>شكراً لزيارتكم!</p>
        </div>
    `;
    
    receiptContent.innerHTML = receiptHTML;
};

// طباعة الفاتورة
const printReceipt = () => {
    const receiptContent = document.getElementById('receipt-content').innerHTML;
    
    // إنشاء نافذة طباعة
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
        <head>
            <title>فاتورة - مطعم الكاهلي</title>
            <style>
                body {
                    font-family: 'Arial', sans-serif;
                    direction: rtl;
                    padding: 20px;
                }
                .receipt {
                    width: 80mm;
                    margin: 0 auto;
                    font-size: 12px;
                }
                .receipt-header {
                    text-align: center;
                    margin-bottom: 20px;
                }
                .receipt-item {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 5px;
                }
                .receipt-header-row {
                    font-weight: bold;
                    border-bottom: 1px solid #000;
                    margin-bottom: 10px;
                    padding-bottom: 5px;
                }
                .receipt-summary {
                    border-top: 1px dashed #000;
                    margin-top: 10px;
                    padding-top: 10px;
                }
                .receipt-total {
                    font-weight: bold;
                    margin-top: 5px;
                }
                .receipt-footer {
                    text-align: center;
                    margin-top: 20px;
                    border-top: 1px dashed #000;
                    padding-top: 10px;
                }
                @media print {
                    body {
                        width: 80mm;
                    }
                }
            </style>
        </head>
        <body>
            <div class="receipt">
                ${receiptContent}
            </div>
            <script>
                window.onload = function() {
                    window.print();
                    setTimeout(function() {
                        window.close();
                    }, 500);
                };
            </script>
        </body>
        </html>
    `);
    printWindow.document.close();
};

// تهيئة وظائف الفاتورة
const initReceipt = () => {
    // إضافة مستمع الحدث لزر الطباعة
    document.getElementById('print-receipt').addEventListener('click', printReceipt);
    
    // إضافة مستمعي الأحداث لإغلاق نافذة الفاتورة
    const receiptModal = document.getElementById('receipt-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    const closeReceiptBtn = document.getElementById('close-receipt');
    
    const closeModal = () => {
        receiptModal.classList.remove('active');
    };
    
    closeModalBtn.addEventListener('click', closeModal);
    closeReceiptBtn.addEventListener('click', closeModal);
    
    // إغلاق النافذة عند النقر خارجها
    receiptModal.addEventListener('click', (e) => {
        if (e.target === receiptModal) {
            closeModal();
        }
    });
};
