const products = [
    { 
        id: 1, 
        name: "Silk Pillowcase", 
        price: 600, 
        img: "SILK.JPEG" // Extension is now uppercase
    },
    { 
        id: 2, 
        name: "Cotton Duvet", 
        price: 6500, 
        img: "COTTON.JPEG" // Extension is now uppercase
    },
    { 
        id: 3, 
        name: "Wool Blanket", 
        price: 3500, 
        img: "WOOL.JPEG" // Extension is now uppercase
    }
];

let cart = [];

// Load products onto the page
const grid = document.getElementById('grid');
grid.innerHTML = products.map(p => `
    <div class="item">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>Ksh ${p.price.toLocaleString()}</p>
        <button class="btn" onclick="add(${p.id})">Add to Cart</button>
    </div>
`).join('');

// Function to add item to cart
function add(id) {
    const item = products.find(p => p.id === Number(id));
    if (item) {
    cart.push(item);
    updateUI();
   }
}

// Function to update the cart display
function updateUI() {
    const list = document.getElementById('list');
    list.innerHTML = cart.map(i => '<li>${i.name} - Ksh ${i.price.toLocaleString()}</li>').join('');
    const totalvalue = cart.reduce((s,i) => s + i.price, 0);
    document.getElementById('total').innerText = totalvalue.toLocaleString(); 

}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Thank you for your order!");
        cart = [];
        updateUI();
    }
}