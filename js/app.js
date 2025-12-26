/**
 * App Module
 * Main application controller
 */
const App = {
    currentCategory: 'all',

    /**
     * Initialize application
     */
    init() {
        UI.init();
        this.render();
        this.bindEvents();
    },

    /**
     * Initial render
     */
    render() {
        UI.renderCategories(MENU_DATA.categories, this.currentCategory);
        UI.renderMenu(this.currentCategory);
        UI.updateCartBadge(Cart.getTotalItems());
    },

    /**
     * Bind event listeners
     */
    bindEvents() {
        // Category filter
        UI.elements.categoryList.addEventListener('click', (e) => {
            const btn = e.target.closest('.category-btn');
            if (!btn) return;
            
            this.handleCategoryChange(btn.dataset.category);
        });

        // Add to cart
        UI.elements.menuSection.addEventListener('click', (e) => {
            const btn = e.target.closest('.add-btn');
            if (!btn) return;
            
            this.handleAddToCart(btn);
        });

        // WhatsApp order
        UI.elements.waBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.handleWhatsAppOrder();
        });
    },

    /**
     * Handle category change
     */
    handleCategoryChange(categoryId) {
        this.currentCategory = categoryId;
        UI.setActiveCategory(categoryId);
        UI.renderMenu(categoryId);
    },

    /**
     * Handle add to cart
     */
    handleAddToCart(button) {
        const id = parseInt(button.dataset.id);
        const item = MENU_DATA.items.find(i => i.id === id);
        
        if (!item) return;

        const qty = Cart.addItem(id, item.name, item.price);
        
        UI.updateAddButton(button, qty);
        UI.updateCartBadge(Cart.getTotalItems());
        UI.showToast(`${item.name} ditambahkan ke pesanan`);
    },

    /**
     * Handle WhatsApp order
     */
    handleWhatsAppOrder() {
        if (Cart.isEmpty()) {
            UI.showToast('Silakan pilih menu terlebih dahulu');
            return;
        }

        const url = Cart.getWhatsAppUrl();
        if (url) {
            window.open(url, '_blank');
        }
    }
};

// Start application when DOM is ready
document.addEventListener('DOMContentLoaded', () => App.init());
