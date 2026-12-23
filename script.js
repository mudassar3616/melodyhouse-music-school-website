// MelodyHouse Music School — sample practice data only.
// feePerLesson is a sample price in PKR for one group lesson.
const courses = [
  { name: "Piano Foundations", level: "beginner", feePerLesson: 1500, note: "Notes, posture and first songs. Sample course." },
  { name: "Acoustic Guitar Basics", level: "beginner", feePerLesson: 1200, note: "Chords, strumming and rhythm. Sample course." },
  { name: "Kids Singing Club", level: "beginner", feePerLesson: 1000, note: "Fun group vocals for ages 5–10. Sample course." },
  { name: "Piano Intermediate", level: "intermediate", feePerLesson: 1800, note: "Scales, reading and expression. Sample course." },
  { name: "Electric Guitar Riffs", level: "intermediate", feePerLesson: 1600, note: "Power chords and lead basics. Sample course." },
  { name: "Violin Intermediate", level: "intermediate", feePerLesson: 1700, note: "Bowing technique and pieces. Sample course." },
  { name: "Advanced Piano Performance", level: "advanced", feePerLesson: 2500, note: "Recital and exam preparation. Sample course." },
  { name: "Drums & Percussion Pro", level: "advanced", feePerLesson: 2000, note: "Grooves, fills and stage skills. Sample course." }
];

const grid = document.getElementById("courseGrid");
const emptyMsg = document.getElementById("courseEmpty");
const searchInput = document.getElementById("courseSearch");
let activeFilter = "all";

function formatPKR(n) { return "PKR " + Math.round(n).toLocaleString("en-PK"); }

function renderCourses() {
  const q = searchInput.value.trim().toLowerCase();
  const visible = courses.filter(c =>
    (activeFilter === "all" || c.level === activeFilter) &&
    c.name.toLowerCase().includes(q)
  );
  grid.innerHTML = visible.map(c => `
    <article class="card">
      <span class="tag">${c.level}</span>
      <h3>${c.name}</h3>
      <p>${c.note}</p>
      <p class="price">${formatPKR(c.feePerLesson)} / lesson</p>
    </article>`).join("");
  emptyMsg.hidden = visible.length > 0;
}

document.getElementById("filterRow").addEventListener("click", e => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  activeFilter = btn.dataset.filter;
  renderCourses();
});
searchInput.addEventListener("input", renderCourses);
renderCourses();

// Monthly fee calculator: lessons/week × ~4 weeks × per-lesson fee × class type.
const feeCourse = document.getElementById("feeCourse");
feeCourse.innerHTML = courses.map(c =>
  `<option value="${c.feePerLesson}">${c.name} — ${formatPKR(c.feePerLesson)}/lesson</option>`).join("");

function updateFee() {
  let total = Number(feeCourse.value)
    * Number(document.getElementById("feeLessons").value)
    * 4
    * Number(document.getElementById("feeType").value);
  if (document.getElementById("feeSibling").checked) total *= 0.9;
  document.getElementById("feeTotal").textContent = formatPKR(total);
}
document.getElementById("feeForm").addEventListener("change", updateFee);
updateFee();

// FAQ accordion
document.querySelectorAll(".faq-q").forEach(btn => {
  btn.addEventListener("click", () => {
    const answer = btn.nextElementSibling;
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    answer.hidden = open;
  });
});

// Trial lesson form validation
document.getElementById("trialForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("trName").value.trim();
  const phone = document.getElementById("trPhone").value.trim();
  const instrument = document.getElementById("trInstrument").value;
  const msg = document.getElementById("trialMsg");
  msg.className = "form-msg";
  if (name.length < 3) { msg.textContent = "Please enter the student name."; msg.classList.add("error"); return; }
  if (!/^0\d{3}-?\d{7}$/.test(phone.replace(/\s/g, ""))) { msg.textContent = "Please enter a valid mobile number like 03XX-XXXXXXX."; msg.classList.add("error"); return; }
  if (!instrument) { msg.textContent = "Please select an instrument."; msg.classList.add("error"); return; }
  msg.textContent = `Thank you, ${name}. Your sample free ${instrument} trial request has been noted (practice form, nothing was sent).`;
  msg.classList.add("success");
  e.target.reset();
});

// Mobile nav
const navToggle = document.getElementById("navToggle");
navToggle.addEventListener("click", () => {
  const nav = document.getElementById("mainNav");
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
