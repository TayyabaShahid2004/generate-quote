
let quote=document.querySelector("p");
let button=document.querySelector(".btn");

//array
let quotations=["You can do anythimg if you believe yourselt","Hardworking is the key to success"];
//function
function quotegenerator(){
    let randomIndex=Math.floor(Math.random()*quotations.length);
    quote.innerText=quotations[randomIndex];
}
//event listener
button.addEventListener("click",quotegenerator);