const menuBtn = document.querySelector("#menuBtn");
const nav = document.querySelector("#nav");

const cartCount = document.querySelector(".cart-count");
const addCartButtons = document.querySelectorAll(".add-cart");

let cartItems = 0;


/* ================= MOBILE MENU ================= */

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
});


/* ================= ADD TO CART ================= */

addCartButtons.forEach((button) => {

    button.addEventListener("click", () => {

        cartItems++;

        cartCount.textContent = cartItems;

        button.textContent = "Added ✓";

        setTimeout(() => {
            button.textContent = "Add to Cart";
        }, 1000);

    });

});


/* ================= WISHLIST ================= */

const wishlistButtons = document.querySelectorAll(".wishlist");

wishlistButtons.forEach((button) => {

    button.addEventListener("click", () => {

        button.textContent =
            button.textContent === "♡" ? "♥" : "♡";

    });

});

