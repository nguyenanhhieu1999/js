
import * as cartServices from "../services/cartServices.js";
import { renderCart } from "../views/cartView.js";

let cart = [];
let wrapperCart;

export function initCartController(container) {
    wrapperCart = container;
    renderCartUI(cart);
    initEvents();
}

function renderCartUI(data) {
    wrapperCart.innerHTML = "";
    wrapperCart.appendChild(renderCart(data));
    renderTotal(data);
}

function renderTotal(cart) {
    const totalElement = document.getElementById("cart-total");
    if (totalElement) {
        const total = cartServices.getTotalPrice(cart);
        totalElement.innerText = total.toLocaleString() + " đ";
    }
}

function initEvents() {

    document.addEventListener("click", (e) => {

        if (e.target.classList.contains("btn-add-cart")) {

            const id = e.target.dataset.id;
            const name = e.target.dataset.name;
            const price = Number(e.target.dataset.price);
            const image = e.target.dataset.image;
    
            const product = { id, name, price, image };
    
            cart = cartServices.addCart(cart, product);

            console.log("Đã thêm vào giỏ hàng");
            renderCartUI(cart);
        }

        if (e.target.classList.contains("btn-delete")) {
            const id = e.target.dataset.id;

            cart = cartServices.removeItem(cart, id);

            console.log("Xóa giỏ hàng thành công");
            renderCartUI(cart);
        }
    });

    document.addEventListener("change", (e) => {
        if (e.target.classList.contains("input-qty")) {
            const id = e.target.dataset.id;
            let qty = parseInt(e.target.value);

            if (isNaN(qty) || qty < 1) qty = 1;

            cart = cartServices.updateQuantity(cart, id, qty);

            console.log("Cập nhật thành công");
            renderCartUI(cart);
        }
    });
}