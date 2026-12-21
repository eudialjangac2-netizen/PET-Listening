/* Đăng nhập bằng MÃ HS — tra tên trong tab "MÃ HS" của Sheet kết quả */
function normalizeStudentCode(v) {
  return String(v || "").replace(/\s+/g, "").toUpperCase();
}

// Trả về họ tên; "" nếu mã không có trong danh sách; báo lỗi nếu không tra được
async function lookupStudentName(code) {
  const res = await fetch(SHEET_WEBHOOK_URL + "?action=student&code=" + encodeURIComponent(code));
  const data = await res.json();
  if (!data.ok) throw new Error(data.error || "lookup failed");
  return data.name || "";
}

const HS_NOT_FOUND = "❌ Mã học sinh không có trong danh sách. Kiểm tra lại hoặc hỏi giáo viên.";
const HS_NO_CONNECT = "⚠️ Chưa tra được mã học sinh. Kiểm tra mạng rồi thử lại.";
