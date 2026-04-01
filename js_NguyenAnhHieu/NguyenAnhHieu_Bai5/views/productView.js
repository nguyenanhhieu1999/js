export function renderProductCard(product){
    const cart=document.createElement("div");
    cart.className="product-cart";

    const price=product.price.toLocaleString("vi-vN")+ " đ"
    cart.innerHTML=`
    <img src="${product.image}" alt="${product.name}" class="product-image" />

    <h3 class="product-name">${product.name}</h3>
        
    <p class="product-desc">${product.shortDescription}</p>

    <p class="product-price">${price}</p>

    <button class="btn-add-cart">Add to Cart</button>
    `
    ;
    return cart;
}

//
export function renderProductGrid(products){
    const container=document.createElement("div");
    container.className="product-grid";
    products.forEach(product => {
        const card = renderProductCard(product);
        container.appendChild(card);
    });
    return container;
}

//
export function renderProductDetail(product){
    const cartDetail = document.createElement("div");
    cartDetail.className = "product-detail";

    const price = product.price.toLocaleString("vi-VN") + " đ";

    cartDetail.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image" />

        <h3 class="product-name">${product.name}</h3>
            
        <p class="product-desc">${product.shortDescription}</p>

        <p class="product-specs">${product.specs}</p>

        <p class="product-price">${price}</p>

        <button 
            class="btn-add-cart"
            data-id="${product.id}"
            data-name="${product.name}"
            data-price="${product.price}"
            data-image="${product.image}"
        >
            Add to Cart
        </button>
    `;
    
    return cartDetail;
}

//
export function renderAdminProductItem(product, index) {
    const tr = document.createElement("tr");

    const price = product.price.toLocaleString("vi-VN") + " đ";

    tr.innerHTML = `
        <td>${index}</td>
        <td>${product.name}</td>
        <td>${price}</td>
        <td>${product.category}</td>
        <td>${product.stock}</td>
        <td>
            <button class="btn-view" data-id="${product.id}">Xem</button>
            <button class="btn-edit" data-id="${product.id}">Cập nhật</button>
            <button class="btn-delete" data-id="${product.id}">Xóa</button>
        </td>
    `;

    return tr;
}

export function renderAdminTable(products) {
    const table = document.createElement("table");

    const thead = document.createElement("thead");
    thead.innerHTML = `
        <tr>
            <th>STT</th>
            <th>Tên</th>
            <th>Giá</th>
            <th>Danh mục</th>
            <th>Tồn kho</th>
            <th>Hành động</th>
        </tr>
    `;

    const tbody = document.createElement("tbody");

    products.forEach((product, index) => {
        const row = renderAdminProductItem(product, index + 1);
        tbody.appendChild(row);
    });

    table.appendChild(thead);
    table.appendChild(tbody);

    return table;
}

//
export function renderProductFilter() {
    const container = document.createElement("div");
    container.className = "product-filter";

    container.innerHTML = `
        <input 
            type="text" 
            placeholder="Tìm sản phẩm..." 
            class="filter-search" id="product-search"
        />

         <select class="filter-category" id="product-filter">
            <option value="">Tất cả danh mục</option>
            <option value="Mobile">Mobile</option>
            <option value="Laptop">Laptop</option>
            <option value="Tablet">Tablet</option>
            <option value="Audio">Audio</option>
            <option value="Accessory">Accessory</option>
        </select>

        <select class="filter-sort" id="product-sort">
            <option value="">Sắp xếp theo giá</option>
            <option value="asc">Giá tăng dần</option>
            <option value="desc">Giá giảm dần</option>
        </select>
    `;

    return container;
}