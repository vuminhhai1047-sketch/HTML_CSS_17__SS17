// setItem : Tạo key  và value
localStorage.setItem("name","Đạt bé bỏng");

// getItem: Lấy value của key
let nameByLocal = localStorage.getItem("name");
console.log(nameByLocal);

// removeItme : xóa theo key
localStorage.removeItem("name");

// xóa hết : clear
localStorage.clear();

// cách lưu giá trị là mảng hoặc object lên localstorage

let todos = [{id: 0 , name: "Chơi game" , status: true },
            {id: 1 , name: "Xem phim" , status: false },

];

// json.stringify : chuyển mảng hoặc object về dạng json
localStorage.setItem("listTodo" , JSON.stringify(todos));

// json.parse : cuyển json về kiểu dữ liệu mảng hoặc object
let data = JSON.parse(localStorage.getIem("listTodo"));