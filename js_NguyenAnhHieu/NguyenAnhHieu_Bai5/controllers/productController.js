import { products } from "../data/products.js";
import * as productServices from "../services/productServices.js";
import {renderAdminTable} from "../views/productView.js";

let currentProducts=[...products];
let wapperTable;

export function initProductController(container){
    wapperTable=container;
    renderTable(products);
    initEvents();
}

function renderTable(data){
    wapperTable.innerHTML ="";
    wapperTable.appendChild(renderAdminTable(data));
}



function initEvents(){
    const searchInput=document.getElementById("product-search");
    const filter=document.getElementById("product-filter");
    const sort=document.getElementById("product-sort");
    //
    searchInput.addEventListener("input",(e)=>{
        const keyword=e.target.value;
        currentProducts=productServices.searchProducts(products,keyword);
        renderTable(currentProducts);
    })

    filter.addEventListener("change",(e)=>{
        const category=e.target.value;
        if(category===""){
            currentProducts=[...products];
        }else{
            currentProducts=productServices.filterByCategory(products,category);
        }
        // currentProducts=category==="all"?[...products]
        // :productServices.filterByCategory(products,category);

        
        renderTable(currentProducts);
    })

    sort.addEventListener("change",(e)=>{
        const order=e.target.value;
        currentProducts=productServices.sortByPrice(products,order);
        renderTable(currentProducts);
    })


}