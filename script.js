const title = document.querySelector(".title");

window.addEventListener("scroll",()=>{

let value = window.scrollY;

title.style.transform = `translateY(${value*0.4}px)`;

});