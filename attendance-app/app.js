const pages = document.querySelectorAll(".page");
const navItems = document.querySelectorAll(".nav-item");
const liveTime = document.querySelector("#live-time");
const weekday = document.querySelector("#weekday");
const fullDate = document.querySelector("#full-date");
const wifiToggle = document.querySelector("#wifi-toggle");
const wifiStatus = document.querySelector("#wifi-status");
const clockButton = document.querySelector("#clock-button");
const clockAction = document.querySelector("#clock-action");
const clockHint = document.querySelector("#clock-hint");
const inTime = document.querySelector("#in-time");
const outTime = document.querySelector("#out-time");
const inTag = document.querySelector("#in-tag");
const outTag = document.querySelector("#out-tag");
const dayStatus = document.querySelector("#day-status");
const track = document.querySelector(".record-track span");
const dots = document.querySelectorAll(".record-dot");
const toast = document.querySelector("#toast");

const savedRecord = JSON.parse(localStorage.getItem("attendance-record") || "{}");
const state = {
  wifiConnected: true,
  checkIn: savedRecord.checkIn || null,
  checkOut: savedRecord.checkOut || null,
  checkInStatus: savedRecord.checkInStatus || null,
  checkOutStatus: savedRecord.checkOutStatus || null
};

function formatClock(date) {
  return date.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", hour12: false });
}

function updateTime() {
  const now = new Date();
  liveTime.textContent = formatClock(now);
  weekday.textContent = new Intl.DateTimeFormat("zh-CN", { weekday: "long" }).format(now);
  fullDate.textContent = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function statusTag(element, text, type) {
  element.textContent = text;
  element.className = `mini-pill ${type || ""}`.trim();
}

function renderRecord() {
  inTime.textContent = state.checkIn || "--:--";
  outTime.textContent = state.checkOut || "--:--";

  if (state.checkIn) {
    statusTag(inTag, state.checkInStatus === "late" ? "补卡" : "正常", state.checkInStatus === "late" ? "late" : "done");
    dots[0].classList.add("active");
    dots[1].classList.add("active");
    track.style.height = state.checkOut ? "100%" : "50%";
  } else {
    statusTag(inTag, "待打卡");
    dots[0].classList.add("active");
    dots[1].classList.remove("active");
    track.style.height = "0";
  }

  if (state.checkOut) {
    statusTag(outTag, state.checkOutStatus === "early" ? "早退" : "正常", state.checkOutStatus === "early" ? "late" : "done");
    clockButton.disabled = true;
    clockAction.textContent = "今日打卡已完成";
    clockHint.textContent = "辛苦了，明天见";
  } else if (state.checkIn) {
    statusTag(outTag, "待打卡");
    clockButton.disabled = !state.wifiConnected;
    clockAction.textContent = "下班打卡";
    clockHint.textContent = state.wifiConnected ? "18:00 后退签为正常" : "请先连接公司 WiFi";
  } else {
    clockButton.disabled = !state.wifiConnected;
    clockAction.textContent = "上班打卡";
    clockHint.textContent = state.wifiConnected ? "仅限公司 WiFi 范围内" : "请先连接公司 WiFi";
  }

  const hasIssue = state.checkInStatus === "late" || state.checkOutStatus === "early";
  dayStatus.textContent = state.checkOut ? (hasIssue ? "异常" : "正常") : "进行中";
  dayStatus.className = `status-pill ${hasIssue ? "warning" : "normal"}`;
}

function saveRecord() {
  localStorage.setItem("attendance-record", JSON.stringify({
    checkIn: state.checkIn,
    checkOut: state.checkOut,
    checkInStatus: state.checkInStatus,
    checkOutStatus: state.checkOutStatus
  }));
}

wifiToggle.addEventListener("click", () => {
  state.wifiConnected = !state.wifiConnected;
  wifiToggle.classList.toggle("on", state.wifiConnected);
  wifiStatus.textContent = state.wifiConnected ? "已连接公司 WiFi" : "未连接公司 WiFi";
  renderRecord();
  showToast(state.wifiConnected ? "已连接 Aster_Office" : "公司 WiFi 已断开");
});

clockButton.addEventListener("click", () => {
  if (!state.wifiConnected) {
    showToast("请连接公司 WiFi 后再打卡");
    return;
  }

  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const time = formatClock(now);

  if (!state.checkIn) {
    state.checkIn = time;
    state.checkInStatus = minutes <= 540 ? "normal" : "late";
    showToast(state.checkInStatus === "late" ? `已记录 ${time}，请提交补卡` : `上班打卡成功 · ${time}`);
  } else if (!state.checkOut) {
    state.checkOut = time;
    state.checkOutStatus = minutes >= 1080 ? "normal" : "early";
    showToast(state.checkOutStatus === "early" ? `已记录 ${time}，本次为早退` : `下班打卡成功 · ${time}`);
  }

  saveRecord();
  renderRecord();
});

function showPage(target, smooth = true) {
  const validTarget = [...pages].some((page) => page.id === target) ? target : "clock-page";
  pages.forEach((page) => page.classList.toggle("active", page.id === validTarget));
  navItems.forEach((nav) => nav.classList.toggle("active", nav.dataset.target === validTarget));
  document.querySelector(".app-shell").scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
  window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
}

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    history.replaceState(null, "", `#${item.dataset.target}`);
    showPage(item.dataset.target);
  });
});

window.addEventListener("hashchange", () => showPage(location.hash.slice(1)));

const attendance = {
  1: "present", 2: "present", 3: "present", 4: "present", 5: "present",
  8: "present", 9: "late", 10: "present", 11: "present", 12: "present",
  15: "present", 16: "present", 17: "missing", 18: "present", 19: "present",
  22: "present", 23: "present", 24: "late", 25: "present", 26: "present"
};

function buildCalendar() {
  const grid = document.querySelector("#calendar-grid");
  const previousMonthDays = [25, 26, 27, 28, 29, 30, 31];
  previousMonthDays.forEach((day) => {
    grid.insertAdjacentHTML("beforeend", `<div class="calendar-day muted"><span>${day}</span></div>`);
  });

  for (let day = 1; day <= 30; day += 1) {
    const weekdayIndex = (day + 6) % 7;
    const weekend = weekdayIndex >= 5;
    const status = attendance[day] || "";
    const todayClass = day === 25 ? "today" : "";
    grid.insertAdjacentHTML(
      "beforeend",
      `<div class="calendar-day ${weekend ? "weekend" : ""} ${status} ${todayClass}" aria-label="6月${day}日${status ? `，${status}` : ""}">
        <span>${day}</span>${status ? "<i></i>" : ""}
      </div>`
    );
  }

  [1, 2, 3, 4, 5].forEach((day) => {
    grid.insertAdjacentHTML("beforeend", `<div class="calendar-day muted"><span>${day}</span></div>`);
  });
}

document.querySelector(".logout-button").addEventListener("click", () => {
  showToast("演示模式：已保留当前登录状态");
});

document.querySelectorAll(".settings-card button").forEach((button) => {
  button.addEventListener("click", () => showToast(`${button.textContent.trim()}功能即将开放`));
});

buildCalendar();
updateTime();
renderRecord();
showPage(location.hash.slice(1), false);
setInterval(updateTime, 1000);
