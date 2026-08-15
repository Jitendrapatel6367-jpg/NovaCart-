// =========================================================
// NOVACART CART.JS
// =========================================================


// =========================================================
// GET CART
// =========================================================

function getCart() {

    try {

        const data =
            JSON.parse(
                localStorage.getItem("cart")
            );


        if (
            Array.isArray(data)
        ) {

            return data;

        }


        return [];

    }
    catch (error) {

        console.error(
            "Cart Error:",
            error
        );

        return [];

    }

}


// =========================================================
// CART DATA
// =========================================================

let cart =
    getCart();


// =========================================================
// ELEMENTS
// =========================================================

const cartContainer =
    document.getElementById(
        "cartContainer"
    );


const totalPrice =
    document.getElementById(
        "totalPrice"
    );


const productPrice =
    document.getElementById(
        "productPrice"
    );


const discountElement =
    document.getElementById(
        "discount"
    );


const cartCount =
    document.getElementById(
        "cartCount"
    );


// =========================================================
// SAVE CART
// =========================================================

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}


// =========================================================
// SAFE PRICE
// =========================================================

function getSafePrice(price) {

    const number =
        Number(price);


    return Number.isFinite(number)
        ? number
        : 0;

}


// =========================================================
// SAFE QUANTITY
// =========================================================

function getSafeQuantity(item) {

    const quantity =
        Number(
            item.quantity
        );


    if (
        Number.isFinite(quantity) &&
        quantity > 0
    ) {

        return quantity;

    }


    return 1;

}


// =========================================================
// UPDATE CART COUNT
// =========================================================

function updateCounter() {

    if (!cartCount) {
        return;
    }


    let count = 0;


    cart.forEach(function(item) {

        count +=
            getSafeQuantity(item);

    });


    cartCount.innerText =
        count;

}


// =========================================================
// UPDATE TOTAL
// =========================================================

function updateTotal() {

    let subtotal = 0;


    cart.forEach(function(item) {

        const price =
            getSafePrice(
                item.price
            );


        const quantity =
            getSafeQuantity(item);


        subtotal +=
            price * quantity;

    });


    // -----------------------------------------
    // DISCOUNT
    // -----------------------------------------

    const discount =
        subtotal >= 5000
            ? 500
            : 0;


    const finalTotal =
        Math.max(
            0,
            subtotal - discount
        );


    // -----------------------------------------
    // PRODUCT PRICE
    // -----------------------------------------

    if (productPrice) {

        productPrice.innerText =
            "₹" +
            subtotal.toLocaleString(
                "en-IN"
            );

    }


    // -----------------------------------------
    // DISCOUNT
    // -----------------------------------------

    if (discountElement) {

        discountElement.innerText =
            "₹" +
            discount.toLocaleString(
                "en-IN"
            );

    }


    // -----------------------------------------
    // TOTAL
    // -----------------------------------------

    if (totalPrice) {

        totalPrice.innerText =
            "Total ₹" +
            finalTotal.toLocaleString(
                "en-IN"
            );

    }

}


// =========================================================
// CHANGE QUANTITY
// =========================================================

function changeQty(
    index,
    value
) {

    if (
        !cart[index]
    ) {

        return;

    }


    let quantity =
        getSafeQuantity(
            cart[index]
        );


    quantity +=
        Number(value);


    if (
        quantity < 1
    ) {

        quantity = 1;

    }


    cart[index].quantity =
        quantity;


    saveCart();

    renderCart();

}


// =========================================================
// REMOVE PRODUCT
// =========================================================

function removeItem(index) {

    if (
        !cart[index]
    ) {

        return;

    }


    cart.splice(
        index,
        1
    );


    saveCart();

    renderCart();

}


// =========================================================
// RENDER CART
// =========================================================

function renderCart() {

    if (!cartContainer) {
        return;
    }


    // -----------------------------------------
    // EMPTY CART
    // -----------------------------------------

    if (
        cart.length === 0
    ) {

        cartContainer.innerHTML = `

            <div class="empty-cart">

                <i class="fa-solid fa-cart-shopping"></i>

                <h2>
                    Your Cart is Empty
                </h2>

                <p>
                    Add some products to your cart.
                </p>

                <a href="products.html">

                    <button class="shop-btn">
                        Continue Shopping
                    </button>

                </a>

            </div>

        `;


        updateCounter();

        updateTotal();

        return;

    }


    // -----------------------------------------
    // CART PRODUCTS
    // -----------------------------------------

    cartContainer.innerHTML = "";


    cart.forEach(
        function(item, index) {


            const price =
                getSafePrice(
                    item.price
                );


            const quantity =
                getSafeQuantity(
                    item
                );


            const itemTotal =
                price * quantity;


            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "cart-item";


            card.innerHTML = `

                <div class="cart-image">

                    <img
                        src="${item.image || 'assets/image/placeholder.png'}"
                        alt="${item.name || 'Product'}"
                        onerror="this.src='assets/image/placeholder.png';"
                    >

                </div>


                <div class="cart-info">

                    <h3>
                        ${item.name || "Product"}
                    </h3>


                    <p class="cart-price">

                        ₹${price.toLocaleString("en-IN")}

                    </p>


                    <div class="quantity-box">

                        <button
                            onclick="changeQty(${index}, -1)">
                            −
                        </button>


                        <span>
                            ${quantity}
                        </span>


                        <button
                            onclick="changeQty(${index}, 1)">
                            +
                        </button>

                    </div>


                    <p class="item-total">

                        Item Total:
                        ₹${itemTotal.toLocaleString("en-IN")}

                    </p>


                    <button
                        class="remove-btn"
                        onclick="removeItem(${index})">

                        <i class="fa-solid fa-trash"></i>

                        Remove

                    </button>

                </div>

            `;


            cartContainer.appendChild(
                card
            );

        }
    );


    updateCounter();

    updateTotal();

}


// =========================================================
// START
// =========================================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        renderCart();

    }
);