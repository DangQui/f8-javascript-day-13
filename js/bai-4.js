/*
    Bài 4: Viết hàm createGreeter (greeting) trả về một hàm nhận name và in ra câu chào
*/

console.log("Bài 4:");
function createGreeter(greeting) {
    // Tham số greeting vẫn được lưu nhờ closure
    return function (name) {
        console.log(`${greeting}, ${name}`);
        return `${greeting}, ${name}`;
    };
}

// Xin chào vẫn sẽ được lưu vào greetVi nhờ closure
const greetVi = createGreeter("Xin chào");

// Hello vẫn sẽ được lưu vào greetEn nhờ closure
const greetEn = createGreeter("Hello");

console.log(greetVi); // Kết quả trả về là một hàm
greetVi("An");
greetEn("An");
