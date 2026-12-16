// --- DEBUGGED & VERIFIED JAVASCRIPT APPLICATION LOGIC ---

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. NAVBAR & MOBILE MENU CONTROLS ---
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const navbar = document.getElementById('navbar');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // Dynamic Shadow on Scroll
    window.addEventListener('scroll', () => {
        if (navbar) {
            if (window.scrollY > 20) {
                navbar.classList.add('shadow-md');
            } else {
                navbar.classList.remove('shadow-md');
            }
        }
    });

    // --- 2. SEARCH & CATEGORY FILTERING LOGIC ---
    let currentCategory = 'all';
    const searchInput = document.getElementById('search-input');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    const noProductsMsg = document.getElementById('no-products-msg');

    function filterProducts() {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        let visibleCount = 0;

        productCards.forEach(card => {
            const category = card.getAttribute('data-category');
            const name = (card.getAttribute('data-name') || '').toLowerCase();
            const notes = (card.getAttribute('data-notes') || '').toLowerCase();

            const matchesCategory = (currentCategory === 'all' || category === currentCategory);
            const matchesSearch = name.includes(query) || notes.includes(query);

            if (matchesCategory && matchesSearch) {
                card.classList.remove('hidden');
                visibleCount++;
            } else {
                card.classList.add('hidden');
            }
        });

        if (noProductsMsg) {
            if (visibleCount === 0) {
                noProductsMsg.classList.remove('hidden');
            } else {
                noProductsMsg.classList.add('hidden');
            }
        }
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const selectedCategory = e.currentTarget.getAttribute('data-category');
            currentCategory = selectedCategory;

            filterBtns.forEach(b => {
                if (b.getAttribute('data-category') === selectedCategory) {
                    b.classList.add('bg-coffee-800', 'text-coffee-50');
                    b.classList.remove('bg-coffee-100', 'text-coffee-800');
                } else {
                    b.classList.remove('bg-coffee-800', 'text-coffee-50');
                    b.classList.add('bg-coffee-100', 'text-coffee-800');
                }
            });

            filterProducts();
        });
    });

    if (searchInput) {
        searchInput.addEventListener('keyup', filterProducts);
    }

    // --- 3. MODAL & ORDER PROCESSOR LOGIC ---
    let currentPrice = 0;
    let selectedProductName = '';

    const orderModal = document.getElementById('order-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const modalProductName = document.getElementById('modal-product-name');
    const modalProductPrice = document.getElementById('modal-product-price');
    const modalTotalPrice = document.getElementById('modal-total-price');
    const quantityInput = document.getElementById('quantity-input');
    const orderForm = document.getElementById('order-form');
    const toast = document.getElementById('toast');

    function calculateTotal() {
        let qty = parseInt(quantityInput.value);
        if (isNaN(qty) || qty < 1) qty = 1;
        
        const total = currentPrice * qty;
        if (modalTotalPrice) {
            modalTotalPrice.innerText = 'Rp ' + total.toLocaleString('id-ID');
        }
    }

    function openOrderModal(productName, price) {
        currentPrice = parseInt(price);
        selectedProductName = productName;

        if (modalProductName) modalProductName.innerText = productName;
        if (modalProductPrice) modalProductPrice.innerText = 'Rp ' + currentPrice.toLocaleString('id-ID');
        if (quantityInput) quantityInput.value = 1;

        calculateTotal();

        if (orderModal) orderModal.classList.remove('hidden');
    }

    function closeOrderModal() {
        if (orderModal) orderModal.classList.add('hidden');
    }

    // Attach click handlers to all "Pesan" buttons
    const orderButtons = document.querySelectorAll('.order-btn');
    orderButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const name = e.currentTarget.getAttribute('data-name');
            const price = e.currentTarget.getAttribute('data-price');
            openOrderModal(name, price);
        });
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeOrderModal);
    }

    if (quantityInput) {
        quantityInput.addEventListener('input', calculateTotal);
    }

    // Submit Order & Redirect to WhatsApp
    if (orderForm) {
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('cust-name').value;
            const phone = document.getElementById('cust-phone').value;
            const grind = document.getElementById('grind-size').value;
            const qty = quantityInput.value;
            const totalText = modalTotalPrice ? modalTotalPrice.innerText : 'Rp 0';

            closeOrderModal();

            // Show Toast Notification
            if (toast) {
                toast.classList.remove('translate-y-32', 'opacity-0');
                toast.classList.add('translate-y-0', 'opacity-100');

                setTimeout(() => {
                    toast.classList.remove('translate-y-0', 'opacity-100');
                    toast.classList.add('translate-y-32', 'opacity-0');

                    // Redirect to WhatsApp with pre-filled message
                    const sellerPhone = '62895337346455';
                    const textMessage = `Halo KopiNusantara, saya mau pesan:\n\n` +
                        `☕ *Produk*: ${selectedProductName}\n` +
                        `⚙️ *Gilingan*: ${grind}\n` +
                        `📦 *Jumlah*: ${qty} pcs (250g)\n` +
                        `💰 *Total*: ${totalText}\n\n` +
                        `👤 *Nama*: ${name}\n` +
                        `📱 *No. HP*: ${phone}\n\n` +
                        `Mohon diproses, terima kasih!`;

                    const encodedMsg = encodeURIComponent(textMessage);
                    window.open(`https://wa.me/${sellerPhone}?text=${encodedMsg}`, '_blank');
                }, 1800);
            }
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === orderModal) {
            closeOrderModal();
        }
    });
});
