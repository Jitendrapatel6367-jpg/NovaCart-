// =====================================================
// NOVACART WISHLIST JS
// =====================================================


// =====================================================
// LOAD WISHLIST
// =====================================================

let wishlist =
    JSON.parse(
        localStorage.getItem("novacartWishlist")
    ) || [];


const wishlistContainer =
    document.getElementById(
        "wishlistContainer"
    );


const emptyWishlist =
    document.getElementById(
        "emptyWishlist"
    );


// =====================================================
// DISPLAY WISHLIST
// =====================================================

function displayWishlist() {

    if (!wishlistContainer) return;


    wishlistContainer.innerHTML = "";


    // EMPTY

    if (wishlist.length === 0) {

        wishlistContainer.style.display =
            "none";


        if (emptyWishlist) {

            emptyWishlist.style.display =
                "block";

        }


        updateWishlistCount();

        return;

    }


    // HAS PRODUCTS

    wishlistContainer.style.display =
        "grid";


    if (emptyWishlist) {

        emptyWishlist.style.display =
            "none";

    }


    wishlist.forEach(function(product, index) {


        const price =
            Number(product.price) || 0;


        wishlistContainer.innerHTML += `

        <div class="wishlist-card">


            <img
                src="${product.image}"
                alt="${product.name}">


            <div class="wishlist-info">


                <h3>
                    ${product.name}
                </h3>


                <div class="wishlist-price">

                    ₹${price.toLocaleString()}

                </div>


                <div class="wishlist-buttons">


                    <button
                        class="add-cart"
                        onclick="addWishlistToCart(${index})">

                        <i class="fa-solid fa-cart-shopping"></i>

                        Add Cart

                    </button>


                    <button
                        class="remove-item"
                        onclick="removeWishlist(${index})">

                        <i class="fa-solid fa-trash"></i>

                    </button>


                </div>


            </div>


        </div>

        `;

    });


    updateWishlistCount();

    updateCartCount();

}


// =====================================================
// REMOVE WISHLIST
// =====================================================

function removeWishlist(index) {

    wishlist.splice(index, 1);


    localStorage.setItem(
        "novacartWishlist",
        JSON.stringify(wishlist)
    );


    displayWishlist();

}


// =====================================================
// ADD WISHLIST PRODUCT TO CART
// =====================================================

function addWishlistToCart(index) {

    const product =
        wishlist[index];


    if (!product) return;


    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    const existing =
        cart.find(function(item) {

            return item.id === product.id;

        });


    if (existing) {

        existing.qty =
            Number(existing.qty || 0) + 1;

    }

    else {

        cart.push({

            id: product.id,

            name: product.name,

            price: Number(product.price) || 0,

            oldPrice:
                Number(product.oldPrice) || 0,

            image: product.image,

            rating: product.rating || "",

            qty: 1

        });

    }


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    updateCartCount();


    alert(
        product.name +
        " Added To Cart!"
    );

}


// =====================================================
// WISHLIST COUNT
// =====================================================

function updateWishlistCount() {

    const count =
        document.getElementById(
            "wishlistCount"
        );


    if (count) {

        count.innerText =
            wishlist.length;

    }

}


// =====================================================
// CART COUNT
// =====================================================

function updateCartCount() {

    const count =
        document.getElementById(
            "cartCount"
        );


    if (!count) return;


    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    let total = 0;


    cart.forEach(function(item) {

        total +=
            Number(item.qty) || 1;

    });


    count.innerText =
        total;

}


// =====================================================
// START
// =====================================================

displayWishlist();