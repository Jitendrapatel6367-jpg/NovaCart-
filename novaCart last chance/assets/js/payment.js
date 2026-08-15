// ===============================
// NOVACART PAYMENT JS
// ===============================

// Total Load

let paymentTotal = document.getElementById("paymentTotal");

let total = localStorage.getItem("checkoutTotal") || 0;

if(paymentTotal){

    paymentTotal.innerHTML = "Total : ₹" + Number(total).toLocaleString();

}



// ===============================
// PAY NOW BUTTON
// ===============================

let payBtn = document.getElementById("payNow");

if(payBtn){

payBtn.addEventListener("click",function(){

    payBtn.innerHTML="Processing Payment...";

    payBtn.disabled=true;

    setTimeout(function(){

        // Generate Order ID

        let orderId="NC"+Math.floor(Math.random()*900000+100000);

        // Save Order

        let orders=JSON.parse(localStorage.getItem("orders"))||[];

        let cart=JSON.parse(localStorage.getItem("cart"))||[];
                orders.push({

                    id: orderId,

                    date: new Date().toLocaleDateString(),

                    total: total,

                    items: cart,

                    status: "Processing"

                });   
        localStorage.setItem("orders",JSON.stringify(orders));

        // Clear Cart

        localStorage.removeItem("cart");

        localStorage.removeItem("checkoutTotal");

        // Save Current Order ID

        localStorage.setItem("lastOrder",orderId);

        // Redirect

        window.location.href="order-success.html";

    },2000);

});

}