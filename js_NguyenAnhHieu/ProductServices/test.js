import { filterByCategory,filterByPriceRange,searchProducts,sortByPrice } from "./productServices.js";
const products = [
    { id: 101, name: "iPhone 15", price: 25000, category: "Mobile", stock: 10, image: "hinh.jpg" },
    { id: 102, name: "MacBook M3", price: 45000, category: "Laptop", stock: 0, image: "hinh.jpg" },
    { id: 103, name: "iPad Pro", price: 20000000, category: "Tablet", stock: 5, image: "hinh.jpg" },
    { id: 104, name: "Samsung S23", price: 30000000, category: "Mobile", stock: 8, image: "hinh.jpg" },
    { id: 105, name: "Chuột Logitech", price: 500, category: "Accessory", stock: 15, image: "hinh.jpg" }
];

//
const mobileProducts = filterByCategory(products, "Mobile");
console.log("Mobile");
console.table(mobileProducts);

//
const result = filterByPriceRange(products, 20000000, 30000000);
console.log("Sản phẩm trong khoảng");
console.table(result);

//
const result1 = searchProducts(products, "   iphone   ");
console.log("Kết quả tìm kết Sp theo kw");
console.table(result1);

//
const ascList = sortByPrice(products, "asc");
console.log("Tăng dần");
console.table(ascList);

//
const descList = sortByPrice(products, "desc");
console.log("Giảm dần");
console.table(descList);