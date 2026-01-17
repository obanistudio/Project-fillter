const products = [
        {
        "title" : "Essence Mascara Lash Princess",
        "category": "beauty",
        "price": 200
    },
    {
        "title" : "Eva",
        "category": "beauty",
        "price": 100
    },
    {
        "title" : "Nivea",
        "category": "beauty",
        "price": 400
    },
    {
        "title" : "24k",
        "category": "fragrances",
        "price": 250
    },
    {
        "title" : "Riggs",
        "category": "fragrances",
        "price": 300
    },
    {
        "title" : "Apples",
        "category": "groceries",
        "price": 20
    },
    {
        "title" : "Banana",
        "category": "groceries",
        "price": 40
    },
    {
        "title" : "Chairs",
        "category": "furniture",
        "price": 1200
    },
    {
        "title" : "tables",
        "category": "furniture",
        "price": 2000
    }
]

function displayProducts(items){
    const container = document.getElementById("products");
    container.innerHTML = "";

    items.forEach(product => {
        const div = document.createElement("div");
        div.className = "product";
        div.textContent =  `${product.title} - $${product.price}`;
        container.appendChild(div);
    })
}


document.getElementById("filterBtn").addEventListener("click", function(){
    const selectedCategory = document.getElementById("category").value;
    const maxPrice = document.getElementById("price").value;


    let filtertedProducts = products.filter(product => {
        let categoryMatch = 
         selectedCategory === "all" || product.category === selectedCategory;

        let priceMatch = 
        maxPrice === "" || product.price <= Number(maxPrice);

        return categoryMatch && priceMatch
    })

    displayProducts(filtertedProducts)
})

