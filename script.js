// Language translations
const translations = {
    el: {
        'hero-title': 'Αγοράστε από Τοπικά Μαγαζιά & Στείλτε σε Αγαπημένους',
        'hero-subtitle': 'Σύνδεση με μαγαζιά σε όλη την Ελλάδα - Διανομή στο σπίτι',
        'cta-btn': 'Ξεκινήστε τώρα',
        'stores-title': 'Επιλέξτε Κατάστημα',
        'products-title': 'Διαθέσιμα Προϊόντα',
        'cart-title': 'Καλάθι Αγορών',
        'send-title': 'Αποστολή σε Συγγενή',
        'cart-total': 'Σύνολο: €0.00',
        'checkout-btn': 'Ολοκλήρωση Αγοράς',
        'footer-about': 'Σχετικά με μας',
        'footer-text': 'BeMarket είναι μια πλατφόρμα που συνδέει αγοραστές με τοπικά μαγαζιά για γρήγορη και ασφαλή διανομή.',
        'footer-contact': 'Επικοινωνία',
        'footer-follow': 'Ακολουθήστε μας',
        'footer-copyright': '© 2024 BeMarket. Όλα τα δικαιώματα διατηρούνται.',
        'search-placeholder': '🔍 Αναζήτηση καταστήματος...',
        'relative-name': 'Όνομα συγγενή',
        'relative-email': 'Email συγγενή',
        'relative-phone': 'Τηλέφωνο συγγενή',
        'relative-address': 'Διεύθυνση παράδοσης',
        'message': 'Προσωπικό μήνυμα (προαιρετικό)',
        'submit-btn': 'Αποστολή'
    },
    en: {
        'hero-title': 'Shop from Local Stores & Send to Loved Ones',
        'hero-subtitle': 'Connect with stores across Greece - Home delivery',
        'cta-btn': 'Get Started',
        'stores-title': 'Select a Store',
        'products-title': 'Available Products',
        'cart-title': 'Shopping Cart',
        'send-title': 'Send to Relative',
        'cart-total': 'Total: €0.00',
        'checkout-btn': 'Complete Purchase',
        'footer-about': 'About Us',
        'footer-text': 'BeMarket is a platform that connects buyers with local stores for fast and safe delivery.',
        'footer-contact': 'Contact',
        'footer-follow': 'Follow Us',
        'footer-copyright': '© 2024 BeMarket. All rights reserved.',
        'search-placeholder': '🔍 Search store...',
        'relative-name': 'Relative\'s Name',
        'relative-email': 'Relative\'s Email',
        'relative-phone': 'Relative\'s Phone',
        'relative-address': 'Delivery Address',
        'message': 'Personal Message (optional)',
        'submit-btn': 'Send'
    }
};

// Sample stores data
const storesData = [
    {
        id: 1,
        name: 'Fresh Market',
        city: 'Athens',
        address: 'Πατησίων 100, Αθήνα',
        image: 'https://images.unsplash.com/photo-1578916506713-e8fc63361b15?w=300&h=200&fit=crop',
        rating: 4.8,
        category: 'Φρούτα & Λαχανικά'
    },
    {
        id: 2,
        name: 'Daily Shop',
        city: 'Thessaloniki',
        address: 'Τσιμισκή 50, Θεσσαλονίκη',
        image: 'https://images.unsplash.com/photo-1578916506713-e8fc63361b15?w=300&h=200&fit=crop',
        rating: 4.6,
        category: 'Καθημερινά Είδη'
    },
    {
        id: 3,
        name: 'Quality Foods',
        city: 'Patras',
        address: 'Αγ. Νικολάου 75, Πάτρα',
        image: 'https://images.unsplash.com/photo-1590521354265-3f3e5ad80b99?w=300&h=200&fit=crop',
        rating: 4.7,
        category: 'Τρόφιμα'
    },
    {
        id: 4,
        name: 'Market Plus',
        city: 'Larissa',
        address: 'Λάρισης 45, Λάρισα',
        image: 'https://images.unsplash.com/photo-1578916506713-e8fc63361b15?w=300&h=200&fit=crop',
        rating: 4.5,
        category: 'Γενικό Εμπόριο'
    },
    {
        id: 5,
        name: 'Crete Supermarket',
        city: 'Heraklion',
        address: 'Δεδάλου 30, Ηράκλειο',
        image: 'https://images.unsplash.com/photo-1590521354265-3f3e5ad80b99?w=300&h=200&fit=crop',
        rating: 4.9,
        category: 'Σούπερ Μάρκετ'
    },
    {
        id: 6,
        name: 'Volos Market',
        city: 'Volos',
        address: 'Αργοναυτών 20, Βόλος',
        image: 'https://images.unsplash.com/photo-1578916506713-e8fc63361b15?w=300&h=200&fit=crop',
        rating: 4.4,
        category: 'Τοπικά Προϊόντα'
    }
];

