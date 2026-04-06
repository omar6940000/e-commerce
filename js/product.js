

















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
        // PRODUCT GALLERY
        // ============================================
        const mainImage = document.getElementById('mainImage');
        const thumbnails = document.querySelectorAll('.thumbnail-item');
        const mainImageContainer = document.getElementById('mainImageContainer');

        // Thumbnail click
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', function() {
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                mainImage.src = this.dataset.image;
            });
        });

        // Image zoom on hover
        mainImageContainer.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width * 100;
            const y = (e.clientY - rect.top) / rect.height * 100;
            mainImage.style.transformOrigin = `${x}% ${y}%`;
        });

        mainImageContainer.addEventListener('mouseleave', function() {
            mainImage.style.transformOrigin = 'center center';
        });

        // ============================================
        // LIGHTBOX
        // ============================================
        const lightbox = document.getElementById('lightbox');
        const lightboxImage = document.getElementById('lightboxImage');
        const lightboxClose = document.getElementById('lightboxClose');
        const lightboxPrev = document.getElementById('lightboxPrev');
        const lightboxNext = document.getElementById('lightboxNext');
        const fullscreenBtn = document.getElementById('fullscreenBtn');
        let currentImageIndex = 0;
        const images = Array.from(thumbnails).map(t => t.dataset.image);

        fullscreenBtn.addEventListener('click', function() {
            currentImageIndex = Array.from(thumbnails).findIndex(t => t.classList.contains('active'));
            openLightbox(currentImageIndex);
        });

        function openLightbox(index) {
            currentImageIndex = index;
            lightboxImage.src = images[index];
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) closeLightbox();
        });

        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }

        lightboxPrev.addEventListener('click', function(e) {
            e.stopPropagation();
            currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
            lightboxImage.src = images[currentImageIndex];
        });

        lightboxNext.addEventListener('click', function(e) {
            e.stopPropagation();
            currentImageIndex = (currentImageIndex + 1) % images.length;
            lightboxImage.src = images[currentImageIndex];
        });

        // Keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') lightboxPrev.click();
            if (e.key === 'ArrowRight') lightboxNext.click();
        });

        // ============================================
        // SIZE SELECTOR
        // ============================================
        const sizeInputs = document.querySelectorAll('input[name="size"]');
        const selectedSizeDisplay = document.getElementById('selectedSize');

        sizeInputs.forEach(input => {
            input.addEventListener('change', function() {
                selectedSizeDisplay.textContent = this.value;
            });
        });

        // ============================================
        // COLOR SELECTOR
        // ============================================
        const colorInputs = document.querySelectorAll('input[name="color"]');
        const selectedColorDisplay = document.getElementById('selectedColor');

        colorInputs.forEach(input => {
            input.addEventListener('change', function() {
                selectedColorDisplay.textContent = this.value;
            });
        });

        // ============================================
        // QUANTITY SELECTOR
        // ============================================
        const qtyInput = document.getElementById('qtyInput');
        const qtyMinus = document.getElementById('qtyMinus');
        const qtyPlus = document.getElementById('qtyPlus');

        qtyMinus.addEventListener('click', function() {
            let value = parseInt(qtyInput.value);
            if (value > 1) qtyInput.value = value - 1;
        });

        qtyPlus.addEventListener('click', function() {
            let value = parseInt(qtyInput.value);
            if (value < 10) qtyInput.value = value + 1;
        });

        // ============================================
        // ADD TO CART
        // ============================================
        const addToCartBtn = document.getElementById('addToCart');

        addToCartBtn.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-check"></i> Added to Cart';
            this.classList.add('added');
            
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-shopping-bag"></i> Add to Cart';
                this.classList.remove('added');
            }, 2000);
        });

        // ============================================
        // WISHLIST
        // ============================================
        const wishlistBtn = document.getElementById('wishlistBtn');

        wishlistBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            const icon = this.querySelector('i');
            icon.classList.toggle('far');
            icon.classList.toggle('fas');
        });

        // ============================================
        // PRODUCT TABS
        // ============================================
        const tabBtns = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const tabId = this.dataset.tab;
                
                tabBtns.forEach(b => b.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));
                
                this.classList.add('active');
                document.getElementById(tabId).classList.add('active');
            });
        });

        // ============================================
        // RELATED PRODUCTS SWIPER
        // ============================================
        const relatedSwiper = new Swiper('.related-swiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination-related',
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

        // ============================================
        // RATING SELECT
        // ============================================
        const ratingSelect = document.getElementById('ratingSelect');
        const ratingStars = ratingSelect.querySelectorAll('i');
        let selectedRating = 0;

        ratingStars.forEach(star => {
            star.addEventListener('mouseenter', function() {
                const rating = parseInt(this.dataset.rating);
                highlightStars(rating);
            });

            star.addEventListener('click', function() {
                selectedRating = parseInt(this.dataset.rating);
                highlightStars(selectedRating, true);
            });
        });

        ratingSelect.addEventListener('mouseleave', function() {
            highlightStars(selectedRating, true);
        });

        function highlightStars(rating, isSelected = false) {
            ratingStars.forEach(star => {
                const starRating = parseInt(star.dataset.rating);
                if (starRating <= rating) {
                    star.classList.remove('far');
                    star.classList.add('fas');
                    if (isSelected) star.classList.add('active');
                } else {
                    star.classList.remove('fas', 'active');
                    star.classList.add('far');
                }
            });
        }

        // ============================================
        // WRITE REVIEW SCROLL
        // ============================================
        document.getElementById('writeReviewBtn').addEventListener('click', function() {
            document.getElementById('reviewForm').scrollIntoView({ behavior: 'smooth' });
        });

        // ============================================
        // PRODUCT CARD INTERACTIONS
        // ============================================
        document.querySelectorAll('.product-action-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const icon = this.querySelector('i');
                if (icon.classList.contains('fa-heart')) {
                    icon.classList.toggle('far');
                    icon.classList.toggle('fas');
                }
            });
        });
    