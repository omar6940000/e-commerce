



      // Preloader
let preloaderElem = document.getElementById('preloader');
window.addEventListener('load', () => {
    setTimeout(() => {
        preloaderElem.classList.add('hidden');
    }, 1000);
});

// Mobile Menu Toggle
let menuToggleBtn = document.getElementById('mobileToggle');
let mobileNav = document.getElementById('navMenu');
let overlayLayer = document.getElementById('mobileOverlay');

menuToggleBtn.addEventListener('click', () => {
    menuToggleBtn.classList.toggle('active');
    mobileNav.classList.toggle('active');
    overlayLayer.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
});

overlayLayer.addEventListener('click', () => {
    menuToggleBtn.classList.remove('active');
    mobileNav.classList.remove('active');
    overlayLayer.classList.remove('active');
    document.body.style.overflow = '';
});

// Mobile Dropdown Toggle - FIXED for small screens
let dropdownItems = document.querySelectorAll('.nav-item.has-dropdown');

dropdownItems.forEach(dropItem => {
    let dropLink = dropItem.querySelector('.nav-link');
    
    dropLink.addEventListener('click', (e) => {
        if (window.innerWidth <= 992) {
            e.preventDefault();
            
            // Close other dropdowns
            dropdownItems.forEach(otherDrop => {
                if (otherDrop !== dropItem) {
                    otherDrop.classList.remove('active');
                }
            });
            
            dropItem.classList.toggle('active');
        }
    });
});

// Close dropdowns when resizing to desktop
window.addEventListener('resize', () => {
    if (window.innerWidth > 992) {
        dropdownItems.forEach(dropItem => dropItem.classList.remove('active'));
        menuToggleBtn.classList.remove('active');
        mobileNav.classList.remove('active');
        overlayLayer.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Navbar Scroll Effect
let mainNavbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        mainNavbar.classList.add('scrolled');
    } else {
        mainNavbar.classList.remove('scrolled');
    }
});

// Search Modal
let searchBtn = document.getElementById('searchIcon');
let searchPopup = document.getElementById('searchModal');
let searchCloseBtn = document.getElementById('searchClose');

searchBtn.addEventListener('click', () => {
    searchPopup.classList.add('active');
    document.body.style.overflow = 'hidden';
});

searchCloseBtn.addEventListener('click', () => {
    searchPopup.classList.remove('active');
    document.body.style.overflow = '';
});

