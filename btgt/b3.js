let pass = document.getElementById("passer");
let button = document.getElementById("theme");
let css = document.getElementById("background");

let savedTheme = localStorage.getItem("theme");

if (savedTheme === "black") {
  css.style.backgroundColor = "black";
  pass.style.color = "white";
} else {
  css.style.backgroundColor = "white";
  pass.style.color = "black";
}
const lightDark = () => {

  if (css.style.backgroundColor === "black") {
    css.style.backgroundColor = "white";
    pass.style.color = "black";
    localStorage.setItem("theme", "white");
  } else {
    css.style.backgroundColor = "black";
    pass.style.color = "white";
    localStorage.setItem("theme", "black");
  }
};

button.addEventListener("click", lightDark);
