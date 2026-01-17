const products = [
    { "title": "High-End Drones", "category": "electronics", "price": 300 },
    { "title": "The Ordinary Niacinamide 10% + Zinc 1%", "category": "beauty", "price": 15 },
    { "title": "K18 Leave-In Molecular Repair Hair Mask", "category": "beauty", "price": 39 },
    { "title": "Peach & Lily Glass Skin Discovery Kit", "category": "beauty", "price": 50 },
    { "title": "Essence Mascara Lash Princess", "category": "beauty", "price": 200 },
    { "title": "Eva", "category": "beauty", "price": 100 },
    { "title": "Nivea", "category": "beauty", "price": 400 },
    { "title": "24k", "category": "fragrances", "price": 250 },
    { "title": "Riggs", "category": "fragrances", "price": 300 },
    { "title": "Apples", "category": "groceries", "price": 20 },
    { "title": "Banana", "category": "groceries", "price": 40 },
    { "title": "Chairs", "category": "furniture", "price": 1200 },
    { "title": "tables", "category": "furniture", "price": 2000 }
];

function displayProducts(items) {
    const container = document.getElementById("products");
    
    if (items.length === 0) {
        container.innerHTML = `<p class="no-results">No products match your criteria.</p>`;
        return;
    }

    container.innerHTML = items.map(product => `
        <div class="product-card">
            <h3>${product.title}</h3>
            <span class="category-tag">${product.category}</span>
            <p class="price">$${product.price}</p>
        </div>
    `).join('');
}

// Main filter function that runs automatically
function applyFilters() {
    const selectedCategory = document.getElementById("category").value;
    const maxPrice = document.getElementById("price").value;
    const searchQuery = document.getElementById("search").value.toLowerCase().trim();

    const filtered = products.filter(product => {
        const categoryMatch = selectedCategory === "all" || product.category === selectedCategory;
        const priceMatch = maxPrice === "" || product.price <= Number(maxPrice);
        
        // Search logic: starts with first letter OR contains search text
        const searchMatch = searchQuery === "" || 
                           product.title.toLowerCase().startsWith(searchQuery) ||
                           product.title.toLowerCase().includes(searchQuery);
        
        return categoryMatch && priceMatch && searchMatch;
    });

    displayProducts(filtered);
}

// Initialize everything when page loads
document.addEventListener("DOMContentLoaded", function() {
    // Show all products initially
    displayProducts(products);
    
    // Button still works (optional now)
    document.getElementById("filterBtn").addEventListener("click", applyFilters);
    
    // Debouncing for better performance
    let debounceTimer;
    const searchInput = document.getElementById("search");
    const priceInput = document.getElementById("price");
    
    function debounceFilter() {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(applyFilters, 100); // Faster response
    }
    
    // Search as you type with debouncing
    searchInput.addEventListener("input", debounceFilter);
    
    // Price filter with debouncing
    priceInput.addEventListener("input", debounceFilter);
    
    // Category filter triggers immediately
    document.getElementById("category").addEventListener("change", applyFilters);
});

// Add clear search button functionality (optional enhancement)
function clearSearch() {
    document.getElementById("search").value = "";
    applyFilters();
}
