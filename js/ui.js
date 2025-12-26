/**
 * UI Module
 * Handles DOM manipulation and rendering
 */
const UI = {
    elements: {},

    /**
     * Initialize DOM element references
     */
    init() {
        this.elements = {
            categoryList: document.getElementById('categoryList'),
            menuSection: document.getElementById('menuSection'),
            cartBadge: document.getElementById('cartBadge'),
            waBtn: document.getElementById('waBtn'),
            toast: document.getElementById('toast')
        };
    },

    /**
     * Render category buttons
     */
    renderCategories(categories, activeCategory = 'all') {
        this.elements.categoryList.innerHTML = categories.map(cat => `
            <li>
                <button 
                    class="category-btn ${cat.id === activeCategory ? 'active' : ''}" 
                    data-category="${cat.id}"
                >
                    ${cat.icon} ${cat.name}
                </button>
            </li>
        `).join('');
    },

    /**
     * Render menu sections
     */
    renderMenu(activeCategory = 'all') {
        const categoriesToShow = activeCategory === 'all' 
            ? MENU_DATA.categories.filter(c => c.id !== 'all')
            : [getCategoryById(activeCategory)];

        this.elements.menuSection.innerHTML = categoriesToShow.map(cat => {
            const items = getItemsByCategory(cat.id);
            if (items.length === 0) return '';

            return `
                <section class="menu-category" data-category="${cat.id}">
                    <h2 class="menu-category__title">
                        <span class="menu-category__icon">${cat.icon}</span>
                        ${cat.name}
                    </h2>
                    <div class="menu-category__list">
                        ${items.map((item, index) => this.renderMenuItem(item, index)).join('')}
                    </div>
                </section>
            `;
        }).join('');
    },

    /**
     * Render single menu item
     */
    renderMenuItem(item, index = 0) {
        const qty = Cart.getItemQty(item.id);
        const hasQty = qty > 0;
        
        return `
            <article 
                class="menu-item animate-fade-in" 
                data-id="${item.id}"
                style="animation-delay: ${index * 0.1}s"
            >
                <div class="menu-item__info">
                    <h3 class="menu-item__name">${item.name}</h3>
                    <p class="menu-item__desc">${item.description}</p>
                </div>
                <div class="menu-item__action">
                    <span class="menu-item__price">${formatPriceShort(item.price)}</span>
                    <button class="add-btn ${hasQty ? 'added' : ''}" data-id="${item.id}">
                        ${hasQty ? `<span class="add-btn__qty">${qty}</span>` : ''}
                        <span>Tambah</span>
                    </button>
                </div>
            </article>
        `;
    },

    /**
     * Update add button UI
     */
    updateAddButton(button, qty) {
        button.classList.add('added');
        button.innerHTML = `
            <span class="add-btn__qty">${qty}</span>
            <span>Tambah</span>
        `;
        
        // Animation
        button.style.transform = 'scale(1.1)';
        setTimeout(() => button.style.transform = '', 150);
    },

    /**
     * Update cart badge
     */
    updateCartBadge(count) {
        this.elements.cartBadge.textContent = count;
        
        // Animation
        this.elements.cartBadge.style.transform = 'scale(1.3)';
        setTimeout(() => this.elements.cartBadge.style.transform = '', 200);
    },

    /**
     * Show toast notification
     */
    showToast(message, duration = 2000) {
        this.elements.toast.textContent = message;
        this.elements.toast.classList.add('show');
        
        setTimeout(() => {
            this.elements.toast.classList.remove('show');
        }, duration);
    },

    /**
     * Set active category button
     */
    setActiveCategory(categoryId) {
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === categoryId);
        });
    }
};
