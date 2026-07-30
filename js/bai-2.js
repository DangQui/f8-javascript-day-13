/*
    Bài 2: Viết hàm createCounter() trả về một hàm, mỗi lần gọi hàm đó thì số đếm tăng lên 1
*/

console.log("Bài 2:");
function createCounter() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

const counter = createCounter();
counter();
counter();
counter();
