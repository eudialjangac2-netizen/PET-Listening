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

// Mã học sinh có dạng C + 6 số + 2 chữ (vd C260159DT). Không đúng dạng này => coi là đăng nhập giáo viên.
function looksLikeStudentCode(v) { return /^C\d{6}[A-Z]{2}$/.test(normalizeStudentCode(v)); }

// Giáo viên: tra tab "Mã GV" ở phía Apps Script (mật khẩu KHÔNG nằm trong code của repo).
// Trả về {name, classes:[...]} nếu đúng; null nếu sai; throw nếu không kết nối được.
async function lookupTeacher(code, pass) {
  const url = SHEET_WEBHOOK_URL + "?action=teacher&code=" + encodeURIComponent(String(code || "").trim().toLowerCase()) +
              "&pass=" + encodeURIComponent(String(pass || "").trim());
  const res = await fetch(url);
  const data = await res.json();
  if (!data.ok) throw new Error(data.error || "lookup failed");
  return data.name ? { name: data.name, classes: data.classes || [] } : null;
}

const GV_WRONG = "❌ Mã hoặc mật khẩu giáo viên không đúng.";
