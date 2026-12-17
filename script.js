const themeToggle = document.getElementById("themeToggle");
const body = document.body;

themeToggle.addEventListener("click", () => {
  const isLight = body.classList.toggle("light-mode");
  themeToggle.textContent = isLight ? "🌙 다크 모드" : "☀️ 라이트 모드";
  themeToggle.setAttribute("aria-pressed", String(isLight));
});

const reveals = document.querySelectorAll(".reveal");
const skillFills = document.querySelectorAll(".fill");

const revealSection = (section) => {
  section.classList.add("visible");

  if (section.id === "skills") {
    skillFills.forEach((bar) => {
      if (bar.dataset.width) {
        bar.style.width = bar.dataset.width;
      }
    });
  }
};

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealSection(entry.target);
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((section) => observer.observe(section));
} else {
  reveals.forEach(revealSection);
}

const copyEmailBtn = document.getElementById("copyEmailBtn");
const copyMsg = document.getElementById("copyMsg");
let copyMessageTimer;

copyEmailBtn.addEventListener("click", async () => {
  const email = copyEmailBtn.dataset.email;

  try {
    await navigator.clipboard.writeText(email);
    copyMsg.textContent = `이메일(${email})이 복사되었습니다!`;
  } catch {
    copyMsg.textContent = `복사할 수 없습니다. 이메일 주소: ${email}`;
  }

  window.clearTimeout(copyMessageTimer);
  copyMessageTimer = window.setTimeout(() => {
    copyMsg.textContent = "";
  }, 3000);
});
