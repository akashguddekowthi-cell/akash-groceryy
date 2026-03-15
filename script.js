let total = 0

const products = [

{name:"Onion",price:40,cat:"vegetables",img:"https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=600"},
{name:"Potato",price:25,cat:"vegetables",img:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600"},
{name:"Tomato",price:30,cat:"vegetables",img:"https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600"},
{name:"Carrot",price:40,cat:"vegetables",img:"https://images.unsplash.com/photo-1447175008436-054170c2e979?w=600"},
{name:"Cucumber",price:35,cat:"vegetables",img:"https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=600"},
{name:"Capsicum",price:60,cat:"vegetables",img:"https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=600"},
{name:"Spinach",price:20,cat:"vegetables",img:"https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=600"},

{name:"Pear",price:45,cat:"fruits",img:"https://images.unsplash.com/photo-1615484477778-ca3b77940c25?w=600"},
{name:"Orange",price:70,cat:"fruits",img:"https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=600"},
{name:"Apple",price:180,cat:"fruits",img:"https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600"},
{name:"Blueberry",price:90,cat:"fruits",img:"https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=600"},
{name:"Pineapple",price:90,cat:"fruits",img:"https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=600"},
{name:"Papaya",price:60,cat:"fruits",img:"https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?w=600"},
{name:"Pomegranate",price:160,cat:"fruits",img:"https://images.unsplash.com/photo-1541344999736-83eca272f6fc?w=600"},
{name:"Grapes",price:100,cat:"fruits",img:"https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=600"},
{name:"Strawberry",price:200,cat:"fruits",img:"https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600"},

{name:"Milk",price:55,cat:"dairy",img:"https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600"},
{name:"Cheese",price:110,cat:"dairy",img:"https://images.unsplash.com/photo-1552767059-ce182ead6c1b?w=600"},
{name:"Paneer",price:90,cat:"dairy",img:"https://images.unsplash.com/photo-1604909052743-94e838986d24?w=600"},
{name:"Cream",price:70,cat:"dairy",img:"https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=600"},

{name:"Rice",price:70,cat:"grains",img:"https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600"},
{name:"Corn",price:60,cat:"grains",img:"https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600"}

]

function loadProducts(list){

let grid = document.getElementById("productGrid")
grid.innerHTML=""

list.forEach((p,i)=>{

grid.innerHTML += `

<div class="product-card">

<img src="${p.img}">

<h3>${p.name}</h3>

<p>₹${p.price} / kg</p>

<div class="qty">

<button onclick="decrease(${i})">-</button>

<span id="q${i}">0</span>

<button onclick="increase(${i})">+</button>

</div>

<p class="kg-label">kg</p>

</div>

`

})

}

function increase(i){

let count = document.getElementById("q"+i)

let qty = parseFloat(count.innerText)

qty += 0.5

count.innerText = qty.toFixed(1)

total += products[i].price * 0.5

document.getElementById("total").innerText = total.toFixed(2)

}

function decrease(i){

let count = document.getElementById("q"+i)

let qty = parseFloat(count.innerText)

if(qty > 0){

qty -= 0.5

count.innerText = qty.toFixed(1)

total -= products[i].price * 0.5

document.getElementById("total").innerText = total.toFixed(2)

}

}

function goPayment(){

localStorage.setItem("amount",total)

window.location.href="payment.html"

}

function searchProduct(){

let input=document.getElementById("search").value.toLowerCase()

let filtered=products.filter(p=>p.name.toLowerCase().includes(input))

loadProducts(filtered)

}

function filterCategory(cat){

if(cat=="all"){
loadProducts(products)
}else{
let filtered=products.filter(p=>p.cat==cat)
loadProducts(filtered)
}

}

loadProducts(products)
