let l1 = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890@#$&";
function password() {
        let key = "";
        for (let i = 0; i <= 15; i++) {
            let pass = Math.floor(Math.random() * l1.length);
            key = key + l1[pass];
        }
        document.querySelector(".t2").innerHTML = key;
    }
    function copy(){
        let a=document.querySelector(".t2").textContent;
        navigator.clipboard.writeText(a);
        alert("Password Copied");
    }


document.querySelector(".btn").addEventListener("click", function () {
    password();

})

document.querySelector(".icon").addEventListener("click", function () {
    copy();

})