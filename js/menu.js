// بيانات قائمة الطعام والمشروبات
const menuData = {
    main: [
        {
            id: 1,
            name: "برجر لحم",
            price: 35.00,
            category: "main",
            image: "img/items/burger.jpeg"
        },
        {
            id: 2,
            name: " كبده",
            price: 30.00,
            category: "main",
            image: "img/items/download (5).jpg"
        },
        {
            id: 3,
            name: "بيتزا مارجريتا",
            price: 45.00,
            category: "main",
            image: "img/items/pizza.jpeg"
        },
        {
            id: 4,
            name: " فول",
            price: 50.00,
            category: "main",
            image: "img/items/crispy.png"
        },
        
        {
            id: 5,
            name: "شاورما لحم",
            price: 28.00,
            category: "main",
            image: "img/items/shawarma.jpeg"
        },
        {
            id: 6,
            name: " طعميه",
            price: 25.00,
            category: "main",
            image: "img/items/download (4).jpg"
        }
    ],
    appetizers: [
        {
            id: 7,
            name: "حمص",
            price: 15.00,
            category: "appetizers",
            image: "img/items/hummus.jpeg"
        },
        {
            id: 8,
            name: "سلطه",
            price: 15.00,
            category: "appetizers",
            image: "img/items/salata.jpg"
        },
        {
            id: 9,
            name: "سلطة روب",
            price: 18.00,
            category: "appetizers",
            image: "img/items/salata roop.jpg"
        },
        {
            id: 10,
            name: "بطاطس مقلية",
            price: 12.00,
            category: "appetizers",
            image: "img/items/download (3).jpg"
        }
    ],
    drinks: [
        {
            id: 11,
            name: "كولا",
            price: 7.00,
            category: "drinks",
            image: "img/items/coca cola.png"
        },
        {
            id: 12,
            name: "عصير برتقال",
            price: 12.00,
            category: "drinks",
            image: "img/items/orange_juice.jpeg"
        },
        {
            id: 13,
            name: "شاي",
            price: 5.00,
            category: "drinks",
            image: "img/items/tea.jpeg"
        },
        {
            id: 14,
            name: "قهوة",
            price: 8.00,
            category: "drinks",
            image: "img/items/coffee.jpeg"
        }
    ],
    desserts: [
        {
            id: 15,
            name: "كنافة",
            price: 20.00,
            category: "desserts",
            image: "img/items/download.jpg"
        },
        {
            id: 16,
            name: "بسبوسه",
            price: 15.00,
            category: "desserts",
            image: "img/items/download (1).jpg"
        },
        {
            id: 17,
            name: "بلح شام ",
            price: 18.00,
            category: "desserts",
            image: "img/items/images.jpg"
        }
    ]
};

// الحصول على جميع الأصناف في مصفوفة واحدة
const getAllItems = () => {
    return [
        ...menuData.main,
        ...menuData.appetizers,
        ...menuData.drinks,
        ...menuData.desserts
    ];
};

// عرض الأصناف في واجهة المستخدم
const displayMenuItems = (items) => {
    const menuContainer = document.getElementById('menu-items-container');
    menuContainer.innerHTML = '';

    if (items.length === 0) {
        menuContainer.innerHTML = '<div class="no-items">لا توجد أصناف متطابقة مع البحث</div>';
        return;
    }

    items.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.dataset.id = item.id;

        // استخدام صورة افتراضية في حالة عدم وجود الصورة الأصلية
        const imageSrc = item.image || 'img/items/default.jpg';

        menuItem.innerHTML = `
            <img src="${imageSrc}" alt="${item.name}" class="menu-item-image" onerror="this.src='img/items/default.jpg'">
            <div class="menu-item-info">
                <div class="menu-item-name">${item.name}</div>
                <div class="menu-item-price">${item.price.toFixed(2)} ج س</div>
            </div>
        `;

        menuItem.addEventListener('click', () => {
            addToCart(item);
        });

        menuContainer.appendChild(menuItem);
    });
};

// تصفية الأصناف حسب الفئة
const filterItemsByCategory = (category) => {
    if (category === 'all') {
        return getAllItems();
    } else {
        return menuData[category] || [];
    }
};

// البحث في الأصناف
const searchItems = (query) => {
    query = query.trim().toLowerCase();
    if (!query) {
        return getAllItems();
    }

    return getAllItems().filter(item => 
        item.name.toLowerCase().includes(query)
    );
};

// تهيئة عناصر القائمة
const initMenu = () => {
    // عرض جميع الأصناف عند تحميل الصفحة
    displayMenuItems(getAllItems());

    // إضافة مستمعي الأحداث لأزرار الفئات
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            // إزالة الفئة النشطة من جميع الأزرار
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            // إضافة الفئة النشطة للزر المضغوط
            button.classList.add('active');

            // تصفية وعرض الأصناف حسب الفئة المحددة
            const category = button.dataset.category;
            const filteredItems = filterItemsByCategory(category);
            displayMenuItems(filteredItems);
        });
    });

    // إضافة مستمع الحدث لحقل البحث
    const searchInput = document.getElementById('search-input');
    const searchButton = document.querySelector('.search-btn');

    const performSearch = () => {
        const query = searchInput.value;
        const searchResults = searchItems(query);
        displayMenuItems(searchResults);
    };

    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    searchButton.addEventListener('click', performSearch);
};
