import { addCart,updateQuantity,removeItem,getTotalPrice } from "./cartServices.js";
import { formatCurrency } from "./formatCurrency.js";

const myCart = [
    { id: 1, name: "iPhone 15", price: 1000, quantity: 1 },
    { id: 2, name: "iPad Pro", price: 800, quantity: 1 },
    { id: 3, name: "AirPods", price: 200, quantity: 3 }
];

const newCart1 = addCart(myCart, {
    id: 1,
    name: "iPhone 15",
    price: 1000
});

console.log("Cart sau khi thêm iPhone:");
console.log(newCart1);

const newCart2 = addCart(myCart, {
    id: 4,
    name: "MacBook",
    price: 2000
});

console.log("Cart sau khi thêm MacBook:");
console.log(newCart2);

console.log(formatCurrency(1000000));

//
const updatedCart = updateQuantity(myCart, 3, 5);

console.log("Cart sau khi cập nhật AirPods = 5:");
console.log(updatedCart);

const updatedCart2 = updateQuantity(myCart, 2, 0);

console.log("Cart sau khi cập nhật iPad :");
console.log(updatedCart2);

//
const newCart = removeItem(myCart, 3);
console.log("Cart sau khi xóa AirPods:");
console.log(newCart);

//
console.log("Giỏ hàng ban đầy");
console.table(myCart);

const cartAfterAdd = addCart(myCart, {
    id: 4,
    name: "MacBook",
    price: 2000
});
console.log("Sau khi thêm Macbook");
console.table(cartAfterAdd);

//
const cartAfterUpdate = updateQuantity(cartAfterAdd, 3, 5);
console.log("Sau khi thêm AriPods");
console.table(cartAfterUpdate);

//
const cartAfterRemove = removeItem(cartAfterUpdate, 2);
console.log("Sau khi xóa iPad");
console.table(cartAfterRemove);

//
const total = getTotalPrice(cartAfterRemove);

console.log("Tổng tiền");
console.log(formatCurrency(total));

//
console.log(formatCurrency(1000000));   
console.log(formatCurrency(50000));     
console.log(formatCurrency("abc"));    