let nameSave = document.getElementById("input");
let button = document.getElementById("btn");
let pass = document.getElementById("hello");

const display = () => {

    let save = nameSave.value;

    localStorage.setItem("userName" , save);
    let user = localStorage.getItem("userName");
    pass.innerHTML = `
        <p>Xin chào, ${user}</p>
        `;
    nameSave.value = "";
}

button.addEventListener("click", display);