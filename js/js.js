// =========================
// FEATHER ICON
// =========================
feather.replace();

// =========================
// ELEMENT
// =========================
const loginPage =
document.getElementById("loginPage");

const dashboard =
document.getElementById("dashboard");

const loginBtn =
document.getElementById("loginBtn");

const btnText =
document.getElementById("btnText");

const loader =
document.querySelector(".loader");

const errorMessage =
document.getElementById("errorMessage");

const togglePassword =
document.getElementById("togglePassword");

const passwordInput =
document.getElementById("password");

const sidebar =
document.getElementById("sidebar");

const menuBtn =
document.getElementById("menuBtn");

// =========================
// LOGIN
// =========================
loginBtn.addEventListener("click", login);

function login(){

  const username =
  document.getElementById("username")
  .value.trim();

  const password =
  document.getElementById("password")
  .value.trim();

  // RESET ERROR
  errorMessage.innerText = "";

  // VALIDASI KOSONG
  if(username === "" || password === ""){

    errorMessage.innerText =
    "Semua field wajib diisi";

    return;
  }

  // LOADING
  btnText.classList.add("hidden");
  loader.classList.remove("hidden");

  setTimeout(() => {

    // LOGIN SUCCESS
    if(
      username === "cahayaterra" &&
      password === "fransganteng123"
    ){

      sessionStorage
      .setItem("login","true");

      loginPage.classList.add("hidden");

      dashboard.classList.remove("hidden");

      showSection("home");

    } else {

      errorMessage.innerText =
      "Username atau password salah";

    }

    btnText.classList.remove("hidden");
    loader.classList.add("hidden");

  },1500);

}

// =========================
// AUTO LOGIN
// =========================
window.onload = () => {

  const isLogin =
  sessionStorage.getItem("login");

  if(isLogin === "true"){

    loginPage.classList.add("hidden");

    dashboard.classList.remove("hidden");

    showSection("home");

  }

  loadCalendar();

};

// =========================
// LOGOUT
// =========================
document
.getElementById("logoutBtn")
.addEventListener("click", () => {

  sessionStorage.removeItem("login");

  location.reload();

});

// =========================
// SHOW PASSWORD
// =========================
togglePassword.addEventListener("click", () => {

  if(passwordInput.type === "password"){

    passwordInput.type = "text";

  } else {

    passwordInput.type = "password";

  }

});

// =========================
// SIDEBAR MOBILE
// =========================
menuBtn.addEventListener("click",(e)=>{

  e.preventDefault();

  sidebar.classList.toggle("active");

});

// =========================
// SECTION
// =========================
const navLinks =
document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

  link.addEventListener("click",(e)=>{

    e.preventDefault();

    // REMOVE ACTIVE
    navLinks.forEach(item => {
      item.classList.remove("active");
    });

    // ACTIVE
    link.classList.add("active");

    // SECTION
    const section =
    link.dataset.section;

    showSection(section);

  });

});

function showSection(section){

  const sections =
  document.querySelectorAll(".section");

  sections.forEach(sec => {

    sec.classList.add("hidden");

  });

  document
  .getElementById(`${section}Section`)
  .classList.remove("hidden");

  // CLOSE MOBILE
  if(window.innerWidth <= 768){

    sidebar.classList.remove("active");

  }

}

// =========================
// THEME
// ========================
// =========================
// THEME SYSTEM
// =========================
// =========================
// THEME SYSTEM
// =========================
const themeToggle =
document.getElementById("themeToggle");

// DEFAULT
let currentTheme =
localStorage.getItem("theme") || "dark";

// APPLY AWAL
applyTheme(currentTheme);

// CLICK
themeToggle.onclick = () => {

  currentTheme =
  currentTheme === "dark"
  ? "light"
  : "dark";

  applyTheme(currentTheme);

};

// FUNCTION
function applyTheme(theme){

  // RESET
  document.body.classList.remove(
    "dark",
    "light"
  );

  // ADD
  document.body.classList.add(theme);

  // SAVE
  localStorage.setItem(
    "theme",
    theme
  );

  // UPDATE ICON
  const icon =
  theme === "dark"
  ? "sun"
  : "moon";

  themeToggle.innerHTML =
  `<i data-feather="${icon}"></i>`;

  feather.replace();

}
// =========================
// CALENDAR SYSTEM
// =========================

// ELEMENT
const calendar =
document.getElementById("calendar");

const monthTitle =
document.getElementById("monthTitle");

const prevMonthBtn =
document.getElementById("prevMonth");

const nextMonthBtn =
document.getElementById("nextMonth");

// DATE
let currentDate =
new Date();


// =========================
// LOAD CALENDAR
// =========================
async function loadCalendar(){

  if(!calendar) return;

  // LOADING
  calendar.innerHTML = `
    <div class="loading">
      Loading Calendar...
    </div>
  `;

  try{

    // APPS SCRIPT URL
    const url =
    "https://script.google.com/macros/s/AKfycbycTZzko89GdVZXUzlmCFWgcisKS0A4OP4_AWieJjJ3XkAy3_PduYYiNBe8UrdQ4QT8/exec";

    // FETCH DATA
    const response =
    await fetch(url);

    const events =
    await response.json();

    // RENDER
    renderCalendar(events);

  }catch(error){

    console.log(error);

    calendar.innerHTML = `
      <p style="color:red;">
        Gagal memuat kalender
      </p>
    `;

  }

}


// =========================
// RENDER CALENDAR
// =========================
function renderCalendar(events){

  calendar.innerHTML = "";

  // DATE
  const year =
  currentDate.getFullYear();

  const month =
  currentDate.getMonth();

  // MONTH NAME
  const monthNames = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember"
  ];

  monthTitle.innerText =
  `${monthNames[month]} ${year}`;

  // TOTAL DAY
  const firstDay =
  new Date(year, month, 1).getDay();

  const totalDays =
  new Date(year, month + 1, 0).getDate();

  // EMPTY BOX
  for(let i = 0; i < firstDay; i++){

    calendar.innerHTML += `
      <div class="empty"></div>
    `;

  }

  // DAY LOOP
  for(let d = 1; d <= totalDays; d++){

    let eventHTML = "";

    // EVENT LOOP
    events.forEach(ev => {

      const evDate =
      new Date(ev.date);

      if(

        evDate.getDate() === d &&
        evDate.getMonth() === month &&
        evDate.getFullYear() === year

      ){

        eventHTML += `

          <div class="event-item">

            <b>${ev.title}</b>

            <br>

            <small>${ev.time}</small>

          </div>

        `;

      }

    });

    // DAY BOX
    calendar.innerHTML += `

      <div class="day">

        <div class="day-number">
          ${d}
        </div>

        ${eventHTML}

      </div>

    `;

  }

}


// =========================
// NEXT MONTH
// =========================
nextMonthBtn.addEventListener(
  "click",
  () => {

    currentDate.setMonth(
      currentDate.getMonth() + 1
    );

    loadCalendar();

  }
);


// =========================
// PREV MONTH
// =========================
prevMonthBtn.addEventListener(
  "click",
  () => {

    currentDate.setMonth(
      currentDate.getMonth() - 1
    );

    loadCalendar();

  }
);


// =========================
// AUTO LOAD
// =========================
loadCalendar();
