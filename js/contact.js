 




        

      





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
        // FORM VALIDATION
        // ============================================
        const contactForm = document.getElementById('contactForm');
        const submitBtn = document.getElementById('submitBtn');
        const successMessage = document.getElementById('successMessage');

        // Validation patterns
        const patterns = {
            fullName: /^[a-zA-Z\s]{2,50}$/,
            email: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
            phone: /^[\d\s\-\+\(\)]{7,20}$/
        };

        // Validate single field
        function validateField(field) {
            const formGroup = field.closest('.form-group');
            const value = field.value.trim();
            let isValid = true;

            if (field.id === 'fullName') {
                isValid = patterns.fullName.test(value);
            } else if (field.id === 'email') {
                isValid = patterns.email.test(value);
            } else if (field.id === 'phone' && value !== '') {
                isValid = patterns.phone.test(value);
            } else if (field.id === 'subject') {
                isValid = value !== '';
            } else if (field.id === 'message') {
                isValid = value.length >= 10;
            }

            if (field.hasAttribute('required') || (field.id === 'phone' && value !== '')) {
                if (!isValid) {
                    formGroup.classList.add('has-error');
                    field.classList.add('error');
                    field.classList.remove('success');
                } else {
                    formGroup.classList.remove('has-error');
                    field.classList.remove('error');
                    if (value !== '') field.classList.add('success');
                }
            }

            return isValid;
        }

        // Real-time validation
        const formFields = contactForm.querySelectorAll('input, select, textarea');
        formFields.forEach(field => {
            field.addEventListener('blur', () => validateField(field));
            field.addEventListener('input', () => {
                if (field.classList.contains('error')) {
                    validateField(field);
                }
            });
        });

        // Form submission
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            let isFormValid = true;
            const requiredFields = contactForm.querySelectorAll('[required], #fullName, #email, #subject, #message');
            
            requiredFields.forEach(field => {
                if (!validateField(field)) {
                    isFormValid = false;
                }
            });

            if (isFormValid) {
                // Show loading state
                submitBtn.classList.add('loading');

                // Simulate form submission
                setTimeout(() => {
                    submitBtn.classList.remove('loading');
                    contactForm.style.display = 'none';
                    document.querySelector('.form-header').style.display = 'none';
                    successMessage.classList.add('show');
                }, 2000);
            } else {
                // Scroll to first error
                const firstError = contactForm.querySelector('.has-error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        });

        // ============================================
        // SUPPORT CARD CLICK
        // ============================================
        document.querySelectorAll('.support-card').forEach(card => {
            card.addEventListener('click', function() {
                // Scroll to contact form
                document.querySelector('.contact-form-wrapper').scrollIntoView({ behavior: 'smooth' });
                
                // Pre-select subject based on card clicked
                const subject = document.getElementById('subject');
                const cardTitle = this.querySelector('h4').textContent.toLowerCase();
                
                if (cardTitle.includes('order')) {
                    subject.value = 'order';
                } else if (cardTitle.includes('shipping')) {
                    subject.value = 'shipping';
                } else if (cardTitle.includes('payment')) {
                    subject.value = 'payment';
                } else {
                    subject.value = 'general';
                }
            });
        });

        // ============================================
        // NEWSLETTER FORM
        // ============================================
        document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const input = this.querySelector('input');
            const email = input.value;
            
            if (email) {
                alert('Thank you for subscribing! You will receive our latest updates at ' + email);
                input.value = '';
            }
        });
    