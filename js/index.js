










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
            }, 1000);
        });

        // ============================================
        // INITIALIZE AOS ANIMATIONS
        // ============================================
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });

        // ============================================
        // HERO SWIPER
        // ============================================
        const heroSwiper = new Swiper('.hero-swiper', {
            loop: true,
            effect: 'fade',
            speed: 1000,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.hero-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.hero-next',
                prevEl: '.hero-prev',
            },
        });

        // ============================================
        // BESTSELLERS SWIPER
        // ============================================
        const bestsellersSwiper = new Swiper('.bestsellers-swiper', {
            loop: true,
            slidesPerView: 'auto',
            spaceBetween: 30,
            centeredSlides: true,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination-bestsellers',
                clickable: true,
            },
            breakpoints: {
                576: {
                    slidesPerView: 2,
                    centeredSlides: false,
                },
                992: {
                    slidesPerView: 3,
                    centeredSlides: false,
                },
                1200: {
                    slidesPerView: 4,
                    centeredSlides: false,
                },
            }
        });

        // ============================================
        // TESTIMONIALS SWIPER
        // ============================================
        const testimonialsSwiper = new Swiper('.testimonials-swiper', {
            loop: true,
            effect: 'fade',
            speed: 800,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.testimonials-pagination',
                clickable: true,
            },
        });

        // ============================================
        // NAVBAR SCROLL EFFECT
        // ============================================
        // const navbar = document.getElementById('navbar');
        // window.addEventListener('scroll', function() {
        //     if (window.scrollY > 100) {
        //         navbar.classList.add('scrolled');
        //     } else {
        //         navbar.classList.remove('scrolled');
        //     }
        // });

        // ============================================
        // MOBILE MENU
        // ============================================
        // const mobileToggle = document.getElementById('mobileToggle');
        // const navMenu = document.getElementById('navMenu');
        // const mobileOverlay = document.getElementById('mobileOverlay');

        // mobileToggle.addEventListener('click', function() {
        //     this.classList.toggle('active');
        //     navMenu.classList.toggle('active');
        //     mobileOverlay.classList.toggle('active');
        //     document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        // });

        // mobileOverlay.addEventListener('click', function() {
        //     mobileToggle.classList.remove('active');
        //     navMenu.classList.remove('active');
        //     mobileOverlay.classList.remove('active');
        //     document.body.style.overflow = '';
        // });

        // Mobile dropdown toggle
        // const navItems = document.querySelectorAll('.nav-item');
        // navItems.forEach(item => {
        //     const link = item.querySelector('.nav-link');
        //     if (item.querySelector('.mega-menu') || item.querySelector('.dropdown-menu-simple')) {
        //         link.addEventListener('click', function(e) {
        //             if (window.innerWidth < 992) {
        //                 e.preventDefault();
        //                 item.classList.toggle('active');
        //             }
        //         });
        //     }
        // });

        // ============================================
        // SEARCH MODAL
        // ============================================
        // const searchIcon = document.getElementById('searchIcon');
        // const searchModal = document.getElementById('searchModal');
        // const searchClose = document.getElementById('searchClose');

        // searchIcon.addEventListener('click', function() {
        //     searchModal.classList.add('active');
        //     document.body.style.overflow = 'hidden';
        // });

        // searchClose.addEventListener('click', function() {
        //     searchModal.classList.remove('active');
        //     document.body.style.overflow = '';
        // });

        // searchModal.addEventListener('click', function(e) {
        //     if (e.target === searchModal) {
        //         searchModal.classList.remove('active');
        //         document.body.style.overflow = '';
        //     }
        // });

        // ============================================
        // COUNTDOWN TIMER
        // ============================================
        function updateCountdown() {
            // Set the end date (30 days from now)
            const endDate = new Date();
            endDate.setDate(endDate.getDate() + 30);

            function update() {
                const now = new Date();
                const diff = endDate - now;

                if (diff <= 0) {
                    document.getElementById('days').textContent = '00';
                    document.getElementById('hours').textContent = '00';
                    document.getElementById('minutes').textContent = '00';
                    document.getElementById('seconds').textContent = '00';
                    return;
                }

                const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((diff % (1000 * 60)) / 1000);

                document.getElementById('days').textContent = days.toString().padStart(2, '0');
                document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
                document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
                document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
            }

            update();
            setInterval(update, 1000);
        }
        updateCountdown();

        // ============================================
        // BACK TO TOP BUTTON
        // ============================================
        // const backToTop = document.getElementById('backToTop');

        // window.addEventListener('scroll', function() {
        //     if (window.scrollY > 500) {
        //         backToTop.classList.add('visible');
        //     } else {
        //         backToTop.classList.remove('visible');
        //     }
        // });

        // backToTop.addEventListener('click', function() {
        //     window.scrollTo({
        //         top: 0,
        //         behavior: 'smooth'
        //     });
        // });

        // ============================================
        // PRODUCT FILTER BUTTONS
        // ============================================
        // const filterBtns = document.querySelectorAll('.filter-btn');
        // filterBtns.forEach(btn => {
        //     btn.addEventListener('click', function() {
        //         filterBtns.forEach(b => b.classList.remove('active'));
        //         this.classList.add('active');
        //     });
        // });

        // ============================================
        // NEWSLETTER FORM
        // ============================================
        const newsletterForm = document.querySelector('.newsletter-form');
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('.newsletter-input').value;
            if (email) {
                alert('Thank you for subscribing! You will receive our latest updates at ' + email);
                this.reset();
            }
        });

        // ============================================
        // PRODUCT WISHLIST TOGGLE
        // ============================================
        const wishlistBtns = document.querySelectorAll('.product-action-btn:first-child');
        wishlistBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const icon = this.querySelector('i');
                if (icon.classList.contains('fas')) {
                    icon.classList.remove('fas');
                    icon.classList.add('far');
                } else {
                    icon.classList.remove('far');
                    icon.classList.add('fas');
                }
            });
        });










        
    