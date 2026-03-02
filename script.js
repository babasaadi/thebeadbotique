// Dummy data for the bags
// To change products, just edit this array!
const products = [
    {
        id: 1,
        name: "Lumina Pearl Handbag",
        price: "$129.00",
        image: "images/pearl_bag_white_1772474582551.png", // We will rename the images in a bit to be simpler
        description: "A luxurious white pearl handbag, perfectly woven for elegant evenings and bridal wear."
    },
    {
        id: 2,
        name: "Midnight Sparkle Clutch",
        price: "$89.00",
        image: "images/bead_clutch_dark_1772474627342.png",
        description: "An iridescent dark glass bead clutch that catches the light beautifully. Dramatic and chic."
    },
    {
        id: 3,
        name: "Pastel Dream Tote",
        price: "$145.00",
        image: "images/pastel_bead_tote_1772474645361.png",
        description: "A trendy, everyday tote crafted from vibrant pastel beads. Spacious and eye-catching."
    },
    {
        id: 4,
        name: "Crystal Cascade Mini",
        price: "$110.00",
        image: "images/pearl_bag_white_1772474582551.png", // Reusing image as placeholder
        description: "A delicate mini bag featuring cascading crystal beads for a sophisticated touch."
    },
    {
        id: 5,
        name: "Onyx Evening Box",
        price: "$95.00",
        image: "images/bead_clutch_dark_1772474627342.png", // Reusing image as placeholder
        description: "A structured box clutch made entirely of deep black onyx-style beads."
    },
    {
        id: 6,
        name: "Sunset Gradient Pouch",
        price: "$75.00",
        image: "images/pastel_bead_tote_1772474645361.png", // Reusing image as placeholder
        description: "A soft pouch bag featuring a beautiful gradient of warm summer-toned beads."
    }
];

// Function to render products
function renderProducts() {
    const grid = document.getElementById('productGrid');
    
    // Clear existing content just in case
    grid.innerHTML = '';

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        
        card.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-meta">
                    <span class="product-price">${product.price}</span>
                    <button class="add-to-cart-icon" aria-label="Add to cart">
                        <!-- Simple plus icon using SVG -->
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7 1V13M1 7H13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </button>
                </div>
            </div>
        `;
        
        grid.appendChild(card);
    });
}

// Navbar scroll effect
function setupNavbar() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.85)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupNavbar();
});
