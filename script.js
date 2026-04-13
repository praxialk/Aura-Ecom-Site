// Init Icons
        lucide.createIcons();

        // Data
        const products = [
            { id: 1, name: "Neural Wireless Headphones", category: "Electronics", price: 299.99, rating: 4.8, badge: "New", image: "https://picsum.photos/seed/elec1/600/800", colors: [{name: "Onyx Black", hex: "#111111"}, {name: "Cloud White", hex: "#f3f4f6"}], sizes: ["Standard"] },
            { id: 2, name: "Silk Blend Minimalist Shirt", category: "Fashion", price: 85.00, rating: 4.5, badge: "Sale", image: "https://picsum.photos/seed/fash1/600/800", colors: [{name: "Ivory", hex: "#f8f9fa"}, {name: "Champagne", hex: "#f3e5ab"}], sizes: ["S", "M", "L", "XL"] },
            { id: 3, name: "Aura Hydrating Serum", category: "Beauty", price: 45.00, rating: 4.9, badge: "", image: "https://picsum.photos/seed/beau1/600/800", colors: [], sizes: ["30ml", "50ml"] },
            { id: 4, name: "Ceramic Pour-Over Kettle", category: "Home", price: 65.00, rating: 4.7, badge: "", image: "https://picsum.photos/seed/home1/600/800", colors: [{name: "Matte Black", hex: "#222222"}, {name: "Stone", hex: "#d4d4d8"}], sizes: ["1L"] },
            { id: 5, name: "Pro Alignment Yoga Mat", category: "Sports", price: 78.00, rating: 4.6, badge: "Hot", image: "https://picsum.photos/seed/sport1/600/800", colors: [{name: "Emerald", hex: "#10b981"}, {name: "Ocean", hex: "#3b82f6"}, {name: "Charcoal", hex: "#3f3f46"}], sizes: ["Standard"] },
            { id: 6, name: "Sapphire Smart Watch", category: "Electronics", price: 399.00, rating: 4.9, badge: "New", image: "https://picsum.photos/seed/elec2/600/800", colors: [{name: "Midnight", hex: "#111111"}, {name: "Silver", hex: "#a3a3a3"}, {name: "Gold", hex: "#d4af37"}], sizes: ["40mm", "44mm"] },
            { id: 7, name: "Cashmere Lounge Set", category: "Fashion", price: 195.00, rating: 4.8, badge: "", image: "https://picsum.photos/seed/fash2/600/800", colors: [{name: "Heather Grey", hex: "#d4d4d8"}, {name: "Lavender", hex: "#d8b4e2"}], sizes: ["S", "M", "L"] },
            { id: 8, name: "Vitamin C Brightening Cream", category: "Beauty", price: 55.00, rating: 4.5, badge: "Sale", image: "https://picsum.photos/seed/beau2/600/800", colors: [], sizes: ["50g", "100g"] },
            { id: 9, name: "French Linen Duvet", category: "Home", price: 140.00, rating: 4.7, badge: "", image: "https://picsum.photos/seed/home2/600/800", colors: [{name: "Snow", hex: "#ffffff"}, {name: "Oatmeal", hex: "#e5e5e5"}, {name: "Steel Blue", hex: "#b0c4de"}], sizes: ["Queen", "King"] },
            { id: 10, name: "Adjustable Dumbbell Set", category: "Sports", price: 250.00, rating: 4.8, badge: "Hot", image: "https://picsum.photos/seed/sport2/600/800", colors: [{name: "Black/Red", hex: "#111111"}], sizes: ["50lbs", "90lbs"] },
            { id: 11, name: "Active Noise-Cancelling Buds", category: "Electronics", price: 149.99, rating: 4.4, badge: "", image: "https://picsum.photos/seed/elec3/600/800", colors: [{name: "Frost", hex: "#f8f9fa"}, {name: "Carbon", hex: "#18181b"}], sizes: ["Standard"] },
            { id: 12, name: "Italian Leather Tote", category: "Fashion", price: 220.00, rating: 4.9, badge: "New", image: "https://picsum.photos/seed/fash3/600/800", colors: [{name: "Cognac", hex: "#8b4513"}, {name: "Noir", hex: "#111111"}], sizes: ["One Size"] }
        ];

        const categories = ["All", "Electronics", "Fashion", "Beauty", "Home", "Sports"];
        
        // State
        let cart = JSON.parse(localStorage.getItem('aura_cart')) || [];
        let theme = localStorage.getItem('aura_theme') || 'light';
        let currentFilter = "All";
        let activeProduct = null;
        let selectedColor = null;
        let selectedSize = null;
        let modalQty = 1;

        // DOM Elements
        const DOM = {
            html: document.documentElement,
            themeToggle: document.getElementById('themeToggle'),
            sunIcon: document.getElementById('sunIcon'),
            moonIcon: document.getElementById('moonIcon'),
            grid: document.getElementById('productGrid'),
            filters: document.getElementById('filterContainer'),
            desktopSearch: document.getElementById('desktopSearch'),
            mobileSearch: document.getElementById('mobileSearch'),
            mobileMenuBtn: document.getElementById('mobileMenuBtn'),
            mobileMenu: document.getElementById('mobileMenu'),
            overlay: document.getElementById('overlay'),
            cartBtn: document.getElementById('cartBtn'),
            closeCartBtn: document.getElementById('closeCartBtn'),
            cartDrawer: document.getElementById('cartDrawer'),
            cartBadge: document.getElementById('cartBadge'),
            cartItems: document.getElementById('cartItems'),
            cartEmpty: document.getElementById('cartEmpty'),
            cartSubtotal: document.getElementById('cartSubtotal'),
            cartTax: document.getElementById('cartTax'),
            cartTotal: document.getElementById('cartTotal'),
            
            modal: document.getElementById('productModal'),
            closeModalBtn: document.getElementById('closeModalBtn'),
            pmImage: document.getElementById('pmImage'),
            pmCategory: document.getElementById('pmCategory'),
            pmTitle: document.getElementById('pmTitle'),
            pmStars: document.getElementById('pmStars'),
            pmRatingText: document.getElementById('pmRatingText'),
            pmPrice: document.getElementById('pmPrice'),
            pmColorsGroup: document.getElementById('pmColorsGroup'),
            pmColors: document.getElementById('pmColors'),
            pmColorValue: document.getElementById('pmColorValue'),
            pmSizesGroup: document.getElementById('pmSizesGroup'),
            pmSizes: document.getElementById('pmSizes'),
            pmSizeValue: document.getElementById('pmSizeValue'),
            pmQtyMinus: document.getElementById('pmQtyMinus'),
            pmQtyPlus: document.getElementById('pmQtyPlus'),
            pmQtyInput: document.getElementById('pmQtyInput'),
            pmAddToCartBtn: document.getElementById('pmAddToCartBtn'),
            toast: document.getElementById('toast')
        };

        // Theme Initialization
        function setTheme(newTheme) {
            theme = newTheme;
            DOM.html.setAttribute('data-theme', theme);
            localStorage.setItem('aura_theme', theme);
            if (theme === 'dark') {
                DOM.sunIcon.style.display = 'none';
                DOM.moonIcon.style.display = 'block';
            } else {
                DOM.sunIcon.style.display = 'block';
                DOM.moonIcon.style.display = 'none';
            }
        }
        setTheme(theme);
        DOM.themeToggle.addEventListener('click', () => setTheme(theme === 'light' ? 'dark' : 'light'));

        // Helpers
        const formatPrice = (price) => `$${price.toFixed(2)}`;
        const generateStars = (rating) => {
            let stars = '';
            for(let i=1; i<=5; i++) {
                if(rating >= i) stars += '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>';
                else if (rating >= i - 0.5) stars += '<svg viewBox="0 0 24 24" fill="url(#halfGrad)" stroke="currentColor" stroke-width="2"><defs><linearGradient id="halfGrad"><stop offset="50%" stop-color="currentColor"/><stop offset="50%" stop-color="transparent"/></linearGradient></defs><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>';
                else stars += '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>';
            }
            return stars;
        };

        // Render Functions
        function renderFilters() {
            DOM.filters.innerHTML = categories.map(cat => `
                <button class="filter-pill ${currentFilter === cat ? 'active' : ''}" onclick="window.setFilter('${cat}')">${cat}</button>
            `).join('');
        }

        function renderProducts(filterStr = "All", searchStr = "") {
            DOM.grid.classList.add('fading');
            
            setTimeout(() => {
                let filtered = products;
                if (filterStr !== "All") filtered = filtered.filter(p => p.category === filterStr);
                if (searchStr.trim() !== "") {
                    const q = searchStr.toLowerCase();
                    filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
                }

                if (filtered.length === 0) {
                    DOM.grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 4rem 0; color: var(--text-muted);">No products found matching your criteria.</div>`;
                } else {
                    DOM.grid.innerHTML = filtered.map(p => `
                        <div class="product-card" onclick="window.openProductModal(${p.id})">
                            <div class="product-image-wrap">
                                ${p.badge ? `<div class="product-badges"><span class="badge ${p.badge.toLowerCase()}">${p.badge}</span></div>` : ''}
                                <img src="${p.image}" alt="${p.name}" class="product-image" loading="lazy">
                                <button class="btn-add-quick" onclick="event.stopPropagation(); window.openProductModal(${p.id})">Quick Add</button>
                            </div>
                            <div class="product-category">${p.category}</div>
                            <h3 class="product-title">${p.name}</h3>
                            <div class="product-rating">
                                <div class="stars">${generateStars(p.rating)}</div>
                                <span>(${(p.rating * 24).toFixed(0)})</span>
                            </div>
                            <div class="product-price">${formatPrice(p.price)}</div>
                        </div>
                    `).join('');
                }
                DOM.grid.classList.remove('fading');
            }, 300);
        }

        // Cart Logic
        function updateCart() {
            localStorage.setItem('aura_cart', JSON.stringify(cart));
            const count = cart.reduce((acc, item) => acc + item.qty, 0);
            DOM.cartBadge.textContent = count;
            
            if (count > 0) {
                DOM.cartBadge.style.display = 'flex';
                DOM.cartBadge.classList.add('pop');
                setTimeout(() => DOM.cartBadge.classList.remove('pop'), 300);
            } else {
                DOM.cartBadge.style.display = 'none';
            }
            renderCartDrawer();
        }

        function renderCartDrawer() {
            if (cart.length === 0) {
                DOM.cartEmpty.style.display = 'block';
                DOM.cartItems.style.display = 'none';
                DOM.cartSubtotal.textContent = formatPrice(0);
                DOM.cartTax.textContent = formatPrice(0);
                DOM.cartTotal.textContent = formatPrice(0);
                return;
            }

            DOM.cartEmpty.style.display = 'none';
            DOM.cartItems.style.display = 'flex';

            let subtotal = 0;
            DOM.cartItems.innerHTML = cart.map((item, index) => {
                subtotal += item.price * item.qty;
                return `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                        <div class="cart-item-info">
                            <h4 class="cart-item-title">${item.name}</h4>
                            <div class="cart-item-meta">
                                ${item.color ? `Color: ${item.color}` : ''} 
                                ${item.color && item.size ? '| ' : ''}
                                ${item.size ? `Size: ${item.size}` : ''}
                            </div>
                            <div class="cart-item-price">${formatPrice(item.price)}</div>
                            <div class="cart-item-controls">
                                <div class="qty-controls">
                                    <button class="qty-btn" onclick="updateCartItemQty(${index}, -1)"><i data-lucide="minus" width="14" height="14"></i></button>
                                    <input type="text" class="qty-input" value="${item.qty}" readonly>
                                    <button class="qty-btn" onclick="updateCartItemQty(${index}, 1)"><i data-lucide="plus" width="14" height="14"></i></button>
                                </div>
                                <button class="remove-btn" onclick="removeCartItem(${index})">Remove</button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
            lucide.createIcons();

            const tax = subtotal * 0.08;
            const total = subtotal + tax;

            DOM.cartSubtotal.textContent = formatPrice(subtotal);
            DOM.cartTax.textContent = formatPrice(tax);
            DOM.cartTotal.textContent = formatPrice(total);
        }

        window.updateCartItemQty = (index, change) => {
            if (cart[index].qty + change > 0) {
                cart[index].qty += change;
            } else {
                cart.splice(index, 1);
            }
            updateCart();
        };

        window.removeCartItem = (index) => {
            cart.splice(index, 1);
            updateCart();
        };

        function addToCart(product, qty, color, size) {
            const existing = cart.find(i => i.id === product.id && i.color === color && i.size === size);
            if (existing) {
                existing.qty += qty;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    qty: qty,
                    color: color,
                    size: size
                });
            }
            updateCart();
            showToast();
        }

        function showToast() {
            DOM.toast.classList.add('show');
            setTimeout(() => DOM.toast.classList.remove('show'), 3000);
        }

        // Product Modal Logic
        window.openProductModal = (id) => {
            activeProduct = products.find(p => p.id === id);
            if (!activeProduct) return;

            DOM.pmImage.src = activeProduct.image;
            DOM.pmCategory.textContent = activeProduct.category;
            DOM.pmTitle.textContent = activeProduct.name;
            DOM.pmStars.innerHTML = generateStars(activeProduct.rating);
            DOM.pmRatingText.textContent = `(${(activeProduct.rating * 24).toFixed(0)} Reviews)`;
            DOM.pmPrice.textContent = formatPrice(activeProduct.price);
            
            // Options
            if (activeProduct.colors && activeProduct.colors.length > 0) {
                DOM.pmColorsGroup.style.display = 'block';
                selectedColor = activeProduct.colors[0].name;
                DOM.pmColorValue.textContent = selectedColor;
                DOM.pmColors.innerHTML = activeProduct.colors.map(c => `
                    <button class="color-btn ${c.name === selectedColor ? 'active' : ''}" style="background-color: ${c.hex}" onclick="window.selectColor('${c.name}')" title="${c.name}"></button>
                `).join('');
            } else {
                DOM.pmColorsGroup.style.display = 'none';
                selectedColor = null;
            }

            if (activeProduct.sizes && activeProduct.sizes.length > 0) {
                DOM.pmSizesGroup.style.display = 'block';
                selectedSize = activeProduct.sizes[0];
                DOM.pmSizeValue.textContent = selectedSize;
                DOM.pmSizes.innerHTML = activeProduct.sizes.map(s => `
                    <button class="size-btn ${s === selectedSize ? 'active' : ''}" onclick="window.selectSize('${s}')">${s}</button>
                `).join('');
            } else {
                DOM.pmSizesGroup.style.display = 'none';
                selectedSize = null;
            }

            modalQty = 1;
            DOM.pmQtyInput.value = modalQty;

            DOM.overlay.classList.add('active');
            DOM.modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        };

        window.selectColor = (name) => {
            selectedColor = name;
            DOM.pmColorValue.textContent = name;
            Array.from(DOM.pmColors.children).forEach((btn, idx) => {
                btn.classList.toggle('active', activeProduct.colors[idx].name === name);
            });
        };

        window.selectSize = (size) => {
            selectedSize = size;
            DOM.pmSizeValue.textContent = size;
            Array.from(DOM.pmSizes.children).forEach(btn => {
                btn.classList.toggle('active', btn.textContent === size);
            });
        };

        DOM.pmQtyMinus.onclick = () => { if(modalQty > 1) { modalQty--; DOM.pmQtyInput.value = modalQty; } };
        DOM.pmQtyPlus.onclick = () => { modalQty++; DOM.pmQtyInput.value = modalQty; };

        DOM.pmAddToCartBtn.onclick = () => {
            addToCart(activeProduct, modalQty, selectedColor, selectedSize);
            closeModals();
        };

        function closeModals() {
            DOM.overlay.classList.remove('active');
            DOM.modal.classList.remove('active');
            DOM.cartDrawer.classList.remove('active');
            DOM.mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }

        DOM.closeModalBtn.addEventListener('click', closeModals);
        DOM.overlay.addEventListener('click', closeModals);
        DOM.closeCartBtn.addEventListener('click', closeModals);
        
        DOM.cartBtn.addEventListener('click', () => {
            DOM.overlay.classList.add('active');
            DOM.cartDrawer.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        DOM.mobileMenuBtn.addEventListener('click', () => {
            DOM.mobileMenu.classList.toggle('active');
            if (DOM.mobileMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Filtering & Searching
        window.setFilter = (cat) => {
            currentFilter = cat;
            renderFilters();
            renderProducts(currentFilter, DOM.desktopSearch.value);
        };

        const handleSearch = (e) => {
            renderProducts(currentFilter, e.target.value);
            // Sync mobile and desktop search inputs
            if(e.target === DOM.desktopSearch) DOM.mobileSearch.value = e.target.value;
            else DOM.desktopSearch.value = e.target.value;
        };
        
        DOM.desktopSearch.addEventListener('input', handleSearch);
        DOM.mobileSearch.addEventListener('input', handleSearch);

        // Initial Render
        renderFilters();
        renderProducts();
        updateCart();