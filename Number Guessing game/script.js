let random;
let score = document.querySelector(".score");
let attempts = document.querySelector(".at");
score.innerHTML = 0;
attempts.innerHTML=0;
document.querySelector(".b2").addEventListener("click", function () {
    attempts.innerHTML = 0;
    random = Math.floor(Math.random() * 100) + 1;
    document.querySelector(".message").innerHTML = "Start Guessing!"
    document.querySelector(".t1").disabled = false;
}
)

document.querySelector(".b1").addEventListener("click", function () {
    if (attempts.innerHTML< 10) {
        let guess = Number(document.querySelector(".t1").value);
        attempts.innerHTML=Number(attempts.innerHTML)   +1;
        if (guess == random) {
            document.querySelector(".message").innerHTML = "Correct";
            score.innerHTML = Number(score.innerHTML) + 2;

        }
        else if (guess < random) {
            document.querySelector(".message").innerHTML = "Too Low";

        }
        else {
            document.querySelector(".message").innerHTML = "Too Large";

        }
    }
    else {
        document.querySelector(".message").innerHTML = "Game over";
        document.querySelector(".t1").disabled = true;
    }
}
)




