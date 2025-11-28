// Main JavaScript for ModernShop

document.addEventListener("DOMContentLoaded", () => {
    // Mobile Hamburger Menu
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("show");
        });
    }

    // Active Link Highlight
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const currentDir = window.location.pathname.split("/").slice(-2, -1)[0]; // Get the directory for subpages
    const links = document.querySelectorAll(".nav-link");

    links.forEach(link => {
        const href = link.getAttribute("href");
        // Handle subpages like pages/products.html
        if (href === currentPage || (currentPage === "" && href === "index.html") ||
            (currentDir === "pages" && href === currentPage)) {
            link.classList.add("active");
        }
    });

    // Page Fade Transition
    document.body.classList.add("fade-in");

    // Filter buttons functionality - moved to products.js for products page
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Don't process if it's a select dropdown
            if (this.tagName === 'SELECT') return;

            filterButtons.forEach(btn => {
                if (btn.tagName !== 'SELECT') {
                    btn.classList.remove('active');
                    btn.setAttribute('aria-pressed', 'false');
                }
            });
            this.classList.add('active');
            this.setAttribute('aria-pressed', 'true');
        });
    });

    // Cart functionality with modularization
    const CartManager = {
        cart: [],

        init() {
            try {
                this.cart = JSON.parse(localStorage.getItem("cart")) || [];
            } catch (error) {
                console.error("Error loading cart from localStorage:", error);
                this.cart = [];
            }
            this.updateDisplay();
        },

        addItem(productId, productName, productPrice) {
            // Check for duplicates
            const existingItem = this.cart.find(item =>
                item.name === productName && item.price === productPrice
            );

            if (existingItem) {
                existingItem.quantity = (existingItem.quantity || 1) + 1;
            } else {
                this.cart.push({
                    id: productId,
                    name: productName,
                    price: productPrice,
                    quantity: 1,
                    timestamp: Date.now()
                });
            }

            this.saveCart();
            this.updateDisplay();
            return true;
        },

        saveCart() {
            try {
                localStorage.setItem("cart", JSON.stringify(this.cart));
            } catch (error) {
                console.error("Error saving cart to localStorage:", error);
            }
        },

        updateDisplay() {
            const cartCount = document.querySelector('.cart-count');
            if (cartCount) {
                const totalItems = this.cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
                cartCount.textContent = totalItems;
                cartCount.setAttribute('aria-label', `${totalItems} items in cart`);
            }
        }
    };

    // Initialize cart
    CartManager.init();

    // Add to cart functionality
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart')) {
            const button = e.target;
            const productCard = button.closest('.product-card');
            const productId = button.getAttribute('data-product-id');
            const productName = productCard.querySelector('.product-name').textContent;
            const productPrice = productCard.querySelector('.current-price').textContent;

            CartManager.addItem(productId, productName, productPrice);

            // Animation effect with focus management
            const originalText = button.textContent;
            button.textContent = 'Added!';
            button.style.background = '#10b981';
            button.setAttribute('aria-live', 'polite');

            setTimeout(() => {
                button.textContent = originalText;
                button.style.background = '';
                button.removeAttribute('aria-live');
            }, 2000);
        }
    });

    // Newsletter form submission with validation
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const input = this.querySelector('.newsletter-input');
            const email = input.value.trim();

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email) {
                alert('Please enter an email address.');
                input.focus();
                return;
            }
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                input.focus();
                return;
            }

            alert('Thank you for subscribing to our newsletter!');
            input.value = '';
        });
    }

    // Sort Dropdown - moved to products.js for products page
    const sortSelect = document.querySelector(".sort-options select");
    if (sortSelect) {
        sortSelect.addEventListener("change", () => {
            console.log("Sort option selected:", sortSelect.value);
        });
    }

    // Search functionality (for products page)
    const searchInput = document.getElementById("search");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const term = e.target.value.toLowerCase();
            document.querySelectorAll(".product-card").forEach(card => {
                const name = card.querySelector(".product-name").textContent.toLowerCase();
                card.style.display = name.includes(term) ? "block" : "none";
            });
        });
    }

    // Dark mode toggle (for pages that have it)
    const darkToggle = document.getElementById("dark-toggle");
    if (darkToggle) {
        darkToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark");
            localStorage.setItem("darkMode", document.body.classList.contains("dark"));
        });
    }

    // Load dark mode preference with error handling
    try {
        if (localStorage.getItem("darkMode") === "true") {
            document.body.classList.add("dark");
        }
    } catch (error) {
        console.error("Error loading dark mode preference:", error);
    }
});
