/*
    Bài 1: Viết hàm calculate(a, b, callback) nhận vào 2 số và 1 hàm callback, thực hiện phép tính callback quy định
*/

console.log("Bài 1:");
function add(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

function calculate(a, b, callback) {
    if (typeof a !== "number" || typeof b !== "number") {
        console.log("a hoặc b không phải kiểu số!");
    } else {
        console.log(callback(a, b));
        return callback(a, b);
    }
}

calculate(3, 4, add);
calculate(3, 4, multiply);
