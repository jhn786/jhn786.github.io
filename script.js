// 1. 다크 / 라이트 모드 전환
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

themeToggle.addEventListener("click", () => {
  body.classList.toggle("light-mode");
  const isLight = body.classList.contains("light-mode");
  themeToggle.textContent = isLight ? "🌙 Dark" : "☀️ Light";
});

// 2. 스크롤 등장 애니메이션 & 스킬 바 채우기
const reveals = document.querySelectorAll(".reveal");
const skillFills = document.querySelectorAll(".fill");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        // skills 섹션이 보이면 게이지 바 채우기
        if (entry.target.id === "skills") {
          skillFills.forEach((bar) => {
            bar.style.width = bar.dataset.width;
          });
        }
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((section) => observer.observe(section));

// 3. 이메일 클립보드 복사
const copyEmailBtn = document.getElementById("copyEmailBtn");
const copyMsg = document.getElementById("copyMsg");

copyEmailBtn.addEventListener("click", async () => {
  const email = copyEmailBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyMsg.textContent = `이메일(${email})이 복사되었습니다!`;
  } catch {
    copyMsg.textContent = `이메일: ${email}`;
  }
  setTimeout(() => {
    copyMsg.textContent = "";
  }, 3000);
});