document.addEventListener('DOMContentLoaded',()=>
{
    const products = [
        { id:1, name : "Product 1", prices: 29.99},
        {id:2,name:"Product 2",prices: 29.99},
        {id:3,name:"Product 3",prices:29.99},
    ]
    const cart = []
    const productList = document.getElementById("product-list")
    const cartItems = document.getElementById("cart-items")
    const emptyCartMessage = document.getElementById("empty-cart")
    const cartTotalMessage = document.getElementById("cart-total")
    const totalPriceDisplay= document.getElementById("total-price")
    const checkOutBtn = document.getElementById("checkout-btn")

    products.forEach(product =>{
        const productDiv = document.createElement('div')
        productDiv.classList.add('product')
        productDiv.innerHTML = `<span>${product.name} -$${product.prices.toFixed(2)}  </span>
        <button data-id="${product.id}">Add to Cart</button>`
        productList.appendChild(productDiv)


    })
    // console.log(cart);        
    // addToCart(product
productList.addEventListener('click',(e)=>{
    // console.log(cart);
    // console.log(cartItems);
    // console.log(productList);
    // console.log(products);
    
    if(e.target.tagName === 'BUTTON'){
        
        const productId =  parseInt(e.target.getAttribute('data-id'))
        // console.log(productId);
        const product = products.find(p=>p.id === productId)
        // console.log(product);
        addToCart(product)

        
    }
})
function addToCart(product){
    cart.push(product)
    console.log(cart);        
    renderCart()
}
function renderCart(){
    cartItems.innerHTML = ''
    let totalPrice = 0
console.log("Hii");

    if(cart.length>0){
        emptyCartMessage.classList.add("hidden")
        cartTotalMessage.classList.remove("hidden")
        cart.forEach((item,index)=>{
            totalPrice += item.prices
            console.log(totalPrice);
            
            const cartItem = document.createElement('div')
            cartItem.innerHTML = `${item.name} - $${item.prices.toFixed(2)} <button>Remove</button>`
            cartItems.appendChild(cartItem)
            totalPriceDisplay.textContent = `${totalPrice.toFixed(2)}`
        })
}

else{
        cartTotalMessage.classList.add("hidden")
    }
    
}

checkOutBtn.addEventListener('click',()=>{
    cart.length = 0
    alert("Checked up successfully")
    renderCart()
})
    
})