import { getTotalPrice } from "../services/cartServices.js";
export function renderAdminCartItem(cart) {
    const tr = document.createElement("tr");

    const total = (cart.price * cart.quantity).toLocaleString("vi-VN") + " đ";
    const price=cart.price.toLocaleString("vi-VN")+ " đ"

    tr.innerHTML = `
        <td>${cart.name}</td>
        <td>${price}</td>
        <td>
        <input type="number" value="${cart.quantity}" min="1" class="input-qty"
        data-id="${cart.id}">
        </td>
        <td>${total}</td>
        <td>
            <button class="btn-delete" data-id="${cart.id}">Xóa</button>
        </td>
    `;

    return tr;
}

export function renderAdminCartTable(cart) {
    const table = document.createElement("table");

    const thead = document.createElement("thead");
    thead.innerHTML = `
        <tr>
            <th>Tên</th>
            <th>Giá</th>
            <th>Số lượng</th>
            <th>Thành tiền</th>
            <th>thao tác</th>
        </tr>
    `;

    const tbody = document.createElement("tbody");

    if (Array.isArray(cart)) {
        cart.forEach((item) => {
            const row = renderAdminCartItem(item);
            if (row) tbody.appendChild(row);
        });
    }

   
    table.appendChild(thead);
    table.appendChild(tbody);
    return table;
}

export function renderCartTotal(cart) {
    const table = document.createElement("p");
    const totalQuantity=cart.reduce((sum,item)=>sum+item.quantity,0);
    const totalPrice=getTotalPrice(cart).toLocaleString("vi-VN") + " đ";
    table.innerHTML = `
        <strong>Tổng sản phẩm: ${totalQuantity}| Tổng tiền:${totalPrice}</strong>;
        
    `;
    return table;
}

export function renderCart(cart) {
    const container = document.createElement("div");

    container.innerHTML = "<h2>Giỏ hàng</h2>";

    const table = renderAdminCartTable(cart);
    container.appendChild(table);

    const total = renderCartTotal(cart);
    container.appendChild(total);

    return container;
}