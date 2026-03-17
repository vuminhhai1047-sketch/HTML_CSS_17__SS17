let names = document.getElementById("name");
let age = document.getElementById("age");
let button = document.getElementById("btn");
let deleteBtn = document.getElementById("remove");
let p = document.getElementById("pass");

let saved = localStorage.getItem("myProfile");

if (saved === null) {
    p.innerHTML = "Chưa có thông tin cá nhân";
} else {
    let data = JSON.parse(saved);
    p.innerHTML = `Tên: ${data.name} - Tuổi: ${data.age}`;
}

const saveInformation = () => {

    let obj = {
        name: names.value,
        age: age.value
    };

    localStorage.setItem("myProfile", JSON.stringify(obj));

    p.innerHTML = `Tên: ${obj.name} - Tuổi: ${obj.age}`;
}

const deleteProfile = () => {

    localStorage.removeItem("myProfile");

    p.innerHTML = "Chưa có thông tin cá nhân";
}

button.addEventListener("click", saveInformation);
deleteBtn.addEventListener("click", deleteProfile);