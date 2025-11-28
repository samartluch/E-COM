// Product data management for ModernShop

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        price: 99.99,
        originalPrice: 129.99,
        image: "../images/headphones.jpg",
        rating: 4.5,
        description: "High-quality wireless headphones with noise cancellation."
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "electronics",
        price: 199.99,
        originalPrice: 249.99,
        image: "../images/smartwatch.jpg",
        rating: 4.7,
        description: "Advanced smartwatch with fitness tracking."
    },
    {
        id: 3,
        name: "Casual T-Shirt",
        category: "clothing",
        price: 19.99,
        originalPrice: 29.99,
        image: "../images/tshirt.jpg",
        rating: 4.2,
        description: "Comfortable cotton t-shirt for everyday wear."
    },
    {
        id: 4,
        name: "Garden Tools Set",
        category: "home",
        price: 49.99,
        originalPrice: 69.99,
        image: "../images/tools.jpg",
        rating: 4.3,
        description: "Complete set of essential garden tools."
    },
    {
        id: 5,
        name: "Running Shoes",
        category: "sports",
        price: 79.99,
        originalPrice: 99.99,
        image: "../images/shoes.jpg",
        rating: 4.6,
        description: "Lightweight running shoes with superior cushioning."
    },
    {
        id: 6,
        name: "Bluetooth Speaker",
        category: "electronics",
        price: 59.99,
        originalPrice: 79.99,
        image: "../images/speaker.jpg",
        rating: 4.4,
        description: "Portable Bluetooth speaker with powerful sound."
    }
];

let currentFilter = 'all';
let currentSort = 'default';
let searchTerm = '';

function renderProducts() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    let filteredProducts = products.filter(product => {
        const matchesFilter = currentFilter === 'all' || product.category === currentFilter;
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    // Sort products
    filteredProducts.sort((a, b) => {
        switch (currentSort) {
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'name-asc':
                return a.name.localeCompare(b.name);
            case 'name-desc':
                return b.name.localeCompare(a.name);
            default:
                return 0;
        }
    });

    grid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-category="${product.category}">
            <img src="${product.image}" alt="${product.name}" onerror="this.src='../images/placeholder.jpg'">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
                    <span>(${product.rating})</span>
                </div>
                <p class="product-description">${product.description}</p>
                <div class="product-price">
                    <span class="current-price">$${product.price}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice}</span>` : ''}
                </div>
                <button class="btn-primary add-to-cart" data-product-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    `).join('');

    // Update ARIA for accessibility
    const activeFilter = document.querySelector(`.filter-btn[data-filter="${currentFilter}"]`);
    if (activeFilter) {
        activeFilter.setAttribute('aria-pressed', 'true');
    }
}

// Initialize products on products page
if (document.getElementById('products-grid')) {
    renderProducts();

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', function() {
            currentFilter = this.getAttribute('data-filter');
            renderProducts();
        });
    });

    // Sort dropdown
    const sortSelect = document.querySelector('.sort-options select');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            currentSort = this.value;
            renderProducts();
        });
    }
}
