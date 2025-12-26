/**
 * Cart Module
 * Handles cart state and operations
 */
const Cart = {
    items: {},

    /**
     * Add item to cart
     */
    addItem(id, name, price) {
        if (!this.items[id]) {
            this.items[id] = { name, price, qty: 0 };
        }
        this.items[id].qty++;
        return this.items[id].qty;
    },

    /**
     * Remove item from cart
     */
    removeItem(id) {
        if (this.items[id] && this.items[id].qty > 0) {
            this.items[id].qty--;
            if (this.items[id].qty === 0) {
                delete this.items[id];
            }
        }
    },

    /**
     * Get item quantity
     */
    getItemQty(id) {
        return this.items[id]?.qty || 0;
    },

    /**
     * Get total items count
     */
    getTotalItems() {
        return Object.values(this.items).reduce((sum, item) => sum + item.qty, 0);
    },

    /**
     * Get total price
     */
    getTotalPrice() {
        return Object.values(this.items).reduce(
            (sum, item) => sum + (item.price * item.qty), 0
        );
    },

    /**
     * Check if cart is empty
     */
    isEmpty() {
        return this.getTotalItems() === 0;
    },

    /**
     * Clear cart
     */
    clear() {
        this.items = {};
    },

    /**
     * Generate WhatsApp message
     */
    generateWhatsAppMessage() {
        if (this.isEmpty()) return null;

        let message = WA_CONFIG.messageHeader;
        
        Object.values(this.items).forEach(item => {
            const subtotal = item.price * item.qty;
            message += `• ${item.name} x${item.qty} - Rp ${formatPrice(subtotal)}\n`;
        });

        message += `\n💰 *Total: Rp ${formatPrice(this.getTotalPrice())}*`;
        message += WA_CONFIG.messageFooter;

        return message;
    },

    /**
     * Get WhatsApp URL with order message
     */
    getWhatsAppUrl() {
        const message = this.generateWhatsAppMessage();
        if (!message) return null;
        
        const encodedMessage = encodeURIComponent(message);
        return `https://wa.me/${WA_CONFIG.phoneNumber}?text=${encodedMessage}`;
    }
};