// Sample products data
const productsData = [
    { id: 1, name: 'Μήλα', price: 3.50, image: 'https://images.unsplash.com/photo-1560806674-d257524bad10?w=200&h=200&fit=crop', category: 'Φρούτα' },
    { id: 2, name: 'Ντομάτες', price: 2.50, image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=200&h=200&fit=crop', category: 'Λαχανικά' },
    { id: 3, name: 'Ψωμί', price: 1.50, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=200&h=200&fit=crop', category: 'Αρτοποιία' },
    { id: 4, name: 'Γάλα', price: 1.80, image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=200&h=200&fit=crop', category: 'Γαλακτοκομικά' },
    { id: 5, name: 'Τυρί', price: 5.50, image: 'https://images.unsplash.com/photo-1452894895917-cffd643fbf4b?w=200&h=200&fit=crop', category: 'Γαλακτοκομικά' },
    { id: 6, name: 'Αυγά', price: 3.20, image: 'https://images.unsplash.com/photo-1614707267537-b85faf00021b?w=200&h=200&fit=crop', category: 'Πρωτεΐνες' },
    { id: 7, name: 'Μπανάνες', price: 1.99, image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=200&h=200&fit=crop', category: 'Φρούτα' },
    { id: 8, name: 'Πορτοκάλια', price: 2.99, image: 'https://images.unsplash.com/photo-1582979755802-9e4f1f1e4fb7?w=200&h=200&fit=crop', category: 'Φρούτα' }
];

// Global variables
let currentLanguage = 'el';
let cart = [];
let selectedStore = null;

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeLanguage();
    renderStores();
    renderProducts();
    setupEventListeners();
});

// Language functionality
function initializeLanguage() {
    const savedLang = localStorage.getItem('bemarket-language') || 'el';
    setLanguage(savedLang);
}

function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('bemarket-language', lang);
    
    // Update all elements with translations
    Object.keys(translations[lang]).forEach(key => {
        const element = document.getElementById(key);
        if (element) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
    
    // Update button active states
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`lang-${lang}`).classList.add('active');
}

document.getElementById('lang-el')?.addEventListener('click', () => setLanguage('el'));
document.getElementById('lang-en')?.addEventListener('click', () => setLanguage('en'));

// Render stores
function renderStores() {
    const storesGrid = document.getElementById('stores-grid');
    storesGrid.innerHTML = '';
    
    storesData.forEach(store => {
        const storeCard = document.createElement('div');
        storeCard.className = 'store-card';
        storeCard.innerHTML = `
            <img src="${store.image}" alt="${store.name}" class="store-image">
            <div class="store-info">
                <h3>${store.name}</h3>
                <p><strong>${store.city}</strong></p>
                <p>${store.address}</p>
                <p class="store-rating">⭐ ${store.rating}</p>
                <button class="select-store-btn" onclick="selectStore(${store.id}, '${store.name}')">
                    ${currentLanguage === 'el' ? 'Επιλογή' : 'Select'}
                </button>
            </div>
        `;
        storesGrid.appendChild(storeCard);
    });
}

function selectStore(storeId, storeName) {
    selectedStore = { id: storeId, name: storeName };
    alert(`${currentLanguage === 'el' ? 'Επι��έξατε' : 'You selected'}: ${storeName}`);
}

// Render products
function renderProducts() {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = '';
    
    productsData.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <p class="product-price">€${product.price.toFixed(2)}</p>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id}, '${product.name}', ${product.price})">
                    ${currentLanguage === 'el' ? 'Προσθήκη στο καλάθι' : 'Add to Cart'}
                </button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// Cart functionality
function addToCart(productId, productName, productPrice) {
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            quantity: 1
        });
    }
    
    updateCartCount();
    showNotification(currentLanguage === 'el' ? 'Προστέθηκε στο καλάθι!' : 'Added to cart!');
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = totalItems;
}

function updateCartDisplay() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p>${currentLanguage === 'el' ? 'Το καλάθι είναι άδειο' : 'Cart is empty'}</p>`;
        cartTotalElement.textContent = `${currentLanguage === 'el' ? 'Σύνολο' : 'Total'}: €0.00`;
        return;
    }
    
    cartItemsContainer.innerHTML = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">€${itemTotal.toFixed(2)} (${item.quantity}x)</div>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${index})">✕</button>
        `;
        cartItemsContainer.appendChild(cartItem);
    });
    
    cartTotalElement.textContent = `${currentLanguage === 'el' ? 'Σύνολο' : 'Total'}: €${total.toFixed(2)}`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    updateCartDisplay();
}

