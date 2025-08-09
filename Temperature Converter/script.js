let fahrenheit = Number(document.querySelector(".t2").value);
let kelvin = Number(document.querySelector(".t3").value);
 let celcius = Number(document.querySelector(".t1").value);

document.querySelector(".t1").addEventListener("change", function () {
    let celcius = Number(document.querySelector(".t1").value);
    fahrenheit = Number((celcius * (9 / 5)) + 32);
    kelvin = Number(celcius + 273.15);
    document.querySelector(".t2").value = fahrenheit.toFixed(2);
    document.querySelector(".t3").value = kelvin.toFixed(2);


})

document.querySelector(".t2").addEventListener("change", function () {
    let fahrenheit = Number(document.querySelector(".t2").value);
    celcius = Number((fahrenheit - 32) * (5 / 9));
    kelvin = Number((fahrenheit - 32) * (5 / 9) + 273.15);
    document.querySelector(".t1").value = celcius.toFixed(2);
    document.querySelector(".t3").value = kelvin.toFixed(2);


})
document.querySelector(".t3").addEventListener("change", function () {
    let kelvin = Number(document.querySelector(".t3").value);
    fahrenheit = Number((kelvin-273.15)*(9/5)+32);
    celcius = Number(kelvin-273.15);
    document.querySelector(".t2").value = fahrenheit.toFixed(2);
    document.querySelector(".t1").value = celcius.toFixed(2);


})