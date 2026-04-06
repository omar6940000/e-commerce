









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
        // CONFIGURATION & DATA
        // ============================================
        const PROMO_CODES = {
            'SAVE10': { type: 'percentage', value: 10 },
            'SAVE20': { type: 'percentage', value: 20 },
            'FLAT50': { type: 'fixed', value: 50 },
            'WELCOME': { type: 'percentage', value: 15 }
        };

        // State
        let cart = [];
        let appliedPromo = null;
        let selectedShipping = 0;
        let formValid = false;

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
        function initCart() {
            const savedCart = localStorage.getItem('elegante_cart');
            if (savedCart) {
                cart = JSON.parse(savedCart);
            }
            updateCartBadge();
        }

        function updateCartBadge() {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            document.getElementById('cartBadge').textContent = totalItems;
        }

        function renderOrderItems() {
            const orderItemsContainer = document.getElementById('orderItems');
            const checkoutContainer = document.getElementById('checkoutContainer');
            const emptyCartState = document.getElementById('emptyCartState');

            if (cart.length === 0) {
                checkoutContainer.querySelector('.checkout-form-wrapper').style.display = 'none';
                checkoutContainer.querySelector('.order-summary-wrapper').style.display = 'none';
                emptyCartState.style.display = 'block';
                return;
            }

            orderItemsContainer.innerHTML = cart.map(item => `
                <div class="order-item">
                    <div class="order-item-image">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="order-item-qty">${item.quantity}</div>
                    </div>
                    <div class="order-item-details">
                        <h4 class="order-item-name">${item.name}</h4>
                        <p class="order-item-meta">Size: ${item.size} | Color: ${item.color}</p>
                        <p class="order-item-price">$${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                </div>
            `).join('');

            updateOrderSummary();
        }

        function updateOrderSummary() {
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            
            let discount = 0;
            if (appliedPromo) {
                if (appliedPromo.type === 'percentage') {
                    discount = subtotal * (appliedPromo.value / 100);
                } else {
                    discount = appliedPromo.value;
                }
            }
            
            const total = subtotal + selectedShipping - discount;

            document.getElementById('subtotalAmount').textContent = `$${subtotal.toFixed(2)}`;
            
            if (selectedShipping === 0) {
                document.getElementById('shippingAmount').textContent = 'FREE';
                document.getElementById('shippingAmount').style.color = 'var(--success)';
            } else {
                document.getElementById('shippingAmount').textContent = `$${selectedShipping.toFixed(2)}`;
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
        // SHIPPING METHOD SELECTION
        // ============================================
        document.querySelectorAll('.shipping-option').forEach(option => {
            option.addEventListener('click', function() {
                document.querySelectorAll('.shipping-option').forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                this.querySelector('input').checked = true;
                selectedShipping = parseFloat(this.dataset.shipping);
                updateOrderSummary();
            });
        });

        // ============================================
        // PAYMENT METHOD SELECTION
        // ============================================
        document.querySelectorAll('.payment-option').forEach(option => {
            option.addEventListener('click', function() {
                document.querySelectorAll('.payment-option').forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                this.querySelector('input').checked = true;

                // Toggle card details visibility
                document.querySelectorAll('.card-details').forEach(details => details.classList.remove('visible'));
                const cardDetails = this.querySelector('.card-details');
                if (cardDetails) {
                    cardDetails.classList.add('visible');
                }

                validateForm();
            });
        });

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

        function loadSavedPromo() {
            const savedPromo = localStorage.getItem('elegante_promo');
            if (savedPromo) {
                appliedPromo = JSON.parse(savedPromo);
                updatePromoUI();
            }
        }

        // ============================================
        // FORM VALIDATION
        // ============================================
        const formFields = [
            'firstName', 'lastName', 'email', 'phone', 
            'country', 'city', 'address', 'postalCode'
        ];

        const cardFields = ['cardNumber', 'cardName', 'expiryDate', 'cvv'];

        function validateField(field) {
            const input = document.getElementById(field);
            if (!input) return true;

            const formGroup = input.closest('.form-group');
            const value = input.value.trim();
            let isValid = true;

            switch(field) {
                case 'email':
                    isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
                    break;
                case 'phone':
                    isValid = /^[\d\s\-\+\(\)]{7,20}$/.test(value);
                    break;
                case 'cardNumber':
                    isValid = /^[\d\s]{13,19}$/.test(value.replace(/\s/g, ''));
                    break;
                case 'expiryDate':
                    isValid = /^(0[1-9]|1[0-2])\/\d{2}$/.test(value);
                    break;
                case 'cvv':
                    isValid = /^\d{3,4}$/.test(value);
                    break;
                default:
                    isValid = value.length > 0;
            }

            if (isValid) {
                formGroup?.classList.remove('has-error');
                input.classList.remove('invalid');
                input.classList.add('valid');
                const icon = formGroup?.querySelector('.input-icon');
                if (icon) {
                    icon.classList.remove('invalid');
                    icon.classList.add('valid');
                }
            } else if (value.length > 0) {
                formGroup?.classList.add('has-error');
                input.classList.remove('valid');
                input.classList.add('invalid');
                const icon = formGroup?.querySelector('.input-icon');
                if (icon) {
                    icon.classList.remove('valid');
                    icon.classList.add('invalid');
                }
            }

            return isValid;
        }

        function validateForm() {
            let allValid = true;

            formFields.forEach(field => {
                const input = document.getElementById(field);
                if (input && input.hasAttribute('required')) {
                    if (!input.value.trim() || !validateField(field)) {
                        allValid = false;
                    }
                }
            });

            // Validate card fields if card payment is selected
            const cardPayment = document.querySelector('input[name="payment"][value="card"]');
            if (cardPayment && cardPayment.checked) {
                cardFields.forEach(field => {
                    const input = document.getElementById(field);
                    if (input && !validateField(field)) {
                        allValid = false;
                    }
                });
            }

            // Check terms checkbox
            const termsCheckbox = document.getElementById('termsCheckbox');
            allValid = allValid && termsCheckbox.checked;

            // Check if cart has items
            allValid = allValid && cart.length > 0;

            formValid = allValid;
            document.getElementById('placeOrderBtn').disabled = !allValid;

            return allValid;
        }

        // Add event listeners for form validation
        formFields.forEach(field => {
            const input = document.getElementById(field);
            if (input) {
                input.addEventListener('blur', () => validateField(field));
                input.addEventListener('input', () => {
                    if (input.classList.contains('invalid')) {
                        validateField(field);
                    }
                    validateForm();
                });
            }
        });

        cardFields.forEach(field => {
            const input = document.getElementById(field);
            if (input) {
                input.addEventListener('blur', () => validateField(field));
                input.addEventListener('input', () => {
                    if (input.classList.contains('invalid')) {
                        validateField(field);
                    }
                    validateForm();
                });
            }
        });

        // Card number formatting
        document.getElementById('cardNumber')?.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            value = value.replace(/(\d{4})/g, '$1 ').trim();
            e.target.value = value;
        });

        // Expiry date formatting
        document.getElementById('expiryDate')?.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });

        // Terms checkbox
        document.getElementById('termsCheckbox').addEventListener('change', validateForm);

        // ============================================
        // PLACE ORDER
        // ============================================
        document.getElementById('placeOrderBtn').addEventListener('click', function() {
            if (!validateForm()) {
                showToast('Please fill in all required fields', 'error');
                return;
            }

            // Show loading state
            this.classList.add('loading');

            // Simulate order processing
            setTimeout(() => {
                this.classList.remove('loading');
                
                // Generate order number
                const orderNumber = 'ELG-' + Date.now().toString().slice(-6);
                document.getElementById('orderNumber').textContent = orderNumber;

                // Clear cart
                cart = [];
                localStorage.removeItem('elegante_cart');
                localStorage.removeItem('elegante_promo');
                updateCartBadge();

                // Show success modal
                document.getElementById('successModal').classList.add('active');
                document.body.style.overflow = 'hidden';
            }, 2000);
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
        // INITIALIZE
        // ============================================
        document.addEventListener('DOMContentLoaded', function() {
            initCart();
            loadSavedPromo();
            renderOrderItems();
            validateForm();
        });
    