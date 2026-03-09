// elements references
const SheetContainer = document.getElementById("SheetContainer");
const CartContainer = document.getElementById("CartContainer");
const FeedbackElement = document.getElementById("Feedback");
const clearCartBtn = document.getElementById("clearCart");
const sortByPriceBtn = document.getElementById("sortByPrice");

// default products
const OnlineShopping =[
    {
        id: 1,
        name: "Laptop",
        price: 50000,
    },
    {
        id: 2,
        name: "Phone",
        price: 20000,
    },
    {
        id: 3,
        name: "Tablet",
        price: 5000,
    },
    {
        id: 4,
        name: "SmartWatch",
        price: 1000,
    },
    {
        id: 5,
        name: "HeadPhones",
        price: 500,
    },
];

// empty cart
const cart = [];

// rendering products
OnlineShopping.forEach(function(product){
    const {id,name,price} = product;
    const divElement = document.createElement('div');
    divElement.className = "Sheet-container";
    divElement.innerHTML= `
    <p>${name} - Rs.${price}</p>
    <button onclick="addToCart(${id})">Add to Cart</button>`;
    SheetContainer.appendChild(divElement);
});

// add to cart
function addToCart(id){
    // console.log("add to cart clicked",id);
    const isproductAvailable = cart.some((product) => product.id === id);
    if(isproductAvailable){
        const productToAdd = OnlineShopping.find(function (product){
        return product.id === id;

    });
        updateUserFeedback(`${productToAdd.name} already added to the cart`,"error");
        return;
    } 

    const productToAdd = OnlineShopping.find(function (product){
        return product.id === id;

    });
    // console.log(productToAdd);
    cart.push(productToAdd);
    console.log(cart)
    renderCartDetails();
    
    updateUserFeedback(`${name} item added to the cart`,"success");
}

function renderCartDetails(){
    CartContainer.innerHTML = "";
    cart.forEach(function(product){
        const {id , name, price} = product;
        const cartItemrow =`
        <div class="Sheet-container">
            <p>${name} - Rs.${price}</p>
            <button onclick="removeFromCart(${id})">Remove</button>
        </div>`;

        CartContainer.insertAdjacentHTML("beforeend",cartItemrow)
    });

    const totalprice =cart.reduce(function(acc, curProduct){
        return acc + curProduct.price; 
    },0);

    document.getElementById('totalprice').textContent = `Rs.${totalprice}`;
}

function removeFromCart(id){
    console.log(id);
    const product = cart.find((product) => product.id === id);

    const productIndex = cart.findIndex((product)=>product.id === id);
    cart.splice(productIndex, 1);

    updateUserFeedback(`${product.name} is removed from the cart`,'error');
    renderCartDetails();
}

// used to reset the timer
let timer;

function updateUserFeedback(msg , color){
    clearTimeout(timer);
    FeedbackElement.style.display = "block";

    if(color === "success"){
        FeedbackElement.style.backgroundColor = 'green';
        FeedbackElement.style.color = 'white';
    }
    if(color === 'error'){
        FeedbackElement.style.backgroundColor = 'red';
    }
    FeedbackElement.textContent = msg;

    timer = setTimeout(function(){
        FeedbackElement.style.display = "none";
    }, 3000);
}

clearCartBtn.addEventListener("click",()=>{
    cart.length = 0;
    renderCartDetails();
    updateUserFeedback(' cart is clear ','success');
});

sortByPriceBtn.addEventListener('click', () => {
    cart.sort(function(item1, item2){
        return item1.price - item2.price;
    })
    renderCartDetails();
});
