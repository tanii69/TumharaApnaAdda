// ========================
// CART SYSTEM
// ========================

// Store cart items
let cart = [];

// Function to add item to cart
function addToCart(item) {
  const existing = cart.find(i => i.id === item.id);

  if (existing) {
    existing.quantity += 1; // increase quantity
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  updateCartCount();
}

// Function to remove item from cart
function removeFromCart(itemId) {
  cart = cart.filter(item => item.id !== itemId);
  updateCartCount();
}

// ✅ Update the cart count badge
function updateCartCount() {
  const cartCountEl = document.querySelector("#cart-count");
  if (cartCountEl) {
    cartCountEl.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
  }
}

// ========================
// EXAMPLE: Attach to buttons
// ========================

// Example products (you can replace with your own)
const products = [
  { id: 1, name: "Chocolate Cake", price: 500 },
  { id: 2, name: "Vanilla Cake", price: 450 },
  { id: 3, name: "Red Velvet", price: 600 }
];

// Add event listeners for "Add to Cart" buttons
document.addEventListener("DOMContentLoaded", () => {
  // Example: buttons with class="add-to-cart"
  const buttons = document.querySelectorAll(".add-to-cart");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const productId = parseInt(btn.getAttribute("data-id"));
      const product = products.find(p => p.id === productId);
      if (product) addToCart(product);
    });
  });

  // Initialize badge count to 0
  updateCartCount();
});
