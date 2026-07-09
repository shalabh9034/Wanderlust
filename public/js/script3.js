let taxSwitch=document.querySelector("#switchCheckDefault");
let tax=document.querySelectorAll(".tax-switch");

taxSwitch.addEventListener("click",()=>{
    for(i of tax){
        i.classList.toggle("on");
    }
    
})