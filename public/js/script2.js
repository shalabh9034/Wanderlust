let password=document.querySelector(".password");
let icon=document.querySelector(".fa-eye");
icon.addEventListener("click",()=>{
    if(password.type==="password"){
        password.type="text";
        icon.classList.replace("fa-eye","fa-eye-slash");
    }
    else if(password.type==="text"){
        password.type="password";
        icon.classList.replace("fa-eye-slash","fa-eye");
    }

})
