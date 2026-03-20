const products = [
    {name:"Exploding Kittens", price:280},
    {name:"Scrabble", price:290},
    {name:"UNO No Mercy", price:270},
    {name:"WRNS Couples", price:360},
    {name:"Tipsy Land", price:240},
    {name:"Jenga", price:420},
    {name:"Cluedo", price:160},
    {name:"Self Discovery K200", price:200},
    {name:"Half a Minute", price:530}
];

// ADD TO CART
function addToCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(index);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(products[index].name + " added to cart 🛒");
}

// LOAD CART
function loadCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let container = document.getElementById("cart-items");
    let totalEl = document.getElementById("cart-total");

    container.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is empty 😢</p>";
        totalEl.innerText = "0";
        return;
    }

    cart.forEach((index) => {
        let item = products[index];
        total += item.price;

        container.innerHTML += `
            <div>
                <h3>${item.name}</h3>
                <p>Price: K${item.price}</p>
            </div>
        `;
    });

    totalEl.innerText = total;
}

// KEEP BUY BUTTON WORKING
function buyGame(index) {
    alert(products[index].name + " purchased!");
}