searchPopup.addEventListener('click', (e) => {
    if (e.target === searchPopup) {
        searchPopup.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Back to Top
let backToTopBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Filter Buttons
let filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});















        
        // ============================================
        // PRODUCTS DATA
        // ============================================
        const allProducts = [
            { id: 1, name: 'Classic Navy Blue Suit', brand: 'Elegante', category: 'suits', price: 599, oldPrice: 799, image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=650&fit=crop', hoverImage: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=500&h=650&fit=crop', badge: 'new', rating: 4.5, sizes: ['S', 'M', 'L', 'XL'], colors: ['navy', 'black'], brandType: 'elegante' },
            { id: 2, name: 'Premium Cotton Shirt', brand: 'Elegante', category: 'shirts', price: 129, oldPrice: null, image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&h=650&fit=crop', hoverImage: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500&h=650&fit=crop', badge: 'trending', rating: 5, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['white', 'navy'], brandType: 'premium' },
            { id: 3, name: 'Leather Bomber Jacket', brand: 'Urban Style', category: 'jackets', price: 349, oldPrice: 499, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=650&fit=crop', hoverImage: 'https://images.unsplash.com/photo-1544923246-77307dd628b5?w=500&h=650&fit=crop', badge: 'sale', rating: 4, sizes: ['M', 'L', 'XL'], colors: ['brown', 'black'], brandType: 'urban' },
            { id: 4, name: 'Slim Fit Denim Jeans', brand: 'Elegante', category: 'jeans', price: 159, oldPrice: null, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=650&fit=crop', hoverImage: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=650&fit=crop', badge: null, rating: 4.5, sizes: ['S', 'M', 'L', 'XL'], colors: ['navy', 'black', 'gray'], brandType: 'elegante' },
            { id: 5, name: 'Luxury Chronograph Watch', brand: 'Classic Wear', category: 'accessories', price: 899, oldPrice: null, image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500&h=650&fit=crop', hoverImage: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&h=650&fit=crop', badge: 'new', rating: 5, sizes: ['One Size'], colors: ['black', 'brown'], brandType: 'classic' },
            { id: 6, name: 'Cashmere Wool Sweater', brand: 'Premium Line', category: 'hoodies', price: 249, oldPrice: null, image: 'https://images.unsplash.com/photo-1560243563-062bfc001d68?w=500&h=650&fit=crop', hoverImage: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=500&h=650&fit=crop', badge: null, rating: 4, sizes: ['S', 'M', 'L', 'XL'], colors: ['beige', 'gray', 'navy'], brandType: 'premium' },
            { id: 7, name: 'Premium Leather Sneakers', brand: 'Sport Elite', category: 'shoes', price: 199, oldPrice: 249, image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500&h=650&fit=crop', hoverImage: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=650&fit=crop', badge: 'sale', rating: 4.5, sizes: ['40', '41', '42', '43', '44'], colors: ['white', 'black'], brandType: 'sport' },
            { id: 8, name: 'Italian Leather Bag', brand: 'Elegante', category: 'accessories', price: 449, oldPrice: null, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=650&fit=crop', hoverImage: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=650&fit=crop', badge: 'trending', rating: 5, sizes: ['One Size'], colors: ['brown', 'black'], brandType: 'elegante' },
            { id: 9, name: 'Tailored Blazer', brand: 'Classic Wear', category: 'suits', price: 399, oldPrice: 549, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=650&fit=crop', hoverImage: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=500&h=650&fit=crop', badge: 'sale', rating: 4, sizes: ['S', 'M', 'L', 'XL'], colors: ['gray', 'navy', 'black'], brandType: 'classic' },
            { id: 10, name: 'Vintage Graphic Tee', brand: 'Urban Style', category: 't-shirts', price: 69, oldPrice: null, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=650&fit=crop', hoverImage: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=500&h=650&fit=crop', badge: 'new', rating: 4.5, sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['white', 'black', 'gray'], brandType: 'urban' },
            { id: 11, name: 'Formal Oxford Shoes', brand: 'Elegante', category: 'shoes', price: 299, oldPrice: null, image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500&h=650&fit=crop', hoverImage: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=500&h=650&fit=crop', badge: null, rating: 5, sizes: ['40', '41', '42', '43', '44', '45'], colors: ['black', 'brown'], brandType: 'elegante' },
            { id: 12, name: 'Performance Tracksuit', brand: 'Sport Elite', category: 'tracksuits', price: 179, oldPrice: 229, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&h=650&fit=crop', hoverImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=650&fit=crop', badge: 'sale', rating: 4, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['black', 'navy', 'gray'], brandType: 'sport' },
            { id: 13, name: 'Wool Overcoat', brand: 'Premium Line', category: 'jackets', price: 549, oldPrice: null, image: 'https://images.unsplash.com/photo-1544923246-77307dd628b5?w=500&h=650&fit=crop', hoverImage: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=650&fit=crop', badge: 'new', rating: 5, sizes: ['S', 'M', 'L', 'XL'], colors: ['black', 'gray', 'beige'], brandType: 'premium' },
            { id: 14, name: 'Classic Leather Belt', brand: 'Classic Wear', category: 'accessories', price: 89, oldPrice: null, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=650&fit=crop', hoverImage: 'https://images.unsplash.com/photo-1585856331426-d7a22d2f1b98?w=500&h=650&fit=crop', badge: null, rating: 4.5, sizes: ['S', 'M', 'L', 'XL'], colors: ['black', 'brown'], brandType: 'classic' },
            { id: 15, name: 'Zip-Up Hoodie', brand: 'Urban Style', category: 'hoodies', price: 119, oldPrice: 149, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=650&fit=crop', hoverImage: 'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=500&h=650&fit=crop', badge: 'sale', rating: 4, sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['black', 'gray', 'navy'], brandType: 'urban' },
            { id: 16, name: 'Slim Fit Chinos', brand: 'Elegante', category: 'jeans', price: 139, oldPrice: null, image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=650&fit=crop', hoverImage: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&h=650&fit=crop', badge: 'trending', rating: 4.5, sizes: ['S', 'M', 'L', 'XL'], colors: ['beige', 'navy', 'black'], brandType: 'elegante' }
        ];

        // ============================================
        // STATE MANAGEMENT
        // ============================================
        let filteredProducts = [...allProducts];
        let currentPage = 1;
        const productsPerPage = 12;
        let currentFilters = {
            category: 'all',
            sizes: [],
            colors: [],
            priceMin: 0,
            priceMax: 1000,
            brands: [],
            sort: 'newest'
        };

        // ============================================
        // PRELOADER
        // ============================================
        window.addEventListener('load', function() {
            setTimeout(function() {
                document.getElementById('preloader').classList.add('hidden');
                showSkeletonLoading();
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
        // INITIALIZE PRICE SLIDER
        // ============================================
        const priceSlider = document.getElementById('priceSlider');
        noUiSlider.create(priceSlider, {
            start: [0, 1000],
            connect: true,
            range: {
                'min': 0,
                'max': 1000
            },
            step: 10,
            format: {
                to: value => Math.round(value),
                from: value => Number(value)
            }
        });

        priceSlider.noUiSlider.on('update', function(values) {
            document.getElementById('priceMin').value = '$' + values[0];
            document.getElementById('priceMax').value = '$' + values[1];
            currentFilters.priceMin = values[0];
            currentFilters.priceMax = values[1];
        });

        priceSlider.noUiSlider.on('change', function() {
            applyFilters();
        });

        // ============================================
        // SKELETON LOADING
        // ============================================
        function showSkeletonLoading() {
            const grid = document.getElementById('productsGrid');
            let skeletonHTML = '';
            
            for (let i = 0; i < 8; i++) {
                skeletonHTML += `
                    <div class="skeleton-card">
                        <div class="skeleton-image"></div>
                        <div class="skeleton-info">
                            <div class="skeleton-line short"></div>
                            <div class="skeleton-line medium"></div>
                            <div class="skeleton-line short"></div>
                        </div>
                    </div>
                `;
            }
            
            grid.innerHTML = skeletonHTML;
            
            setTimeout(() => {
                renderProducts();
            }, 1000);
        }

        // ============================================
        // RENDER PRODUCTS
        // ============================================
        function renderProducts() {
            const grid = document.getElementById('productsGrid');
            const emptyState = document.getElementById('emptyState');
            const pagination = document.getElementById('pagination');
            
            if (filteredProducts.length === 0) {
                grid.innerHTML = '';
                emptyState.style.display = 'block';
                pagination.style.display = 'none';
                return;
            }
            
            emptyState.style.display = 'none';
            pagination.style.display = 'flex';
            
            // Calculate pagination
            const start = (currentPage - 1) * productsPerPage;
            const end = start + productsPerPage;
            const paginatedProducts = filteredProducts.slice(start, end);
            
            // Update results count
            document.getElementById('resultsCount').textContent = `${start + 1}-${Math.min(end, filteredProducts.length)}`;
            document.getElementById('totalProducts').textContent = filteredProducts.length;
            
            let html = '';
            paginatedProducts.forEach((product, index) => {
                const ratingStars = generateRatingStars(product.rating);
                const badgeHTML = product.badge ? `<span class="product-badge ${product.badge}">${product.badge === 'sale' ? '-' + Math.round((1 - product.price / product.oldPrice) * 100) + '%' : product.badge}</span>` : '';
                const oldPriceHTML = product.oldPrice ? `<span class="old-price">$${product.oldPrice.toFixed(2)}</span>` : '';
                
                html += `
                    <div class="product-card" data-index="${index}" style="animation-delay: ${index * 0.1}s">
                        <div class="product-card-image">
                            <a href="product.html">
                                <img src="${product.image}" alt="${product.name}" class="main-image">
                                <img src="${product.hoverImage}" alt="${product.name}" class="hover-image">
                            </a>
                            <div class="product-badges">
                                ${badgeHTML}
                            </div>
                            <div class="product-actions">
                                <button class="product-action-btn wishlist-btn" data-id="${product.id}"><i class="far fa-heart"></i></button>
                                <button class="product-action-btn quick-view-btn" data-id="${product.id}"><i class="fas fa-eye"></i></button>
                                <button class="product-action-btn"><i class="fas fa-sync-alt"></i></button>
                            </div>
                            <div class="product-quick-add" data-id="${product.id}">Quick Add to Cart</div>
                        </div>
                        <div class="product-card-info">
                            <p class="product-brand">${product.brand}</p>
                            <h3 class="product-name"><a href="product.html">${product.name}</a></h3>
                            <div class="product-rating">
                                ${ratingStars}
                            </div>
                            <div class="product-price">
                                <span class="current-price">$${product.price.toFixed(2)}</span>
                                ${oldPriceHTML}
                            </div>
                            <div class="product-sizes">
                                ${product.sizes.slice(0, 4).map(size => `<span class="product-size-tag">${size}</span>`).join('')}
                            </div>
                        </div>
                    </div>
                `;
            });
            
            grid.innerHTML = html;
            
            // Animate cards in
            setTimeout(() => {
                document.querySelectorAll('.product-card').forEach((card, i) => {
                    setTimeout(() => {
                        card.classList.add('visible');
                    }, i * 50);
                });
            }, 100);
            
            // Update pagination
            updatePagination();
            
            // Attach event listeners
            attachProductEventListeners();
        }

        function generateRatingStars(rating) {
            let stars = '';
            for (let i = 1; i <= 5; i++) {
                if (i <= Math.floor(rating)) {
                    stars += '<i class="fas fa-star"></i>';
                } else if (i - 0.5 <= rating) {
                    stars += '<i class="fas fa-star-half-alt"></i>';
                } else {
                    stars += '<i class="far fa-star empty"></i>';
                }
            }
            return stars;
        }

        // ============================================
        // FILTERING
        // ============================================
        function applyFilters() {
            filteredProducts = allProducts.filter(product => {
                // Category filter
                if (currentFilters.category !== 'all' && product.category !== currentFilters.category) {
                    return false;
                }
                
                // Size filter
                if (currentFilters.sizes.length > 0) {
                    const hasSize = currentFilters.sizes.some(size => product.sizes.includes(size));
                    if (!hasSize) return false;
                }
                
                // Color filter
                if (currentFilters.colors.length > 0) {
                    const hasColor = currentFilters.colors.some(color => product.colors.includes(color));
                    if (!hasColor) return false;
                }
                
                // Price filter
                if (product.price < currentFilters.priceMin || product.price > currentFilters.priceMax) {
                    return false;
                }
                
                // Brand filter
                if (currentFilters.brands.length > 0 && !currentFilters.brands.includes(product.brandType)) {
                    return false;
                }
                
                return true;
            });
            
            // Apply sorting
            sortProducts();
            
            // Reset to first page
            currentPage = 1;
            
            // Re-render
            renderProducts();
        }

        function sortProducts() {
            switch (currentFilters.sort) {
                case 'price-low':
                    filteredProducts.sort((a, b) => a.price - b.price);
                    break;
                case 'price-high':
                    filteredProducts.sort((a, b) => b.price - a.price);
                    break;
                case 'rating':
                    filteredProducts.sort((a, b) => b.rating - a.rating);
                    break;
                case 'popular':
                    filteredProducts.sort((a, b) => b.rating - a.rating);
                    break;
                case 'newest':
                default:
                    filteredProducts.sort((a, b) => b.id - a.id);
                    break;
            }
        }

        // ============================================
        // PAGINATION
        // ============================================
        function updatePagination() {
            const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
            const pagination = document.getElementById('pagination');
            
            let html = `<button class="page-btn" id="prevPage" ${currentPage === 1 ? 'disabled' : ''}><i class="fas fa-chevron-left"></i></button>`;
            
            for (let i = 1; i <= Math.min(totalPages, 5); i++) {
                html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
            }
            
            if (totalPages > 5) {
                html += `<span class="page-dots">...</span>`;
                html += `<button class="page-btn" data-page="${totalPages}">${totalPages}</button>`;
            }
            
            html += `<button class="page-btn" id="nextPage" ${currentPage === totalPages ? 'disabled' : ''}><i class="fas fa-chevron-right"></i></button>`;
            
            pagination.innerHTML = html;
            
            // Attach pagination event listeners
            pagination.querySelectorAll('.page-btn[data-page]').forEach(btn => {
                btn.addEventListener('click', () => {
                    currentPage = parseInt(btn.dataset.page);
                    renderProducts();
                    window.scrollTo({ top: 400, behavior: 'smooth' });
                });
            });
            
            document.getElementById('prevPage')?.addEventListener('click', () => {
                if (currentPage > 1) {
                    currentPage--;
                    renderProducts();
                    window.scrollTo({ top: 400, behavior: 'smooth' });
                }
            });
            
            document.getElementById('nextPage')?.addEventListener('click', () => {
                if (currentPage < totalPages) {
                    currentPage++;
                    renderProducts();
                    window.scrollTo({ top: 400, behavior: 'smooth' });
                }
            });
        }

        // ============================================
        // EVENT LISTENERS
        // ============================================
        
        // Category Filter
        document.getElementById('categoryFilter').addEventListener('click', (e) => {
            if (e.target.tagName === 'A' || e.target.closest('a')) {
                e.preventDefault();
                const link = e.target.closest('a');
                const category = link.dataset.category;
                
                document.querySelectorAll('#categoryFilter a').forEach(a => a.classList.remove('active'));
                link.classList.add('active');
                
                currentFilters.category = category;
                
                // Update page title
                const categoryName = category === 'all' ? 'Shop All' : category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' ');
                document.getElementById('currentCategory').textContent = categoryName;
                document.getElementById('pageTitle').textContent = category === 'all' ? "Men's Collection" : categoryName;
                
                applyFilters();
            }
        });

        // Size Filter
        document.getElementById('sizeFilter').addEventListener('change', (e) => {
            if (e.target.type === 'checkbox') {
                if (e.target.checked) {
                    currentFilters.sizes.push(e.target.value);
                } else {
                    currentFilters.sizes = currentFilters.sizes.filter(s => s !== e.target.value);
                }
                applyFilters();
            }
        });

        // Color Filter
        document.getElementById('colorFilter').addEventListener('change', (e) => {
            if (e.target.type === 'checkbox') {
                if (e.target.checked) {
                    currentFilters.colors.push(e.target.value);
                } else {
                    currentFilters.colors = currentFilters.colors.filter(c => c !== e.target.value);
                }
                applyFilters();
            }
        });

        // Brand Filter
        document.getElementById('brandFilter').addEventListener('change', (e) => {
            if (e.target.type === 'checkbox') {
                if (e.target.checked) {
                    currentFilters.brands.push(e.target.value);
                } else {
                    currentFilters.brands = currentFilters.brands.filter(b => b !== e.target.value);
                }
                applyFilters();
            }
        });

        // Sort Select
        document.getElementById('sortSelect').addEventListener('change', (e) => {
            currentFilters.sort = e.target.value;
            applyFilters();
        });

        // Clear Filters
        document.getElementById('clearFilters').addEventListener('click', clearAllFilters);
        document.getElementById('resetFilters')?.addEventListener('click', clearAllFilters);

        function clearAllFilters() {
            currentFilters = {
                category: 'all',
                sizes: [],
                colors: [],
                priceMin: 0,
                priceMax: 1000,
                brands: [],
                sort: 'newest'
            };
            
            // Reset UI
            document.querySelectorAll('#categoryFilter a').forEach(a => a.classList.remove('active'));
            document.querySelector('#categoryFilter a[data-category="all"]').classList.add('active');
            document.querySelectorAll('#sizeFilter input, #colorFilter input, #brandFilter input').forEach(input => input.checked = false);
            priceSlider.noUiSlider.set([0, 1000]);
            document.getElementById('sortSelect').value = 'newest';
            document.getElementById('currentCategory').textContent = 'Shop All';
            document.getElementById('pageTitle').textContent = "Men's Collection";
            
            filteredProducts = [...allProducts];
            currentPage = 1;
            renderProducts();
        }

        // View Toggle
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const grid = document.getElementById('productsGrid');
                if (btn.dataset.view === 'list') {
                    grid.classList.add('list-view');
                } else {
                    grid.classList.remove('list-view');
                }
            });
        });

        // Filter Section Toggle
        document.querySelectorAll('.filter-title').forEach(title => {
            title.addEventListener('click', () => {
                title.closest('.filter-section').classList.toggle('collapsed');
            });
        });

        // Product Event Listeners
        function attachProductEventListeners() {
            // Wishlist
            document.querySelectorAll('.wishlist-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    btn.classList.toggle('wishlisted');
                    const icon = btn.querySelector('i');
                    icon.classList.toggle('far');
                    icon.classList.toggle('fas');
                });
            });
            
            // Quick View
            document.querySelectorAll('.quick-view-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const productId = parseInt(btn.dataset.id);
                    openQuickView(productId);
                });
            });
            
            // Quick Add to Cart
            document.querySelectorAll('.product-quick-add').forEach(btn => {
                btn.addEventListener('click', () => {
                    const originalText = btn.textContent;
                    btn.textContent = 'Added to Cart!';
                    btn.style.background = 'var(--accent-color)';
                    setTimeout(() => {
                        btn.textContent = originalText;
                        btn.style.background = '';
                    }, 2000);
                });
            });
        }

        // Quick View Modal
        function openQuickView(productId) {
            const product = allProducts.find(p => p.id === productId);
            if (!product) return;
            
            document.getElementById('quickViewImage').src = product.image;
            document.getElementById('quickViewBrand').textContent = product.brand;
            document.getElementById('quickViewTitle').textContent = product.name;
            document.getElementById('quickViewPrice').textContent = '$' + product.price.toFixed(2);
            document.getElementById('quickViewOldPrice').textContent = product.oldPrice ? '$' + product.oldPrice.toFixed(2) : '';
            document.getElementById('quickViewOldPrice').style.display = product.oldPrice ? 'inline' : 'none';
            
            document.getElementById('quickViewModal').classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        document.getElementById('quickViewClose').addEventListener('click', () => {
            document.getElementById('quickViewModal').classList.remove('active');
            document.body.style.overflow = '';
        });

        document.getElementById('quickViewModal').addEventListener('click', (e) => {
            if (e.target === document.getElementById('quickViewModal')) {
                document.getElementById('quickViewModal').classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Quantity Controls
        document.getElementById('qtyMinus').addEventListener('click', () => {
            const input = document.getElementById('qtyInput');
            if (input.value > 1) input.value = parseInt(input.value) - 1;
        });

        document.getElementById('qtyPlus').addEventListener('click', () => {
            const input = document.getElementById('qtyInput');
            input.value = parseInt(input.value) + 1;
        });

        // ============================================
        // MOBILE SIDEBAR
        // ============================================
        document.getElementById('mobileFilterToggle').addEventListener('click', () => {
            document.getElementById('shopSidebar').classList.add('active');
            document.getElementById('sidebarOverlay').classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        document.getElementById('sidebarClose').addEventListener('click', closeSidebar);
        document.getElementById('sidebarOverlay').addEventListener('click', closeSidebar);

        function closeSidebar() {
            document.getElementById('shopSidebar').classList.remove('active');
            document.getElementById('sidebarOverlay').classList.remove('active');
            document.body.style.overflow = '';
        }

        // ============================================
        // NAVBAR & SCROLL EFFECTS
        // ============================================
        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Mobile Menu
        const mobileToggle = document.getElementById('mobileToggle');
        const navMenu = document.getElementById('navMenu');
        const mobileOverlay = document.getElementById('mobileOverlay');

        mobileToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            mobileOverlay.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        mobileOverlay.addEventListener('click', function() {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
            mobileOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Mobile dropdown toggle
        document.querySelectorAll('.nav-item').forEach(item => {
            const link = item.querySelector('.nav-link');
            if (item.querySelector('.mega-menu') || item.querySelector('.dropdown-menu-simple')) {
                link.addEventListener('click', function(e) {
                    if (window.innerWidth < 992) {
                        e.preventDefault();
                        item.classList.toggle('active');
                    }
                });
            }
        });

        // Search Modal
        const searchIcon = document.getElementById('searchIcon');
        const searchModal = document.getElementById('searchModal');
        const searchClose = document.getElementById('searchClose');

        searchIcon.addEventListener('click', function() {
            searchModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        searchClose.addEventListener('click', function() {
            searchModal.classList.remove('active');
            document.body.style.overflow = '';
        });

        searchModal.addEventListener('click', function(e) {
            if (e.target === searchModal) {
                searchModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Back to Top
        const backToTop = document.getElementById('backToTop');

        window.addEventListener('scroll', function() {
            if (window.scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    