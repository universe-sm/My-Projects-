function clock() {
    time = new Date();
    let hours = time.getHours();
    let minutes = time.getMinutes();
    let seconds = time.getSeconds();
    if (hours < 10) {
        document.querySelector(".container").innerHTML = "0" + hours + ":" + minutes + ":" + seconds;
    }
    else if (minutes < 10) {
        document.querySelector(".container").innerHTML = hours + ":" + "0" + minutes + ":" + seconds;
    }
    else if (seconds < 10) {
        document.querySelector(".container").innerHTML = hours + ":" + minutes + ":" + "0" + seconds;
    }


else {
    document.querySelector(".container").innerHTML = hours + ":" + minutes + ":" + seconds;
}
}

setInterval(clock, 1000);