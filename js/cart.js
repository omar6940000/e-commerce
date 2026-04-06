











   // Preloader
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.getElementById('preloader').classList.add('hidden');
            }, 1000);
        });

        // Mobile Menu Toggle
        const mobileToggle = document.getElementById('mobileToggle');
        const navMenu = document.getElementById('navMenu');
        const mobileOverlay = document.getElementById('mobileOverlay');

        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            mobileOverlay.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        mobileOverlay.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
            mobileOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Mobile Dropdown Toggle - FIXED for small screens
        const navItems = document.querySelectorAll('.nav-item.has-dropdown');

        navItems.forEach(item => {
            const link = item.querySelector('.nav-link');
            
            link.addEventListener('click', (e) => {
                // Check if we're on mobile (less than 992px)
                if (window.innerWidth <= 992) {
                    e.preventDefault();
                    
                    // Close other dropdowns
                    navItems.forEach(otherItem => {
                        if (otherItem !== item) {
                            otherItem.classList.remove('active');
                        }
                    });
                    
                    // Toggle current dropdown
                    item.classList.toggle('active');
                }
            });
        });

        // Close dropdowns when resizing to desktop
        window.addEventListener('resize', () => {
            if (window.innerWidth > 992) {
                navItems.forEach(item => {
                    item.classList.remove('active');
                });
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
                mobileOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Navbar Scroll Effect
        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Search Modal
        const searchIcon = document.getElementById('searchIcon');
        const searchModal = document.getElementById('searchModal');
        const searchClose = document.getElementById('searchClose');

        searchIcon.addEventListener('click', () => {
            searchModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        searchClose.addEventListener('click', () => {
            searchModal.classList.remove('active');
            document.body.style.overflow = '';
        });

        searchModal.addEventListener('click', (e) => {
            if (e.target === searchModal) {
                searchModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Back to Top
        const backToTop = document.getElementById('backToTop');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // Filter Buttons
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });














        // ============================================
        // CART DATA & CONFIGURATION
        // ============================================
        const PROMO_CODES = {
            'SAVE10': { type: 'percentage', value: 10 },
            'SAVE20': { type: 'percentage', value: 20 },
            'FLAT50': { type: 'fixed', value: 50 },
            'WELCOME': { type: 'percentage', value: 15 }
        };

        const FREE_SHIPPING_THRESHOLD = 150;
        const SHIPPING_COST = 15;

        // Sample cart data - in a real app this would come from a database
        const sampleCartItems = [
            {
                id: 1,
                name: 'Classic Navy Blue Suit',
                brand: 'Elegante',
                price: 599,
                oldPrice: 799,
                quantity: 1,
                size: 'M',
                color: 'Navy Blue',
                colorCode: '#1a365d',
                image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=300&h=400&fit=crop',
                link: 'product.html'
            },
            {
                id: 2,
                name: 'Premium Cotton Shirt',
                brand: 'Elegante',
                price: 129,
                oldPrice: null,
                quantity: 2,
                size: 'L',
                color: 'White',
                colorCode: '#ffffff',
                image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=300&h=400&fit=crop',
                link: 'product.html'
            },
            {
                id: 3,
                name: 'Leather Bomber Jacket',
                brand: 'Urban Style',
                price: 349,
                oldPrice: 499,
                quantity: 1,
                size: 'L',
                color: 'Brown',
                colorCode: '#78350f',
                image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=400&fit=crop',
                link: 'product.html'
            }
        ];

        // State
        let cart = [];
        let appliedPromo = null;

        // ============================================
        // PRELOADER
        // ============================================
        window.addEventListener('load', function() {
            setTimeout(function() {
                document.getElementById('preloader').classList.add('hidden');
            }, 800);
        });

        // ============================================
        // INITIALIZE AOS
        // ============================================
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 50
        });
        // ============================================
        // CART FUNCTIONS
        // ============================================
        
        // Initialize cart from localStorage or sample data
        function initCart() {
            const savedCart = localStorage.getItem('elegante_cart');
            if (savedCart) {
                cart = JSON.parse(savedCart);
            } else {
                // Use sample data for demo
                cart = sampleCartItems;
                saveCart();
            }
        }

        // Save cart to localStorage
        function saveCart() {
            localStorage.setItem('elegante_cart', JSON.stringify(cart));
            updateCartBadge();
        }

        // Update cart badge in navbar
        function updateCartBadge() {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            document.getElementById('cartBadge').textContent = totalItems;
        }

        // Render cart items
        // function renderCart() {
        //     const cartItemsContainer = document.getElementById('cartItems');
        //     const cartContent = document.getElementById('cartContent');
        //     const emptyCart = document.getElementById('emptyCart');
        //     const skeletonLoading = document.getElementById('skeletonLoading');
        //     const checkoutBtn = document.getElementById('checkoutBtn');

        //     // Simulate loading
        //     setTimeout(() => {
        //         skeletonLoading.style.display = 'none';

        //         if (cart.length === 0) {
        //             cartContent.style.display = 'none';
        //             emptyCart.style.display = 'block';
        //             checkoutBtn.disabled = true;
        //         } else {
        //             cartContent.style.display = 'block';
        //             emptyCart.style.display = 'none';
        //             checkoutBtn.disabled = false;

        //             cartItemsContainer.innerHTML = cart.map(item => `
        //                 <div class="cart-item" data-id="${item.id}">
        //                     <div class="cart-product">
        //                         <a href="${item.link}" class="cart-product-image">
        //                             <img src="${item.image}" alt="${item.name}">
        //                         </a>
        //                         <div class="cart-product-info">
        //                             <p class="cart-product-brand">${item.brand}</p>
        //                             <a href="${item.link}" class="cart-product-name">${item.name}</a>
        //                             <div class="cart-product-options">
        //                                 <span>Size: ${item.size}</span>
        //                                 <span><span class="color-dot" style="background: ${item.colorCode};"></span> ${item.color}</span>
        //                             </div>
        //                         </div>
        //                     </div>
        //                     <div class="cart-price">
        //                         ${item.oldPrice ? `<span class="old-price">$${item.oldPrice.toFixed(2)}</span>` : ''}
        //                         $${item.price.toFixed(2)}
        //                     </div>
        //                     <div class="quantity-selector">
        //                         <button class="qty-btn qty-decrease" data-id="${item.id}" ${item.quantity <= 1 ? 'disabled' : ''}>
        //                             <i class="fas fa-minus"></i>
        //                         </button>
        //                         <input type="number" class="qty-input" value="${item.quantity}" min="1" max="10" data-id="${item.id}">
        //                         <button class="qty-btn qty-increase" data-id="${item.id}" ${item.quantity >= 10 ? 'disabled' : ''}>
        //                             <i class="fas fa-plus"></i>
        //                         </button>
        //                     </div>
        //                     <div class="cart-subtotal">
        //                         $${(item.price * item.quantity).toFixed(2)}
        //                     </div>
        //                     <button class="remove-btn" data-id="${item.id}" title="Remove item">
        //                         <i class="fas fa-trash-alt"></i>
        //                     </button>
        //                 </div>
        //             `).join('');

        //             // Attach event listeners
        //             attachCartEventListeners();
        //         }

        //         updateOrderSummary();
        //     }, 1000);
        // }

        // Attach event listeners to cart elements
        function attachCartEventListeners() {
            // Quantity decrease
            document.querySelectorAll('.qty-decrease').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = parseInt(this.dataset.id);
                    updateQuantity(id, -1);
                });
            });

            // Quantity increase
            document.querySelectorAll('.qty-increase').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = parseInt(this.dataset.id);
                    updateQuantity(id, 1);
                });
            });

            // Quantity input change
            document.querySelectorAll('.qty-input').forEach(input => {
                input.addEventListener('change', function() {
                    const id = parseInt(this.dataset.id);
                    const newQty = parseInt(this.value);
                    if (newQty >= 1 && newQty <= 10) {
                        setQuantity(id, newQty);
                    } else {
                        this.value = cart.find(item => item.id === id).quantity;
                    }
                });
            });

            // Remove item
            document.querySelectorAll('.remove-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const id = parseInt(this.dataset.id);
                    removeItem(id);
                });
            });
        }

        // Update quantity
        function updateQuantity(id, change) {
            const item = cart.find(item => item.id === id);
            if (item) {
                const newQty = item.quantity + change;
                if (newQty >= 1 && newQty <= 10) {
                    item.quantity = newQty;
                    saveCart();
                    renderCart();
                    showToast(`Quantity updated`, 'success');
                }
            }
        }

        // Set specific quantity
        function setQuantity(id, quantity) {
            const item = cart.find(item => item.id === id);
            if (item) {
                item.quantity = quantity;
                saveCart();
                renderCart();
            }
        }

        // Remove item from cart
        function removeItem(id) {
            const itemElement = document.querySelector(`.cart-item[data-id="${id}"]`);
            if (itemElement) {
                itemElement.classList.add('removing');
                setTimeout(() => {
                    cart = cart.filter(item => item.id !== id);
                    saveCart();
                    renderCart();
                    showToast('Item removed from cart', 'success');
                }, 400);
            }
        }

        // Clear entire cart
        document.getElementById('clearCartBtn').addEventListener('click', function() {
            if (confirm('Are you sure you want to clear your cart?')) {
                cart = [];
                appliedPromo = null;
                saveCart();
                localStorage.removeItem('elegante_promo');
                renderCart();
                updatePromoUI();
                showToast('Cart cleared', 'success');
            }
        });

        // ============================================
        // ORDER SUMMARY
        // ============================================
        function updateOrderSummary() {
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
            
            let shipping = 0;
            if (cart.length > 0) {
                shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
            }
            
            let discount = 0;
            if (appliedPromo) {
                if (appliedPromo.type === 'percentage') {
                    discount = subtotal * (appliedPromo.value / 100);
                } else {
                    discount = appliedPromo.value;
                }
            }
            
            const total = subtotal + shipping - discount;

            document.getElementById('itemCount').textContent = itemCount;
            document.getElementById('subtotalAmount').textContent = `$${subtotal.toFixed(2)}`;
            
            if (cart.length === 0) {
                document.getElementById('shippingAmount').textContent = 'Calculated at checkout';
            } else if (shipping === 0) {
                document.getElementById('shippingAmount').textContent = 'FREE';
                document.getElementById('shippingAmount').style.color = 'var(--success)';
            } else {
                document.getElementById('shippingAmount').textContent = `$${shipping.toFixed(2)}`;
                document.getElementById('shippingAmount').style.color = '';
            }

            const discountRow = document.getElementById('discountRow');
            if (discount > 0) {
                discountRow.style.display = 'flex';
                document.getElementById('discountAmount').textContent = `-$${discount.toFixed(2)}`;
            } else {
                discountRow.style.display = 'none';
            }

            document.getElementById('totalAmount').textContent = `$${total.toFixed(2)}`;
        }

        // ============================================
        // PROMO CODE
        // ============================================
        document.getElementById('promoForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const code = document.getElementById('promoInput').value.toUpperCase().trim();
            const messageEl = document.getElementById('promoMessage');
            
            if (PROMO_CODES[code]) {
                appliedPromo = { code, ...PROMO_CODES[code] };
                localStorage.setItem('elegante_promo', JSON.stringify(appliedPromo));
                
                messageEl.textContent = 'Promo code applied successfully!';
                messageEl.className = 'promo-message success';
                
                document.getElementById('promoInput').value = '';
                updatePromoUI();
                updateOrderSummary();
                showToast('Promo code applied!', 'success');
                
                setTimeout(() => {
                    messageEl.className = 'promo-message';
                }, 3000);
            } else {
                messageEl.textContent = 'Invalid promo code. Please try again.';
                messageEl.className = 'promo-message error';
            }
        });

        function updatePromoUI() {
            const appliedPromoEl = document.getElementById('appliedPromo');
            const promoForm = document.getElementById('promoForm');
            
            if (appliedPromo) {
                appliedPromoEl.style.display = 'flex';
                document.getElementById('appliedPromoCode').textContent = `${appliedPromo.code} (${appliedPromo.type === 'percentage' ? appliedPromo.value + '%' : '$' + appliedPromo.value} OFF)`;
                promoForm.style.display = 'none';
            } else {
                appliedPromoEl.style.display = 'none';
                promoForm.style.display = 'flex';
            }
        }

        document.getElementById('removePromo').addEventListener('click', function() {
            appliedPromo = null;
            localStorage.removeItem('elegante_promo');
            updatePromoUI();
            updateOrderSummary();
            showToast('Promo code removed', 'success');
        });

        // Load saved promo
        function loadSavedPromo() {
            const savedPromo = localStorage.getItem('elegante_promo');
            if (savedPromo) {
                appliedPromo = JSON.parse(savedPromo);
                updatePromoUI();
            }
        }

        // ============================================
        // CHECKOUT BUTTON
        // ============================================
        document.getElementById('checkoutBtn').addEventListener('click', function() {
            if (cart.length > 0) {
                showToast('Redirecting to checkout...', 'success');
                // In a real app, this would redirect to a checkout page
                setTimeout(() => {
                    alert('This would redirect to the checkout page in a real implementation.');
                }, 1000);
            }
        });

        // ============================================
        // TOAST NOTIFICATIONS
        // ============================================
        function showToast(message, type = 'default') {
            const container = document.getElementById('toastContainer');
            const toast = document.createElement('div');
            toast.className = `toast ${type}`;
            toast.innerHTML = `
                <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
                <span>${message}</span>
            `;
            container.appendChild(toast);

            setTimeout(() => {
                toast.classList.add('hiding');
                setTimeout(() => {
                    toast.remove();
                }, 400);
            }, 3000);
        }

        // ============================================
        // RECOMMENDATIONS SWIPER
        // ============================================
        const recommendationsSwiper = new Swiper('.recommendations-swiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination-recommendations',
                clickable: true,
            },
            breakpoints: {
                576: {
                    slidesPerView: 2,
                },
                992: {
                    slidesPerView: 3,
                },
                1200: {
                    slidesPerView: 4,
                },
            }
        });

        // Quick add from recommendations
        document.querySelectorAll('.product-quick-add').forEach(btn => {
            btn.addEventListener('click', function() {
                const originalText = this.textContent;
                this.textContent = 'Added!';
                this.style.background = 'var(--success)';
                showToast('Item added to cart', 'success');
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.background = '';
                }, 2000);
            });
        });

        // INITIALIZE
        // ============================================
        document.addEventListener('DOMContentLoaded', function() {
            initCart();
            loadSavedPromo();
            renderCart();
        });
    