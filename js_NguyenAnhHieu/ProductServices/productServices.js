export const filterByCategory = (products, category) => {
    return products.filter(product => product.category === category);
};

//
export const filterByPriceRange = (products, min, max) => {
    return products.filter(product =>
        product.price >= min && product.price <= max
    );
};

//
export const searchProducts = (products, keyword) => {
    const key = keyword.trim().toLowerCase();

    return products.filter(product =>
        product.name.toLowerCase().includes(key)
    );
};

//
export const sortByPrice = (products, order = "asc") => {
    const newProducts = [...products];

    return newProducts.sort((a, b) => {
        if (order === "desc") {
            return b.price - a.price; 
        }
        return a.price - b.price;
    });
};