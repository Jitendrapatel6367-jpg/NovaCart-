// =========================================================
// NOVACART CHECKOUT.JS
// =========================================================


let cart =
    JSON.parse(localStorage.getItem("cart")) || [];


const checkoutItems =
    document.getElementById("checkoutItems");


const checkoutTotal =
    document.getElementById("checkoutTotal");


// =========================================================
// LOAD CHECKOUT
// =========================================================

function loadCheckout() {

    if (!checkoutItems) return;


    checkoutItems.innerHTML = "";


    let total = 0;


    // =====================================================
    // EMPTY CART
    // =====================================================

    if (cart.length === 0) {

        checkoutItems.innerHTML = `

            <p style="
                text-align:center;
                padding:20px;
            ">

                Your Cart is Empty

            </p>

        `;


        checkoutTotal.innerHTML =
            "Total : ₹0";


        return;

    }


    // =====================================================
    // PRODUCTS
    // =====================================================

    cart.forEach(function(product) {


        const qty =
            Number(product.qty) || 1;


        const price =
            Number(product.price) || 0;


        const itemTotal =
            price * qty;


        total += itemTotal;


        checkoutItems.innerHTML += `

            <div class="summary-item">

                <span>

                    ${product.name}

                    × ${qty}

                </span>


                <span>

                    ₹${itemTotal.toLocaleString("en-IN")}

                </span>

            </div>

        `;

    });


    // =====================================================
    // SHIPPING
    // =====================================================

    const shipping = 0;


    // =====================================================
    // DISCOUNT
    // =====================================================

    const discount =
        total >= 5000 ? 500 : 0;


    checkoutItems.innerHTML += `

        <div class="summary-item">

            <span>
                Shipping
            </span>


            <span>
                Free
            </span>

        </div>


        <div class="summary-item">

            <span>
                Discount
            </span>


            <span>
                -₹${discount.toLocaleString("en-IN")}
            </span>

        </div>

    `;


    // =====================================================
    // FINAL TOTAL
    // =====================================================

    const grandTotal =
        total +
        shipping -
        discount;


    checkoutTotal.innerHTML =
        "Total : ₹" +
        grandTotal.toLocaleString("en-IN");


    localStorage.setItem(
        "checkoutTotal",
        grandTotal
    );

}


// =========================================================
// START
// =========================================================

loadCheckout();