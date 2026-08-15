// =========================================================
// NOVACART - CATEGORY PRODUCTS JS
// =========================================================

const productsData = {

    mobiles: {
        title: "Mobiles",
        description: "Latest smartphones at the best prices",

        products: [
            ["Samsung Galaxy S25", 74999, 79999, "mobile-01.png"],
            ["iPhone 16", 69999, 74999, "mobile-02.png"],
            ["OnePlus 13", 64999, 69999, "mobile-03.png"],
            ["Google Pixel 9", 67999, 72999, "mobile-04.png"],
            ["Xiaomi 14", 54999, 59999, "mobile-05.png"],
            ["Vivo V40", 34999, 39999, "mobile-06.png"],
            ["Oppo Reno 12", 32999, 36999, "mobile-07.png"],
            ["Realme GT 6", 39999, 44999, "mobile-08.png"],
            ["Motorola Edge 50", 29999, 34999, "mobile-09.png"],
            ["Nothing Phone 3", 44999, 49999, "mobile-10.png"]
        ]
    },


    laptops: {
        title: "Laptops",
        description: "Powerful laptops for work, study and gaming",

        products: [
            ["HP Pavilion 15", 64999, 69999, "laptop-01.png"],
            ["Dell Inspiron 15", 59999, 64999, "laptop-02.png"],
            ["Lenovo IdeaPad Slim 5", 62999, 67999, "laptop-03.png"],
            ["ASUS Vivobook 15", 57999, 62999, "laptop-04.png"],
            ["Acer Aspire 5", 54999, 59999, "laptop-05.png"],
            ["MacBook Air M3", 99999, 109999, "laptop-06.png"],
            ["HP Victus Gaming", 79999, 89999, "laptop-07.png"],
            ["ASUS TUF Gaming", 84999, 94999, "laptop-08.png"],
            ["Lenovo LOQ Gaming", 89999, 99999, "laptop-09.png"],
            ["Dell G15 Gaming", 87999, 94999, "laptop-10.png"]
        ]
    },


    electronics: {
        title: "Electronics",
        description: "Smart electronics for your everyday life",

        products: [
            ["Sony Bluetooth Speaker", 4999, 5999, "electronics-01.png"],
            ["JBL Wireless Speaker", 3999, 4999, "electronics-02.png"],
            ["Sony LED TV 43 Inch", 32999, 37999, "electronics-03.png"],
            ["Samsung Smart TV", 36999, 42999, "electronics-04.png"],
            ["Boat Bluetooth Speaker", 2499, 2999, "electronics-05.png"],
            ["Wireless Earbuds", 1999, 2999, "electronics-06.png"],
            ["Noise Cancelling Headphones", 3499, 4499, "electronics-07.png"],
            ["Smart Projector", 8999, 10999, "electronics-08.png"],
            ["Power Bank 20000mAh", 1799, 2499, "electronics-09.png"],
            ["Smart Home Hub", 2999, 3999, "electronics-10.png"]
        ]
    },


    watches: {
        title: "Smart Watches",
        description: "Smart watches and fitness bands",

        products: [
            ["Apple Watch Series 10", 46999, 49999, "watch-01.png"],
            ["Samsung Galaxy Watch 7", 32999, 36999, "watch-02.png"],
            ["OnePlus Watch 2", 24999, 29999, "watch-03.png"],
            ["Noise ColorFit Pro", 3999, 4999, "watch-04.png"],
            ["Boat Storm Call", 2999, 3999, "watch-05.png"],
            ["Fire-Boltt Phoenix", 2499, 3499, "watch-06.png"],
            ["Amazfit Active", 10999, 13999, "watch-07.png"],
            ["Realme Watch 3", 3499, 4499, "watch-08.png"],
            ["Fastrack Smart Watch", 4999, 5999, "watch-09.png"],
            ["Titan Smart Watch", 7999, 9999, "watch-10.png"]
        ]
    },


    fashion: {
        title: "Fashion",
        description: "Trending fashion products for everyone",

        products: [
            ["Men's Casual Shirt", 999, 1499, "fashion-01.png"],
            ["Men's Denim Jeans", 1499, 1999, "fashion-02.png"],
            ["Women's Kurti", 899, 1299, "fashion-03.png"],
            ["Women's Saree", 1799, 2499, "fashion-04.png"],
            ["Men's Sneakers", 1999, 2999, "fashion-05.png"],
            ["Women's Handbag", 1299, 1799, "fashion-06.png"],
            ["Men's Formal Shoes", 2499, 3499, "fashion-07.png"],
            ["Women's Sandals", 999, 1499, "fashion-08.png"],
            ["Men's Jacket", 2199, 2999, "fashion-09.png"],
            ["Women's Dress", 1599, 2199, "fashion-10.png"]
        ]
    },


    home: {
        title: "Home & Kitchen",
        description: "Useful products for your home and kitchen",

        products: [
            ["Non Stick Cookware Set", 2499, 3299, "home-01.png"],
            ["Electric Kettle", 1299, 1799, "home-02.png"],
            ["Mixer Grinder", 2499, 3299, "home-03.png"],
            ["Air Fryer", 3999, 4999, "home-04.png"],
            ["Coffee Maker", 2999, 3999, "home-05.png"],
            ["Dinner Set", 1799, 2499, "home-06.png"],
            ["Storage Container Set", 899, 1299, "home-07.png"],
            ["Table Lamp", 799, 1199, "home-08.png"],
            ["Bedsheet Set", 1199, 1699, "home-09.png"],
            ["Wall Clock", 699, 999, "home-10.png"]
        ]
    },


    beauty: {
        title: "Beauty",
        description: "Beauty and personal care products",

        products: [
            ["Face Wash", 299, 399, "beauty-01.png"],
            ["Moisturizer", 399, 499, "beauty-02.png"],
            ["Sunscreen SPF 50", 499, 699, "beauty-03.png"],
            ["Lipstick Set", 599, 799, "beauty-04.png"],
            ["Perfume", 899, 1199, "beauty-05.png"],
            ["Makeup Kit", 1299, 1799, "beauty-06.png"],
            ["Hair Dryer", 1499, 1999, "beauty-07.png"],
            ["Hair Straightener", 1799, 2299, "beauty-08.png"],
            ["Face Serum", 699, 999, "beauty-09.png"],
            ["Body Care Kit", 799, 1099, "beauty-10.png"]
        ]
    },


    accessories: {
        title: "Accessories",
        description: "Useful tech accessories for everyday use",

        products: [
            ["Wireless Mouse", 699, 999, "accessories-01.png"],
            ["Mechanical Keyboard", 1999, 2999, "accessories-02.png"],
            ["Laptop Backpack", 1299, 1799, "accessories-03.png"],
            ["USB-C Hub", 999, 1499, "accessories-04.png"],
            ["Mobile Tripod", 799, 1199, "accessories-05.png"],
            ["Fast Charging Cable", 399, 599, "accessories-06.png"],
            ["Phone Cover", 299, 499, "accessories-07.png"],
            ["Laptop Stand", 999, 1499, "accessories-08.png"],
            ["Gaming Mouse Pad", 499, 799, "accessories-09.png"],
            ["Webcam Full HD", 1999, 2499, "accessories-10.png"]
        ]
    }

};


