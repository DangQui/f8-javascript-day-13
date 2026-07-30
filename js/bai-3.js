/*
    Bài 3: Viết hàm repeatTimes(n, callback) gội hàm callback liên tiếp n lần, mỗi lần truyền vào một số thứ tự (index) bắt đầu từ 0
*/

console.log("Bài 3:");

function repeatTimes(n, callBack) {
    for (let i = 0; i < n; i++) {
        callBack(i);
    }
}

repeatTimes(5, (index) => {
    console.log(`Lần thứ ${index}`);
});
