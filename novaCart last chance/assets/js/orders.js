// ===============================
// NOVACART ORDERS JS
// ===============================

let orders = JSON.parse(localStorage.getItem("orders")) || [];

let container = document.getElementById("ordersContainer");

loadOrders();

function loadOrders(){

    if(!container) return;

    container.innerHTML = "";

    if(orders.length === 0){

        container.innerHTML = `

        <div class="no-orders">

            <i class="fa-solid fa-box-open"></i>

            <h2>No Orders Found</h2>

            <p>You haven't placed any order yet.</p>

            <a href="products.html">

                <button class="shop-btn">

                    Start Shopping

                </button>

            </a>

        </div>

        `;

        return;

    }

    let reversedOrders = [...orders].reverse();

    reversedOrders.forEach(function(order,index){

        let originalIndex = orders.length - 1 - index;

        let products = "";

        order.items.forEach(function(item){

            products += `

            <div class="ordered-product">

                <img src="${item.image}" alt="${item.name}">

                <div>

                    <h3>${item.name}</h3>

                    <p>₹${Number(item.price).toLocaleString()}</p>

                </div>

            </div>

            `;

        });

        container.innerHTML += `

        <div class="order-card">

            <div class="order-header">

                <h2>Order ID : ${order.id}</h2>

                 <span class="status ${order.status.toLowerCase()}">

                ${order.status}

                </span>

            </div>

            <p><b>Date :</b> ${order.date}</p>

            <p><b>Total :</b> ₹${Number(order.total).toLocaleString()}</p>

            <hr>

            ${products}

            <div style="text-align:right;margin-top:20px;">

                <button class="delete-order-btn"

                onclick="deleteOrder(${originalIndex})">

                    <i class="fa-solid fa-trash"></i>

                    Delete Order

                </button>

            </div>

        </div>

        `;

    });

}



// ===============================
// DELETE ORDER
// ===============================

function deleteOrder(index){

    let confirmDelete = confirm("Delete this order?");

    if(!confirmDelete){

        return;

    }

    orders.splice(index,1);

    localStorage.setItem("orders",JSON.stringify(orders));

    loadOrders();

}