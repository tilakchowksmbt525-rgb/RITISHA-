
const products = [
    {
        name: "Golden Pearl Necklace",
        price: 2499,
        category: "gold",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600"
    },
    {
        name: "Elegant Pearl Necklace",
        price: 1899,
        category: "pearl",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600"
    },
    {
        name: "Diamond Shine Necklace",
        price: 3999,
        category: "diamond",
        image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600"
    },
    {
        name: "Royal Gold Necklace",
        price: 4999,
        category: "gold",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600"
    }
];

let cart = [];

function displayProducts(items) {
    const productList = document.getElementById("product-list");

    productList.innerHTML = "";

    items.forEach((product, index) => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price}</p>
                <button class="add-btn" onclick="addToCart('${product.name}')">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function filterProducts(category) {
    if (category === "all") {
        displayProducts(products);
    } else {
        const filtered = products.filter(
            product => product.category === category
        );

        displayProducts(filtered);
    }
}

function addToCart(productName) {
    const product = products.find(p => p.name === productName);

    cart.push(product);

    document.getElementById("cart-count").innerText = cart.length;

    alert(productName + " added to your cart!");
}

function showCart() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let total = 0;
    let message = "YOUR SHOPPING CART\n\n";

    cart.forEach(product => {
        message += product.name + " - ₹" + product.price + "\n";
        total += product.price;
    });

    message += "\nTotal Amount: ₹" + total;

    alert(message);
}

displayProducts(products);
