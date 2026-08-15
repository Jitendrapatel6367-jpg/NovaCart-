document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.querySelector(
        'input[placeholder*="Search"], .search-box input'
    );

    const searchButton = document.querySelector(
        '.search-box button, .search-btn, button[type="submit"]'
    );

    if (!searchInput) {
        console.log("Search input not found");
        return;
    }


    /* =====================================================
       ALL PRODUCTS
    ===================================================== */

    const products = [

        {
            name: "Samsung Galaxy S24 Ultra",
            price: 109999,
            oldPrice: 129999,
            image: "assets/image/s24ultra.png",
            page: "product-details.html"
        },

        {
            name: "HP Laptop",
            price: 54999,
            oldPrice: 64999,
            image: "assets/image/hplaptop.png",
            page: "product-details.html"
        },

        {
            name: "iPhone 17 Pro",
            price: 129999,
            oldPrice: 139999,
            image: "assets/image/iphone17.png",
            page: "product-details.html"
        },

        {
            name: "Sony Smart TV",
            price: 69999,
            oldPrice: 79999,
            image: "assets/image/sony.png",
            page: "product-details.html"
        },

        {
            name: "Home Theater",
            price: 8999,
            oldPrice: 11999,
            image: "assets/image/hometheater.png",
            page: "product-details.html"
        },

        {
            name: "Smart Watch",
            price: 2999,
            oldPrice: 4999,
            image: "assets/image/smartwatch.png",
            page: "product-details.html"
        },

        {
            name: "Wireless Bluetooth Headphones",
            price: 2499,
            oldPrice: 3999,
            image: "assets/image/headphone.png",
            page: "product-details.html"
        },

        {
            name: "Canon EOS Camera",
            price: 54999,
            oldPrice: 64999,
            image: "assets/image/canon-camera.png",
            page: "best-seller.html"
        },

        {
            name: "DJI Camera Drone",
            price: 74999,
            oldPrice: 89999,
            image: "assets/image/dji-drone.png",
            page: "best-seller.html"
        },

        {
            name: "JBL Party Bluetooth Speaker",
            price: 12999,
            oldPrice: 16999,
            image: "assets/image/jbl-speaker.png",
            page: "best-seller.html"
        },

        {
            name: "Apple AirPods Pro",
            price: 24999,
            oldPrice: 29999,
            image: "assets/image/airpods-pro.png",
            page: "best-seller.html"
        },

        {
            name: "Gaming Monitor",
            price: 19999,
            oldPrice: 25999,
            image: "assets/image/gaming-monitor.png",
            page: "best-seller.html"
        },

        {
            name: "PlayStation 5",
            price: 49999,
            oldPrice: 54999,
            image: "assets/image/ps5.png",
            page: "best-seller.html"
        },

        {
            name: "Xbox Wireless Controller",
            price: 5499,
            oldPrice: 6499,
            image: "assets/image/xbox-controller.png",
            page: "best-seller.html"
        },

        {
            name: "Kindle Paperwhite",
            price: 14999,
            oldPrice: 17999,
            image: "assets/image/kindle.png",
            page: "best-seller.html"
        },

        {
            name: "GoPro Action Camera",
            price: 34999,
            oldPrice: 39999,
            image: "assets/image/gopro.png",
            page: "best-seller.html"
        },

        {
            name: "Premium Gaming Chair",
            price: 11999,
            oldPrice: 16999,
            image: "assets/image/gaming-chair.png",
            page: "best-seller.html"
        },

        {
            name: "Fitness Band",
            price: 1999,
            oldPrice: 2999,
            image: "assets/image/fitness-band.png",
            page: "best-seller.html"
        },

        {
            name: "1TB External SSD",
            price: 7999,
            oldPrice: 10999,
            image: "assets/image/external-ssd.png",
            page: "best-seller.html"
        }

    ];


    /* =====================================================
       RESULT CONTAINER
    ===================================================== */

    let resultBox = document.getElementById(
        "nova-search-results"
    );

    if (!resultBox) {

        resultBox = document.createElement("div");

        resultBox.id = "nova-search-results";

        document.body.appendChild(resultBox);

    }


    /* =====================================================
       RESULT CSS
    ===================================================== */

    resultBox.style.position = "fixed";
    resultBox.style.background = "#ffffff";
    resultBox.style.zIndex = "999999";
    resultBox.style.borderRadius = "12px";
    resultBox.style.boxShadow =
        "0 10px 35px rgba(0,0,0,0.20)";
    resultBox.style.maxHeight = "500px";
    resultBox.style.overflowY = "auto";
    resultBox.style.display = "none";


    /* =====================================================
       SEARCH
    ===================================================== */

    function searchProducts() {

        const query =
            searchInput.value
            .trim()
            .toLowerCase();


        resultBox.innerHTML = "";


        if (query === "") {

            resultBox.style.display = "none";

            return;

        }


        const results = products.filter(function (product) {

            return product.name
                .toLowerCase()
                .includes(query);

        });


        /* =================================================
           NO RESULT
        ================================================= */

        if (results.length === 0) {

            resultBox.innerHTML = `

                <div style="
                    padding:30px;
                    text-align:center;
                    color:#555;
                ">

                    <div style="
                        font-size:35px;
                        margin-bottom:10px;
                    ">
                        🔍
                    </div>

                    <strong>
                        Product Not Found
                    </strong>

                    <p style="
                        margin-top:7px;
                        font-size:13px;
                    ">
                        Try another product
                    </p>

                </div>

            `;

            showBox();

            return;

        }


        /* =================================================
           RESULTS
        ================================================= */

        results.forEach(function (product) {

            const item =
                document.createElement("div");


            item.style.display = "flex";
            item.style.alignItems = "center";
            item.style.gap = "15px";
            item.style.padding = "12px 15px";
            item.style.cursor = "pointer";
            item.style.borderBottom =
                "1px solid #eeeeee";


            item.innerHTML = `

                <img
                    src="${product.image}"
                    style="
                        width:65px;
                        height:65px;
                        object-fit:contain;
                        background:#f5f5f5;
                        border-radius:8px;
                        padding:5px;
                    "
                    onerror="
                        this.style.display='none'
                    "
                >

                <div style="flex:1">

                    <div style="
                        font-weight:600;
                        font-size:15px;
                        color:#222;
                    ">
                        ${product.name}
                    </div>

                    <div style="
                        margin-top:5px;
                        color:#0066ff;
                        font-weight:bold;
                        font-size:16px;
                    ">
                        ₹${product.price.toLocaleString("en-IN")}
                    </div>

                    <div style="
                        color:#888;
                        font-size:12px;
                        text-decoration:line-through;
                    ">
                        ₹${product.oldPrice.toLocaleString("en-IN")}
                    </div>

                </div>

                <span style="
                    color:#0066ff;
                    font-size:18px;
                ">
                    →
                </span>

            `;


            item.addEventListener(
                "mouseenter",
                function () {

                    item.style.background =
                        "#f4f8ff";

                }
            );


            item.addEventListener(
                "mouseleave",
                function () {

                    item.style.background =
                        "#fff";

                }
            );


            item.addEventListener(
                "click",
                function () {

                    window.location.href =
                        product.page;

                }
            );


            resultBox.appendChild(item);

        });


        showBox();

    }


    /* =====================================================
       SHOW RESULT BOX
    ===================================================== */

    function showBox() {

        const rect =
            searchInput.getBoundingClientRect();


        resultBox.style.top =
            (rect.bottom + 5) + "px";


        resultBox.style.left =
            rect.left + "px";


        resultBox.style.width =
            Math.max(rect.width, 380) + "px";


        resultBox.style.display =
            "block";

    }


    /* =====================================================
       INPUT
    ===================================================== */

    searchInput.addEventListener(
        "input",
        searchProducts
    );


    /* =====================================================
       SEARCH BUTTON
    ===================================================== */

    if (searchButton) {

        searchButton.addEventListener(
            "click",
            function (e) {

                e.preventDefault();

                searchProducts();

            }
        );

    }


    /* =====================================================
       ENTER KEY
    ===================================================== */

    searchInput.addEventListener(
        "keydown",
        function (e) {

            if (e.key === "Enter") {

                e.preventDefault();

                searchProducts();

            }

        }
    );


    /* =====================================================
       CLICK OUTSIDE
    ===================================================== */

    document.addEventListener(
        "click",
        function (e) {

            if (
                e.target !== searchInput &&
                !resultBox.contains(e.target)
            ) {

                resultBox.style.display =
                    "none";

            }

        }
    );


});