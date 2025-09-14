document.addEventListener('DOMContentLoaded', () => {
    const products = [
        { id: 1, name: "Gaming Laptop", category: "electronics", price: 120000, rating: 4.8 },
        { id: 2, name: "Denim Jacket", category: "apparel", price: 2500, rating: 4.2 },
        { id: 3, name: "The Alchemist", category: "books", price: 350, rating: 4.9 },
        { id: 4, name: "Wireless Headphones", category: "electronics", price: 4000, rating: 4.5 },
        { id: 5, name: "Graphic T-Shirt", category: "apparel", price: 800, rating: 4.0 },
        { id: 6, name: "Sapiens", category: "books", price: 500, rating: 4.7 },
        { id: 7, name: "Smart Watch", category: "electronics", price: 15000, rating: 4.6 },
    ];

    const productListContainer = document.getElementById('product-list');
    const categoryFilter = document.getElementById('category-filter');
    const sortBy = document.getElementById('sort-by');

    const renderProducts = (productsToRender) => {
        productListContainer.innerHTML = '';
        productsToRender.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <h3>${product.name}</h3>
                <p>Category: ${product.category}</p>
                <p class="price">₹${product.price.toLocaleString('en-IN')}</p>
                <p>Rating: ${product.rating} ★</p>
            `;
            productListContainer.appendChild(productCard);
        });
    };

    const applyFiltersAndSort = () => {
        let filteredProducts = [...products];
        const selectedCategory = categoryFilter.value;
        if (selectedCategory !== 'all') {
            filteredProducts = filteredProducts.filter(p => p.category === selectedCategory);
        }
        const sortValue = sortBy.value;
        switch (sortValue) {
            case 'price-asc': filteredProducts.sort((a, b) => a.price - b.price); break;
            case 'price-desc': filteredProducts.sort((a, b) => b.price - a.price); break;
            case 'rating-desc': filteredProducts.sort((a, b) => b.rating - a.rating); break;
        }
        renderProducts(filteredProducts);
    };

    categoryFilter.addEventListener('change', applyFiltersAndSort);
    sortBy.addEventListener('change', applyFiltersAndSort);

    // Initial render
    renderProducts(products);
});