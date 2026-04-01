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
const normalize = (str) =>
    str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export const searchProducts = (products, keyword) => {
    const key = normalize(keyword.trim());

    return products.filter(product =>
        normalize(product.name).includes(key)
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