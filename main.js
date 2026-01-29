let button = document.getElementById("btn1");
let button2 = document.getElementById("btn2");
let box = document.getElementById("box")

button.addEventListener("click",()=>{
    let local = localStorage;
    local.setItem("text", "Hello");
});
button2.addEventListener("click",()=>{
    let h1 = document.createElement("h1");
    h1.textContent = localStorage.getItem("text");
    box.append(h1)
});