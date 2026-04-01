import { products } from "../data/products.js";
// import { formatCurrency } from "..utils/formatCurrency.js";
import { cart } from "../data/cart.js";

import * as productService from "../services/productServices.js";
import * as cartService from "../services/cartServices.js";

import { renderProductDetail,renderAdminTable,renderProductFilter } from "../views/productView.js";

import {renderAdminCartTable,renderCartTotal} from "../views/cartView.js";
import { renderProductCard,renderProductGrid} from "../views/productView.js";
import { initProductController } from "./productController.js";
import { initCartController } from "./cartController.js";

const app = document.getElementById("app");

function renderApp() {
    app.innerHTML = "";
    const productCard = renderProductCard(products[0]);
    app.appendChild(productCard);
    
    const productGrid = renderProductGrid(products);
    app.appendChild(productGrid);

    const productDetail = renderProductDetail(products[0]);
    app.appendChild(productDetail);
    
    

    const filterView = renderProductFilter(products);
    app.appendChild(filterView);
    
    // const adminTable = renderAdminTable(products);
    // app.appendChild(adminTable);
    // const pagingView = renderPagination(10, 5);

    // app.appendChild(pagingView);
   
    
    const wapperTable= document.createElement("div");
    app.appendChild(wapperTable);
    initProductController(wapperTable);

    // const cartView = renderAdminCartTable(cart);
    // app.appendChild(cartView);

    // const cartTotal = renderCartTotal(cart);
    // app.appendChild(cartTotal);

    const cartContainer = document.createElement("div");
    app.appendChild(cartContainer);
    initCartController(cartContainer);

    

}
renderApp();
