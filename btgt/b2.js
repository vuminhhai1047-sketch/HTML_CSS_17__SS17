let count = localStorage.getItem("visitCount");
let pass = document.getElementById("passer");

let display = () => {

    if (count === null ) {
        count = 1;
    } else {
        count++;
    }

    localStorage.setItem("visitCount", count);
    let d = localStorage.getItem("visitCount");
    pass.innerHTML = `
    <p>Bạn đã truy cập trang ${d} lần </p>
    `
}

display();