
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
        // Validation Helpers
        // ========================================
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }

        function checkPasswordStrength(password) {
            let strength = 0;
            if (password.length >= 8) strength++;
            if (/[A-Z]/.test(password)) strength++;
            if (/[a-z]/.test(password)) strength++;
            if (/[0-9]/.test(password)) strength++;
            if (/[^A-Za-z0-9]/.test(password)) strength++;
            
            if (strength <= 2) return 'weak';
            if (strength <= 4) return 'medium';
            return 'strong';
        }

        function updatePasswordRequirements(password) {
            const reqLength = document.getElementById('reqLength');
            const reqUpper = document.getElementById('reqUpper');
            const reqLower = document.getElementById('reqLower');
            const reqNumber = document.getElementById('reqNumber');

            // Length check
            if (password.length >= 8) {
                reqLength.classList.add('met');
                reqLength.querySelector('i').classList.replace('fa-circle', 'fa-check-circle');
            } else {
                reqLength.classList.remove('met');
                reqLength.querySelector('i').classList.replace('fa-check-circle', 'fa-circle');
            }

            // Uppercase check
            if (/[A-Z]/.test(password)) {
                reqUpper.classList.add('met');
                reqUpper.querySelector('i').classList.replace('fa-circle', 'fa-check-circle');
            } else {
                reqUpper.classList.remove('met');
                reqUpper.querySelector('i').classList.replace('fa-check-circle', 'fa-circle');
            }

            // Lowercase check
            if (/[a-z]/.test(password)) {
                reqLower.classList.add('met');
                reqLower.querySelector('i').classList.replace('fa-circle', 'fa-check-circle');
            } else {
                reqLower.classList.remove('met');
                reqLower.querySelector('i').classList.replace('fa-check-circle', 'fa-circle');
            }

            // Number check
            if (/[0-9]/.test(password)) {
                reqNumber.classList.add('met');
                reqNumber.querySelector('i').classList.replace('fa-circle', 'fa-check-circle');
            } else {
                reqNumber.classList.remove('met');
                reqNumber.querySelector('i').classList.replace('fa-check-circle', 'fa-circle');
            }
        }

        // ========================================
        // Form Elements
        // ========================================
        const registerForm = document.getElementById('registerForm');
        const firstName = document.getElementById('firstName');
        const lastName = document.getElementById('lastName');
        const registerEmail = document.getElementById('registerEmail');
        const registerPassword = document.getElementById('registerPassword');
        const confirmPassword = document.getElementById('confirmPassword');
        const agreeTerms = document.getElementById('agreeTerms');
        const passwordStrength = document.getElementById('passwordStrength');
        const passwordStrengthFill = document.getElementById('passwordStrengthFill');
        const passwordStrengthText = document.getElementById('passwordStrengthText');
        const passwordRequirements = document.getElementById('passwordRequirements');

        // ========================================
        // Real-time Validation
        // ========================================
        firstName.addEventListener('input', function() {
            if (this.value.trim()) {
                this.classList.remove('error');
                this.classList.add('success');
                document.getElementById('firstNameError').classList.remove('show');
            } else {
                this.classList.remove('success');
            }
        });

        lastName.addEventListener('input', function() {
            if (this.value.trim()) {
                this.classList.remove('error');
                this.classList.add('success');
                document.getElementById('lastNameError').classList.remove('show');
            } else {
                this.classList.remove('success');
            }
        });

        registerEmail.addEventListener('input', function() {
            if (this.value && !isValidEmail(this.value)) {
                this.classList.add('error');
                this.classList.remove('success');
                document.getElementById('registerEmailError').classList.add('show');
            } else if (this.value && isValidEmail(this.value)) {
                this.classList.remove('error');
                this.classList.add('success');
                document.getElementById('registerEmailError').classList.remove('show');
            } else {
                this.classList.remove('error', 'success');
                document.getElementById('registerEmailError').classList.remove('show');
            }
        });

        registerPassword.addEventListener('focus', function() {
            passwordStrength.style.display = 'block';
            passwordRequirements.style.display = 'block';
        });

        registerPassword.addEventListener('input', function() {
            const password = this.value;
            
            if (password) {
                const strength = checkPasswordStrength(password);
                
                passwordStrengthFill.className = 'password-strength-fill ' + strength;
                passwordStrengthText.className = 'password-strength-text ' + strength;
                
                if (strength === 'weak') {
                    passwordStrengthText.textContent = 'Weak password';
                } else if (strength === 'medium') {
                    passwordStrengthText.textContent = 'Medium password';
                } else {
                    passwordStrengthText.textContent = 'Strong password';
                }
                
                updatePasswordRequirements(password);
                
                this.classList.remove('error');
                document.getElementById('registerPasswordError').classList.remove('show');
            } else {
                passwordStrengthFill.className = 'password-strength-fill';
                passwordStrengthText.textContent = '';
            }

            // Check confirm password match
            if (confirmPassword.value && confirmPassword.value !== password) {
                confirmPassword.classList.add('error');
                document.getElementById('confirmPasswordError').classList.add('show');
            } else if (confirmPassword.value && confirmPassword.value === password) {
                confirmPassword.classList.remove('error');
                confirmPassword.classList.add('success');
                document.getElementById('confirmPasswordError').classList.remove('show');
            }
        });

        confirmPassword.addEventListener('input', function() {
            if (this.value && this.value !== registerPassword.value) {
                this.classList.add('error');
                this.classList.remove('success');
                document.getElementById('confirmPasswordError').classList.add('show');
            } else if (this.value && this.value === registerPassword.value) {
                this.classList.remove('error');
                this.classList.add('success');
                document.getElementById('confirmPasswordError').classList.remove('show');
            } else {
                this.classList.remove('error', 'success');
                document.getElementById('confirmPasswordError').classList.remove('show');
            }
        });

        agreeTerms.addEventListener('change', function() {
            if (this.checked) {
                document.getElementById('agreeTermsError').classList.remove('show');
            }
        });

        // ========================================
        // Form Submission
        // ========================================
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            
            // Validate first name
            if (!firstName.value.trim()) {
                firstName.classList.add('error', 'shake');
                document.getElementById('firstNameError').classList.add('show');
                isValid = false;
                setTimeout(() => firstName.classList.remove('shake'), 500);
            }
            
            // Validate last name
            if (!lastName.value.trim()) {
                lastName.classList.add('error', 'shake');
                document.getElementById('lastNameError').classList.add('show');
                isValid = false;
                setTimeout(() => lastName.classList.remove('shake'), 500);
            }
            
            // Validate email
            if (!registerEmail.value || !isValidEmail(registerEmail.value)) {
                registerEmail.classList.add('error', 'shake');
                document.getElementById('registerEmailError').classList.add('show');
                isValid = false;
                setTimeout(() => registerEmail.classList.remove('shake'), 500);
            }
            
            // Validate password
            if (!registerPassword.value || registerPassword.value.length < 8) {
                registerPassword.classList.add('error', 'shake');
                document.getElementById('registerPasswordError').textContent = 'Password must be at least 8 characters';
                document.getElementById('registerPasswordError').classList.add('show');
                isValid = false;
                setTimeout(() => registerPassword.classList.remove('shake'), 500);
            }
            
            // Validate confirm password
            if (confirmPassword.value !== registerPassword.value) {
                confirmPassword.classList.add('error', 'shake');
                document.getElementById('confirmPasswordError').classList.add('show');
                isValid = false;
                setTimeout(() => confirmPassword.classList.remove('shake'), 500);
            }
            
            // Validate terms
            if (!agreeTerms.checked) {
                document.getElementById('agreeTermsError').classList.add('show');
                isValid = false;
            }
            
            if (isValid) {
                // Show loading state
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
                submitBtn.disabled = true;
                
                // Simulate API call
                setTimeout(function() {
                    // Store user data (UI only)
                    localStorage.setItem('userLoggedIn', 'true');
                    localStorage.setItem('userEmail', registerEmail.value);
                    localStorage.setItem('userName', firstName.value + ' ' + lastName.value);
                    localStorage.setItem('newsletter', document.getElementById('newsletter').checked);
                    
                    // Hide form, show success
                    document.getElementById('registerFormContainer').style.display = 'none';
                    document.getElementById('registerSuccessMessage').classList.add('show');
                }, 1500);
            }
        });

        // ========================================
        // Social Register (UI Only)
        // ========================================
        function socialRegister(provider) {
            const btn = event.target.closest('.btn-social');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Connecting...';
            btn.disabled = true;
            
            setTimeout(function() {
                localStorage.setItem('userLoggedIn', 'true');
                localStorage.setItem('loginProvider', provider);
                
                document.getElementById('registerFormContainer').style.display = 'none';
                document.getElementById('registerSuccessMessage').classList.add('show');
            }, 1500);
        }
    