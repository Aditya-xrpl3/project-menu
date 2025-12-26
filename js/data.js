/**
 * Menu Data Configuration
 * Add/remove/edit menu items here
 */
const MENU_DATA = {
    categories: [
        { id: 'all', name: 'Semua', icon: '📋' },
        { id: 'coffee', name: 'Coffee', icon: '☕' },
        { id: 'non-coffee', name: 'Non-Coffee', icon: '🧋' },
        { id: 'main-course', name: 'Main Course', icon: '🍛' },
        { id: 'snacks', name: 'Snacks', icon: '🍟' }
    ],
    
    items: [
        // Coffee
        {
            id: 1,
            category: 'coffee',
            name: 'Kopi Susu Dasaran',
            description: 'Signature coffee dengan susu segar dan gula aren pilihan',
            price: 20000
        },
        {
            id: 2,
            category: 'coffee',
            name: 'Americano',
            description: 'Espresso shot dengan air panas, rasa kopi yang bold',
            price: 18000
        },
        {
            id: 3,
            category: 'coffee',
            name: 'Caramel Macchiato',
            description: 'Espresso dengan vanilla syrup, susu dan drizzle caramel',
            price: 25000
        },
        
        // Non-Coffee
        {
            id: 4,
            category: 'non-coffee',
            name: 'Matcha Latte',
            description: 'Green tea matcha premium dengan susu creamy',
            price: 22000
        },
        {
            id: 5,
            category: 'non-coffee',
            name: 'Chocolate',
            description: 'Belgian chocolate dengan susu segar',
            price: 20000
        },
        {
            id: 6,
            category: 'non-coffee',
            name: 'Thai Tea',
            description: 'Teh Thailand klasik dengan susu kental manis',
            price: 18000
        },
        
        // Main Course
        {
            id: 7,
            category: 'main-course',
            name: 'Ramen Curry',
            description: 'Mie ramen dengan kuah kari Jepang yang gurih',
            price: 28000
        },
        {
            id: 8,
            category: 'main-course',
            name: 'Beef Teriyaki Rice Bowl',
            description: 'Daging sapi dengan saus teriyaki di atas nasi hangat',
            price: 30000
        },
        {
            id: 9,
            category: 'main-course',
            name: 'Chicken Katsu Don',
            description: 'Ayam katsu renyah dengan telur dan nasi Jepang',
            price: 25000
        },
        
        // Snacks
        {
            id: 10,
            category: 'snacks',
            name: 'Mix Platter',
            description: 'Kombinasi kentang goreng, chicken nugget, dan onion ring',
            price: 22000
        },
        {
            id: 11,
            category: 'snacks',
            name: 'French Fries',
            description: 'Kentang goreng renyah dengan saus pilihan',
            price: 15000
        }
    ]
};

/**
 * WhatsApp Configuration
 */
const WA_CONFIG = {
    phoneNumber: '6281234567890', // Ganti dengan nomor WA cafe
    messageHeader: '🛒 *Pesanan dari Dasaran Kopi*\n\n',
    messageFooter: '\nMohon konfirmasi pesanan ini. Terima kasih! 🙏'
};

/**
 * Get items by category
 */
function getItemsByCategory(categoryId) {
    if (categoryId === 'all') {
        return MENU_DATA.items;
    }
    return MENU_DATA.items.filter(item => item.category === categoryId);
}

/**
 * Get category info by ID
 */
function getCategoryById(categoryId) {
    return MENU_DATA.categories.find(cat => cat.id === categoryId);
}

/**
 * Format price to Indonesian Rupiah
 */
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/**
 * Format price to short format (e.g., 20k)
 */
function formatPriceShort(price) {
    return `Rp ${price / 1000}k`;
}
