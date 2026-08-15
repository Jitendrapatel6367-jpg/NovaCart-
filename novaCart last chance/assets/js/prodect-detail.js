const products = [

{
id:1,
name:"Wireless Headphones",
price:2499,
oldPrice:3499,
image:"image/headphone.png",
rating:"4.8",
description:"Premium Noise Cancelling Bluetooth Headphones."
},

{
id:2,
name:"Gaming Mouse",
price:999,
oldPrice:1499,
image:"image/mouse.png",
rating:"4.7",
description:"RGB Gaming Mouse with 7 Buttons."
}

];

const params = new URLSearchParams(window.location.search);

const id = Number(params.get("id"));

const product = products.find(p => p.id === id);

if(product){

document.querySelector(".main-image").src = product.image;

document.querySelector(".product-info h1").innerText = product.name;

document.querySelector(".rating").innerHTML =
"★★★★★ ("+product.rating+")";

document.querySelector(".product-info h2").innerHTML =
"₹"+product.price+" <del>₹"+product.oldPrice+"</del>";

document.querySelector(".product-info p").innerText =
product.description;

}