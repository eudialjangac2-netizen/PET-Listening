/* ============================================================
   CẤU HÌNH CHUNG — hiếm khi cần sửa file này
   (khác với các bài tập, vốn nằm riêng từng file trong exercises/)
   ============================================================ */

// Đăng nhập: học sinh dùng tab "MÃ HS", giáo viên dùng tab "Mã GV" của Google Sheet kết quả
// (kiểm tra ở phía Apps Script — không còn mã/mật khẩu nào nằm công khai trong repo).

// Google Apps Script Webhook — toàn bộ kết quả làm bài sẽ được gửi (POST) về đây
const SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbyaIMcaYJpf8Mu7BkLQ6gD9iF7xYSdQ1aiT83tg8m6u2Z2Ziyt_yVOG_vE9GIbplKc8LQ/exec";
