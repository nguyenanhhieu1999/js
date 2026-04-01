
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

export const updateQuantity = (cart, productId, newQty) => {
    const quantity = newQty < 1 ? 1 : newQty;

    return cart.map(item =>
        item.id === productId
            ? { ...item, quantity: quantity }
            : item
    );
};

export const removeItem=(cart,productId)=>{
    return cart.filter(item=>item.id != productId);
};

export const getTotalPrice = (cart) => {
    if (!Array.isArray(cart)) return 0;

    return cart.reduce((sum, item) => {
        const price = item.price || 0;
        const quantity = item.quantity || 0;
        return sum + price * quantity;
    }, 0);
};