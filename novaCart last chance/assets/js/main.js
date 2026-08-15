// =====================================================
// NOVACART MAIN.JS
// Common Header / Cart / Wishlist Support
// Based on New Arrivals Storage System
// =====================================================


// =====================================================
// GET STORAGE
// =====================================================

function getStorage(key) {

    try {

        const data =
            localStorage.getItem(key);

        if (!data) {
            return [];
        }

        const parsed =
            JSON.parse(data);

        return Array.isArray(parsed)
            ? parsed
            : [];

    }
    catch (error) {

        console.error(
            "Storage Error:",
            error
        );

        return [];

    }

}


// =====================================================
// SAVE STORAGE
// =====================================================

function saveStorage(key, data) {

    try {

        localStorage.setItem(
            key,
            JSON.stringify(data)
        );

        return true;

    }
    catch (error) {

        console.error(
            "Save Storage Error:",
            error
        );

        return false;

    }

}


// =====================================================
// GET CART
// =====================================================

function getCart() {

    return getStorage("cart");

}


// =====================================================
// GET WISHLIST
// =====================================================

function getWishlist() {

    return getStorage("wishlist");

}


// =====================================================
// CART COUNT
// =====================================================

function updateCartCount() {

    const cartCount =
        document.getElementById("cartCount");

    if (!cartCount) {
        return;
    }


    const cart =
        getCart();


    let count = 0;


    cart.forEach(function(item) {

        const quantity =
            Number(
                item.quantity
            );


        count +=
            Number.isFinite(quantity) &&
            quantity > 0
                ? quantity
                : 1;

    });


    cartCount.innerText =
        count;

}


// =====================================================
// WISHLIST COUNT
// =====================================================

function updateWishlistCount() {

    const wishlistCount =
        document.getElementById("wishlistCount");

    const wishCount =
        document.getElementById("wishCount");


    const wishlist =
        getWishlist();


    if (wishlistCount) {

        wishlistCount.innerText =
            wishlist.length;

    }


    if (wishCount) {

        wishCount.innerText =
            wishlist.length;

    }

}


// =====================================================
// UPDATE ALL COUNTERS
// =====================================================

function updateCounters() {

    updateCartCount();

    updateWishlistCount();

}


// =====================================================
// PRICE CLEANER
// =====================================================

function cleanPrice(price) {

    if (
        typeof price ===
        "number"
    ) {

        return Number.isFinite(price)
            ? price
            : 0;

    }


    if (
        typeof price !==
        "string"
    ) {

        return 0;

    }


    const cleaned =
        price
            .replace(/[₹,\s]/g, "")
            .replace(/[^\d.]/g, "");


    const number =
        Number(cleaned);


    return Number.isFinite(number)
        ? number
        : 0;

}


// =====================================================
// IMAGE GETTER
// =====================================================

function getProductImage(card) {

    const image =
        card?.querySelector("img");


    if (!image) {
        return "";
    }


    return (
        image.getAttribute("src") ||
        image.src ||
        ""
    );

}


// =====================================================
// ADD TO CART
// =====================================================

function addProductToCart(
    name,
    price,
    image
) {

    let cart =
        getCart();


    const cleanProductPrice =
        cleanPrice(price);


    const existing =
        cart.find(
            item =>
                item.name === name
        );


    if (existing) {

        existing.quantity =
            Number(
                existing.quantity || 1
            ) + 1;

    }
    else {

        cart.push({

            id:
                Date.now(),

            name:
                name,

            price:
                cleanProductPrice,

            image:
                image,

            quantity:
                1

        });

    }


    saveStorage(
        "cart",
        cart
    );


    updateCounters();

}


// =====================================================
// ADD TO WISHLIST
// =====================================================

function addProductToWishlist(
    name,
    price,
    image
) {

    let wishlist =
        getWishlist();


    const cleanProductPrice =
        cleanPrice(price);


    const existing =
        wishlist.find(
            item =>
                item.name === name
        );


    if (existing) {

        return false;

    }


    wishlist.push({

        id:
            Date.now(),

        name:
            name,

        price:
            cleanProductPrice,

        image:
            image,

        quantity:
            1

    });


    saveStorage(
        "wishlist",
        wishlist
    );


    updateCounters();


    return true;

}


// =====================================================
// START
// =====================================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        updateCounters();

    }
);