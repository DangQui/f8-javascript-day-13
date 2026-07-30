/*
    Bài 5: Viết hàm fetchDataMock(id, callback) mô phỏng gọi API (dùng setTimeout để giả lập độ trễ). Nếu id là số dương thì callback trả về dữ liệu (chuỗi), nếu không thì trả về lỗi — theo chuẩn error-first callback: callback(error, data).

    Gợi ý: khi thành công thì gọi callback(null, "some data"), khi lỗi thì gọi callback("Invalid id", null) — không cần dùng object hay Error, dùng chuỗi (string) và null là đủ.

    Yêu cầu thêm: gọi fetchDataMock 3 lần liên tiếp với độ trễ ngẫu nhiên, đảm bảo mỗi lần gọi log ra đúng dữ liệu tương ứng của nó (không bị lẫn lộn giữa các lần gọi).
*/

setTimeout(() => {
    console.log("Bài 5:");
}, 1000);

let count = 0;

function fetchDataMock(id, callback) {
    count++;
    let delay;

    if (count === 1) {
        delay = 1000;
    } else if (count === 2) {
        delay = 3000;
    } else {
        delay = 2000;
    }

    setTimeout(() => {
        if (id > 0) {
            callback(null, `Dữ liệu của id = ${id}`);
        } else {
            callback(`Invalid ${id}`, null);
        }
    }, delay);
}

fetchDataMock(1, (error, data) => {
    if (error) return console.log(error);
    console.log(data);
});

fetchDataMock(2, (error, data) => {
    if (error) return console.log(error);
    console.log(data);
});

fetchDataMock(3, (error, data) => {
    if (error) return console.log(error);
    console.log(data);
});
