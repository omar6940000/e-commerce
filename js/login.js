
        // ========================================
        // Initialize AOS
        // ========================================
        AOS.init({
            duration: 800,
            easing: 'ease-out',
            once: true,
            offset: 50
        });

        // ========================================
        // Preloader
        // ========================================
        window.addEventListener('load', function() {
            setTimeout(function() {
                document.getElementById('preloader').classList.add('hidden');
            }, 500);
        });

        // ========================================
        // Navbar Scroll Effect
        // ========================================
        window.addEventListener('scroll', function() {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // ========================================
        // Cart Count from LocalStorage
        // ========================================
        function updateCartCount() {
            const cart = JSON.parse(localStorage.getItem('cart')) || [];
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            document.getElementById('cartCount').textContent = totalItems;
        }
        updateCartCount();

        // ========================================
        // Toggle Password Visibility
        // ========================================
        function togglePassword(inputId, button) {
            const input = document.getElementById(inputId);
            const icon = button.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        }

        // ========================================
        // Email Validation
        // ========================================
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        // ========================================
        // Login Form Validation & Submission
        // ========================================
        const loginForm = document.getElementById('loginForm');
        const loginEmail = document.getElementById('loginEmail');
        const loginPassword = document.getElementById('loginPassword');
        const loginEmailError = document.getElementById('loginEmailError');
        const loginPasswordError = document.getElementById('loginPasswordError');

        // Real-time validation
        loginEmail.addEventListener('input', function() {
            if (this.value && !isValidEmail(this.value)) {
                this.classList.add('error');
                this.classList.remove('success');
                loginEmailError.classList.add('show');
            } else if (this.value && isValidEmail(this.value)) {
                this.classList.remove('error');
                this.classList.add('success');
                loginEmailError.classList.remove('show');
            } else {
                this.classList.remove('error', 'success');
                loginEmailError.classList.remove('show');
            }
        });

        loginPassword.addEventListener('input', function() {
            if (this.value) {
                this.classList.remove('error');
                this.classList.add('success');
                loginPasswordError.classList.remove('show');
            }
        });

        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            
            // Validate email
            if (!loginEmail.value || !isValidEmail(loginEmail.value)) {
                loginEmail.classList.add('error', 'shake');
                loginEmailError.classList.add('show');
                isValid = false;
                setTimeout(() => loginEmail.classList.remove('shake'), 500);
            }
            
            // Validate password
            if (!loginPassword.value) {
                loginPassword.classList.add('error', 'shake');
                loginPasswordError.classList.add('show');
                isValid = false;
                setTimeout(() => loginPassword.classList.remove('shake'), 500);
            }
            
            if (isValid) {
                // Show loading state
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
                submitBtn.disabled = true;
                
                // Simulate API call
                setTimeout(function() {
                    // Store user session (UI only)
                    localStorage.setItem('userLoggedIn', 'true');
                    localStorage.setItem('userEmail', loginEmail.value);
                    
                    // Hide form, show success
                    document.getElementById('loginFormContainer').style.display = 'none';
                    document.getElementById('loginSuccessMessage').classList.add('show');
                    
                    // Redirect after delay
                    setTimeout(function() {
                        window.location.href = 'index.html';
                    }, 2000);
                }, 1500);
            }
        });

        // ========================================
        // Forgot Password Functions
        // ========================================
        function showForgotPassword(e) {
            e.preventDefault();
            document.getElementById('loginFormContainer').style.display = 'none';
            document.getElementById('forgotPasswordContainer').style.display = 'block';
        }

        function showLoginForm(e) {
            e.preventDefault();
            document.getElementById('forgotPasswordContainer').style.display = 'none';
            document.getElementById('resetLinkSentMessage').classList.remove('show');
            document.getElementById('loginFormContainer').style.display = 'block';
        }

        // Forgot Password Form
        const forgotPasswordForm = document.getElementById('forgotPasswordForm');
        const forgotEmail = document.getElementById('forgotEmail');
        const forgotEmailError = document.getElementById('forgotEmailError');

        forgotPasswordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!forgotEmail.value || !isValidEmail(forgotEmail.value)) {
                forgotEmail.classList.add('error', 'shake');
                forgotEmailError.classList.add('show');
                setTimeout(() => forgotEmail.classList.remove('shake'), 500);
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(function() {
                document.getElementById('forgotPasswordContainer').style.display = 'none';
                document.getElementById('resetLinkSentMessage').classList.add('show');
            }, 1500);
        });

        // ========================================
        // Social Login (UI Only)
        // ========================================
        function socialLogin(provider) {
            const btn = event.target.closest('.btn-social');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connecting...';
            btn.disabled = true;
            
            setTimeout(function() {
                localStorage.setItem('userLoggedIn', 'true');
                localStorage.setItem('loginProvider', provider);
                
                document.getElementById('loginFormContainer').style.display = 'none';
                document.getElementById('loginSuccessMessage').classList.add('show');
                
                setTimeout(function() {
                    window.location.href = 'index.html';
                }, 2000);
            }, 1500);
        }
    