function openCart() {
    updateCartDisplay();
    document.getElementById('cart-modal').style.display = 'block';
}

function openSendModal() {
    document.getElementById('send-modal').style.display = 'block';
}

document.getElementById('cart-btn').addEventListener('click', openCart);
document.getElementById('cta-btn').addEventListener('click', openCart);

// Modal close functionality
document.querySelectorAll('.close-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        this.closest('.modal').style.display = 'none';
    });
});

window.addEventListener('click', function(event) {
    const cartModal = document.getElementById('cart-modal');
    const sendModal = document.getElementById('send-modal');
    
    if (event.target === cartModal) {
        cartModal.style.display = 'none';
    }
    if (event.target === sendModal) {
        sendModal.style.display = 'none';
    }
});

// Checkout functionality
document.getElementById('checkout-btn').addEventListener('click', function() {
    if (cart.length === 0) {
        alert(currentLanguage === 'el' ? 'Το καλάθι είναι άδειο' : 'Cart is empty');
        return;
    }
    
    if (!selectedStore) {
        alert(currentLanguage === 'el' ? 'Παρακαλώ επιλέξτε κατάστημα' : 'Please select a store');
        return;
    }
    
    openSendModal();
    document.getElementById('cart-modal').style.display = 'none';
});

// Send form functionality
document.getElementById('send-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const relativeName = document.getElementById('relative-name').value;
    const relativeEmail = document.getElementById('relative-email').value;
    const relativePhone = document.getElementById('relative-phone').value;
    const relativeAddress = document.getElementById('relative-address').value;
    const message = document.getElementById('message').value;
    
    // Here you would send this data to your backend
    console.log({
        store: selectedStore,
        cart: cart,
        relative: {
            name: relativeName,
            email: relativeEmail,
            phone: relativePhone,
            address: relativeAddress,
            message: message
        }
    });
    
    alert(currentLanguage === 'el' 
        ? 'Η παραγγελία σας έχει αποσταλεί με επιτυχία!' 
        : 'Your order has been sent successfully!');
    
    // Reset form and cart
    this.reset();
    cart = [];
    updateCartCount();
    document.getElementById('send-modal').style.display = 'none';
});

// Store filtering
document.getElementById('search-store')?.addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const cityFilter = document.getElementById('city-filter').value;
    
    const filteredStores = storesData.filter(store => {
        const matchesSearch = store.name.toLowerCase().includes(searchTerm) || 
                             store.category.toLowerCase().includes(searchTerm);
        const matchesCity = !cityFilter || store.city === cityFilter;
        return matchesSearch && matchesCity;
    });
    
    displayFilteredStores(filteredStores);
});

document.getElementById('city-filter')?.addEventListener('change', function(e) {
    const cityFilter = e.target.value;
    const searchTerm = document.getElementById('search-store').value.toLowerCase();
    
    const filteredStores = storesData.filter(store => {
        const matchesSearch = store.name.toLowerCase().includes(searchTerm) || 
                             store.category.toLowerCase().includes(searchTerm);
        const matchesCity = !cityFilter || store.city === cityFilter;
        return matchesSearch && matchesCity;
    });
    
    displayFilteredStores(filteredStores);
});

function displayFilteredStores(stores) {
    const storesGrid = document.getElementById('stores-grid');
    storesGrid.innerHTML = '';
    
    if (stores.length === 0) {
        storesGrid.innerHTML = `<p>${currentLanguage === 'el' ? 'Δεν βρέθηκαν καταστήματα' : 'No stores found'}</p>`;
        return;
    }
    
    stores.forEach(store => {
        const storeCard = document.createElement('div');
        storeCard.className = 'store-card';
        storeCard.innerHTML = `
            <img src="${store.image}" alt="${store.name}" class="store-image">
            <div class="store-info">
                <h3>${store.name}</h3>
                <p><strong>${store.city}</strong></p>
                <p>${store.address}</p>
                <p class="store-rating">⭐ ${store.rating}</p>
                <button class="select-store-btn" onclick="selectStore(${store.id}, '${store.name}')">
                    ${currentLanguage === 'el' ? 'Επιλογή' : 'Select'}
                </button>
            </div>
        `;
        storesGrid.appendChild(storeCard);
    });
}

// Notification function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #26D07C;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Setup event listeners
function setupEventListeners() {
    // Already set up above
}
