//Thêm sp
export const addCart=(cart,product)=>{
    const isExist=cart.find(item=>item.id===product.id);

    if(isExist){
        return cart.map(item=>
            item.id===product.id 
            ? { ...item,quantity: item.quantity+1} : item
        );
    }else{
        const newProduct={
            ...product,
            quantity:1
        };
        return [...cart,newProduct];
    }
}

//Cập nhật sp
export const updateQuantity = (cart, productId, newQty) => {
    const quantity = newQty < 1 ? 1 : newQty;

    return cart.map(item =>
        item.id === productId
            ? { ...item, quantity: quantity }
            : item
    );
};

//Xóa
export const removeItem=(cart,productId)=>{
    return cart.filter(item=>item.id != productId);
};

//Tổng tiền
export const getTotalPrice = (cart) => {
    return cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);
};