// =========================================================
// GET CATEGORY
// =========================================================

const params = new URLSearchParams(window.location.search);

const category = params.get("category");

const categoryData = productsData[category];

const categoryTitle =
    document.getElementById("categoryTitle");

const categoryDescription =
    document.getElementById("categoryDescription");

const productsContainer =
    document.getElementById("products");


// =========================================================
// DISPLAY PRODUCTS
// =========================================================

if (categoryData) {

    categoryTitle.textContent =
        categoryData.title;

    categoryDescription.textContent =
        categoryData.description;


    categoryData.products.forEach(function(product, index) {

        const name = product[0];

        const price = Number(product[1]);

        const oldPrice = Number(product[2]);

        const image = product[3];


        const discount =
            Math.round(
                ((oldPrice - price) / oldPrice) * 100
            );


        const card =
            document.createElement("div");

        card.className = "product-card";


        card.innerHTML = `

            <div class="product-image">

                <img
                    src="assets/image/categories/${image}"
                    alt="${name}"
                    onerror="this.style.display='none'"
                >

            </div>


            <div class="product-info">

                <h3>${name}</h3>


                <div class="rating">

                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star-half-stroke"></i>

                    <span>4.5</span>

                </div>


                <div class="price">

                    <strong>
                        ₹${price.toLocaleString("en-IN")}
                    </strong>

                    <del>
                        ₹${oldPrice.toLocaleString("en-IN")}
                    </del>

                </div>


                <span class="discount">
                    ${discount}% OFF
                </span>


                <div class="product-buttons">

                    <button
                        class="add-cart"
                        onclick="addToCart(${index})"
                    >

                        <i class="fa-solid fa-cart-shopping"></i>

                        Add to Cart

                    </button>


                    <button
                        class="wishlist-btn"
                        onclick="addToWishlist(${index})"
                    >

                        <i class="fa-regular fa-heart"></i>

                    </button>

                </div>

            </div>

        `;


        productsContainer.appendChild(card);

    });

}


// =========================================================
// INVALID CATEGORY
// =========================================================

else {

    categoryTitle.textContent =
        "Category Not Found";

    categoryDescription.textContent =
        "Please select a valid category.";

}


// =========================================================
// ADD TO CART
// =========================================================

function addToCart(index) {

    const product =
        categoryData.products[index];


    const newProduct = {

        name: product[0],

        price: Number(product[1]),

        oldPrice: Number(product[2]),

        image:
            "assets/image/categories/" + product[3],

        category: category,

        qty: 1

    };


    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    const existing =
        cart.find(function(item) {

            return item.name === newProduct.name;

        });


    if (existing) {

        existing.qty =
            Number(existing.qty || 0) + 1;

    }

    else {

        cart.push(newProduct);

    }


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    alert(
        newProduct.name +
        " added to cart!"
    );

}


// =========================================================
// ADD TO WISHLIST
// =========================================================

function addToWishlist(index) {

    const product =
        categoryData.products[index];


    const newProduct = {

        name: product[0],

        price: Number(product[1]),

        oldPrice: Number(product[2]),

        image:
            "assets/image/categories/" + product[3],

        category: category

    };


    let wishlist =
        JSON.parse(
            localStorage.getItem("wishlist")
        ) || [];


    const exists =
        wishlist.some(function(item) {

            return item.name === newProduct.name;

        });


    if (exists) {

        alert(
            "Product is already in wishlist!"
        );

        return;

    }


    wishlist.push(newProduct);


    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );


    alert(
        newProduct.name +
        " added to wishlist!"
    );

}