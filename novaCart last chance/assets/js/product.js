// =====================================================
// NOVACART PRODUCT JS
// =====================================================

const products = [

    {
        id: 1,
        name: "iPhone 15 Pro",
        price: 99999,
        oldPrice: 120000,
        image: "assets/image/product/iphone17.png",
        rating: "5.0"
    },

    {
        id: 2,
        name: "Galaxy Tab",
        price: 59999,
        oldPrice: 79999,
        image: "assets/image/product/tablet..png",
        rating: "4.5"
    },

    {
        id: 3,
        name: "Smart Watch",
        price: 2499,
        oldPrice: 3999,
        image: "assets/image/product/smartwatch.png",
        rating: "5.0"
    },

    {
        id: 4,
        name: "Wireless Earbuds",
        price: 1799,
        oldPrice: 2599,
        image: "assets/image/product/earbuds.png",
        rating: "5.0"
    }

];


// =====================================================
// WISHLIST
// =====================================================

function getWishlist() {

    try {

        const data =
            localStorage.getItem("wishlist");

        if (!data) {
            return [];
        }

        const wishlist =
            JSON.parse(data);

        if (!Array.isArray(wishlist)) {
            return [];
        }

        return wishlist;

    }
    catch (error) {

        return [];

    }

}


function saveWishlist(list) {

    localStorage.setItem(
        "wishlist",
        JSON.stringify(list)
    );

}


// =====================================================
// CART
// =====================================================

function getProductCart() {

    try {

        const data =
            localStorage.getItem("cart");

        if (!data) {
            return [];
        }

        const cart =
            JSON.parse(data);

        if (!Array.isArray(cart)) {
            return [];
        }

        return cart;

    }
    catch (error) {

        return [];

    }

}


function saveProductCart(list) {

    localStorage.setItem(
        "cart",
        JSON.stringify(list)
    );

}


// =====================================================
// UPDATE COUNTS
// =====================================================

function updateProductCounts() {

    const wishlistCount =
        document.getElementById(
            "wishlistCount"
        );

    const cartCount =
        document.getElementById(
            "cartCount"
        );


    const wishlist =
        getWishlist();

    const cart =
        getProductCart();


    if (wishlistCount) {

        wishlistCount.innerText =
            wishlist.length;

    }


    if (cartCount) {

        let total = 0;


        cart.forEach(function(item) {

            total +=
                Number(
                    item.quantity ||
                    item.qty ||
                    1
                );

        });


        cartCount.innerText =
            total;

    }

}


// =====================================================
// ADD TO WISHLIST
// =====================================================

function addProductToWishlist(product) {

    let wishlist =
        getWishlist();


    const price =
        Number(product.price);


    if (
        !product.name ||
        !Number.isFinite(price)
    ) {

        alert(
            "Product price is not available."
        );

        return;

    }


    const newProduct = {

        name:
            product.name,

        price:
            price,

        image:
            product.image

    };


    const existingIndex =
        wishlist.findIndex(
            function(item) {

                return (
                    item.name ===
                    product.name
                );

            }
        );


    if (existingIndex !== -1) {

        wishlist[existingIndex] =
            newProduct;

    }
    else {

        wishlist.push(
            newProduct
        );

    }


    saveWishlist(
        wishlist
    );


    updateProductCounts();


    alert(
        product.name +
        " added to Wishlist!"
    );

}


// =====================================================
// ADD TO CART
// =====================================================

function addProductToCart(product) {

    let cart =
        getProductCart();


    const price =
        Number(product.price);


    const existing =
        cart.find(
            function(item) {

                return (
                    Number(item.id) ===
                    Number(product.id)
                );

            }
        );


    if (existing) {

        existing.quantity =
            Number(
                existing.quantity ||
                existing.qty ||
                0
            ) + 1;

    }
    else {

        cart.push({

            id:
                product.id,

            name:
                product.name,

            price:
                price,

            oldPrice:
                Number(
                    product.oldPrice
                ),

            image:
                product.image,

            rating:
                product.rating,

            quantity:
                1

        });

    }


    saveProductCart(
        cart
    );


    updateProductCounts();


    alert(
        product.name +
        " added to Cart!"
    );

}


// =====================================================
// CONNECT PRODUCT BUTTONS
// =====================================================

document
    .querySelectorAll(".product-card")
    .forEach(
        function(card, index) {


            const product =
                products[index];


            if (!product) {
                return;
            }


            const cartButton =
                card.querySelector(
                    ".cart-btn"
                );


            const wishButton =
                card.querySelector(
                    ".wish-btn"
                );


            // CART

            if (cartButton) {

                cartButton.onclick =
                    function() {

                        addProductToCart(
                            product
                        );

                    };

            }


            // WISHLIST

            if (wishButton) {

                wishButton.onclick =
                    function() {

                        addProductToWishlist(
                            product
                        );

                    };

            }

        }
    );


// =====================================================
// START
// =====================================================

updateProductCounts();