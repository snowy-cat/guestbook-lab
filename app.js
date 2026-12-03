// ===== 1) ตั้งค่าการเชื่อชื่มต่อ Supabase =====
// นํา ค่าจาก Supabase (ปุ่มปุ่ Connect) มาใส่แส่ ทนค่าตัวอย่าย่ ง
const SUPABASE_URL = 'https://vkndggtrfhwhoftyszjx.supabase.co';
const SUPABASE_KEY = 'sb_publishable_MAAl_0wY9UGlur3lEY3pyw_Lu75h3mG';
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
// ===== 2) อ้างอิงองค์ประกอบในหน้าน้เว็บ =====
const form = document.getElementById('message-form');
const nameInput = document.getElementById('name');
const messageInput = document.getElementById('message');
const submitBtn = document.getElementById('submit-btn');
const statusText = document.getElementById('status');
const list = document.getElementById('message-list');
// แสดงข้อข้ ความแจ้งเตือนในรายการ (เช่นช่ "ยังยัไม่มีม่ ข้มีอข้ ความ")
function showNotice(text) {
list.innerHTML = '';

const li = document.createElement('li');
li.className = 'notice';
li.textContent = text;
list.append(li);
}
// ===== 3) อ่านข้อข้ ความจากฐานข้อข้ มูลมู (READ) =====
async function loadMessages() {
const { data, error } = await db
.from('messages')
.select('*')
.order('created_at', { ascending: false });
if (error) {
console.error(error);
showNotice('โหลดข้อมูลไม่สําเร็จ: ' + error.message);
return;
}
if (data.length === 0) {
showNotice('ยังไม่มีข้อความมาเป็นคนแรกกันเถอะ!');
return;
}
list.innerHTML = '';
for (const row of data) {
const li = document.createElement('li');
const who = document.createElement('strong');
const time = document.createElement('time');
const text = document.createElement('p');
who.textContent = row.name;
time.textContent = new Date(row.created_at).toLocaleString('th-TH');
text.textContent = row.message;
li.append(who, time, text);
list.append(li);
}
}
// ===== 4) เพิ่มพิ่ ข้อข้ ความลงฐานข้อข้ มูลมู (CREATE) =====
async function addMessage(event) {
event.preventDefault(); // ไม่ใม่ ห้หห้ น้าน้เว็บรีโรีหลดเอง
const name = nameInput.value.trim();
const message = messageInput.value.trim();
if (!name || !message) {
statusText.textContent = 'กรุณากรอกชื่อและข้อความ';
return;
}
submitBtn.disabled = true;
statusText.textContent = 'กําลังบันทึก...';
const { error } = await db
.from('messages')
.insert({ name: name, message: message });

submitBtn.disabled = false;
if (error) {
console.error(error);
statusText.textContent = 'บันทึกไม่สําเร็จ : ' + error.message;
return;
}
statusText.textContent = 'บันทึกเรียบร้อยขอบคุณที่ฝากข้อความ!';
form.reset();
loadMessages();
}
// ===== 5) เริ่มริ่ทํา งานเมื่อมื่ เปิดปิหน้าน้เว็บ =====
form.addEventListener('submit', addMessage);
loadMessages();