/*
    Bài 6: Viết một "ngân hàng mini" bằng closure. Hàm createAccount(initialBalance) trả về một hàm duy nhất tên account, hàm này nhận vào action (chuỗi: "deposit", "withdraw", hoặc "balance") và amount (số, không bắt buộc khi xem số dư).

    Số dư (balance) phải là biến private, không thể truy cập trực tiếp từ bên ngoài.

    Yêu cầu thêm: đếm số lần deposit và số lần withdraw đã thực hiện (dùng 2 biến số nguyên trong closure), và cho phép xem qua action = "history":
*/

console.log("Bài 6:");

function createAccount(initialBalance) {
    let balance = initialBalance;
    let depositCount = 0;
    let withdrawCount = 0;

    return function account(action, amount) {
        switch (action) {
            case "deposit":
                balance += amount;
                depositCount++;
                return `Số dư: ${balance}`;

            case "withdraw":
                if (amount > balance) {
                    return "Insufficient Balance";
                }
                balance -= amount;
                withdrawCount++;
                return `Số dư: ${balance}`;

            case "balance":
                return `Số dư: ${balance}`;

            case "history":
                return `Deposits: ${depositCount}, withdraw: ${withdrawCount}`;

            default:
                return "Account không hợp lệ!";
        }
    };
}

const account = createAccount(100000);

account("deposit", 50000);
account("withdraw", 30000);
console.log(account("balance")); // 120000

account("withdraw", 999999); // phải báo lỗi "Insufficient balance", không cho rút âm
console.log(account("history")); // "Deposits: 2, Withdrawals: 2"
