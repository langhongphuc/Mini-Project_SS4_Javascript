const admin = "admin";
const onetwothreefourfive = "12345";

let count = 0;
let logIn = false;

while (count < 3) {
    let userName = prompt("Nhập tài khoản:");
    let passWord = prompt("Nhập mật khẩu:");

    if (userName !== admin) {
        alert("Sai tài khoản");
    } else if (passWord !== onetwothreefourfive) {
        alert("Sai mật khẩu");
    } else {
        alert("Đăng nhập thành công");
        logIn = true;
        break;
    }

    count++;
}

if (logIn === false) {
    alert("Tài khoản đã bị khóa");
} else {
    let choice;
    do {
        alert(
            "1. Phân loại mã số sách\n" +
            "2. Thiết kế bản đồ kho sách\n" +
            "3. Dự toán phí bảo trì sách\n" +
            "4. Tìm mã số sách may mắn\n" +
            "5. Thoát"
        );

        choice = Number(prompt("Nhập chức năng mà bạn muốn (1 đến 5):"));

        switch (choice) {
            case 1:
                let totalBook = 0;
                let scienceBook = 0;
                let artBook = 0;

                while (true) {
                    let codeBook = Number(prompt("Nhập mã sách (0 để kết thúc):"));
                    if (codeBook === 0) break;

                    totalBook++;
                    if (codeBook % 2 === 0) {
                        scienceBook++;
                    } else {
                        artBook++;
                    }
                }

                alert(
                    "Tổng số mã sách: " + totalBook + "\n" +
                    "Sách khoa học: " + scienceBook + "\n" +
                    "Sách nghệ thuật: " + artBook
                );
                break;

            case 2:
                let rows = Number(prompt("Nhập số hàng:"));
                let cols = Number(prompt("Nhập số cột:"));

                for (let i = 1; i <= rows; i++) {
                    for (let j = 1; j <= cols; j++) {
                        if (i === j) {
                            console.log("[" + i + "-" + j + "] (Kệ ưu tiên)");
                        } else {
                            console.log("[" + i + "-" + j + "]");
                        }
                    }
                }
                break;

            case 3:
                let quantity = Number(prompt("Nhập số lượng sách hiện tại:"));
                let maintenanceFee = Number(prompt("Nhập phí bảo trì gốc cho 1 cuốn:"));
                let year = Number(prompt("Nhập số năm dự toán:"));

                let cost = maintenanceFee;

                for (let time = 1; time <= year; time++) {
                    let totalCost = quantity * cost;
                    console.log("Năm " + time + ": " + totalCost + " đồng");
                    cost = cost * 1.1;
                }
                break;

            case 4:
                let N = Number(prompt("Nhập số giới hạn N:"));
                let check = 0;

                for (let a = 1; a <= N; a++) {
                    if (a % 3 === 0 && a % 5 !== 0) {
                        console.log(a);
                        check++;
                    }
                }

                alert("Tổng số mã may mắn: " + check);
                break;

            case 5:
                alert("Hệ thống đang đăng xuất...");
                break;

            default:
                alert("Lựa chọn không hợp lệ, vui lòng nhập lại!");
        }
    } while (choice !== 5);
}
