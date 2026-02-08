const menuBtn = document.getElementById("menu-icon");
const hideMenuBtn = document.getElementById("hide-menu")

menuBtn.addEventListener("click",()=>{
    const menu = document.getElementById("menu");
    menu.style.display = "flex"
    menu.style.right = "0px"
})

hideMenuBtn.addEventListener("click",()=>{
    const menu = document.getElementById("menu");
    menu.style.display = "none"
    menu.style.right = "-500px"
})