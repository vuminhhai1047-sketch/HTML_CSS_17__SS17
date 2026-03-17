let title = document.getElementById("h1");
let tang = document.getElementById("tang");
let giam = document.getElementById("giam");
let reset = document.getElementById("reset");

let counter = localStorage.getItem("counterValue");

if (counter === null) {
    counter = 0;
} else {
    counter = +counter;
}

title.textContent = counter;

tang.addEventListener("click", () => {
    counter++;
    title.textContent = counter;
    localStorage.setItem("counterValue", counter);
});


giam.addEventListener("click", () => {
    counter--;
    title.textContent = counter;
    localStorage.setItem("counterValue", counter);
});


reset.addEventListener("click", () => {
    counter = 0;
    title.textContent = counter;
    localStorage.setItem("counterValue", counter);
});