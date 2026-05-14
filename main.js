const h1=document.querySelector("h1")
localStorage.setItem("Ism","Shohjahon")
localStorage.setItem("Familya","Quramboyev")
localStorage.setItem("Yosh","15 yosh")
h1.textContent = localStorage.getItem("Ism")+" "+localStorage.getItem("Familya")+" "+localStorage.getItem("Yosh")
const cars=["Malibu","BMW","Mers","Damas"]
const h2=document.querySelector('h2')
localStorage.setItem("cars",JSON.stringify(cars))
const m = JSON.parse(localStorage.getItem("cars"))
console.log(m);