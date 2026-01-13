const section = document.querySelector(".projects");
const projects = Array.from(document.querySelectorAll(".project"));

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function update() {
  if (!section || projects.length === 0) return;

  const rect = section.getBoundingClientRect();
  const vh = window.innerHeight;

  // 修正ポイント：
  // セクションのトップが画面の一番上に着いてから(rect.top = 0)、
  // セクションが完全に通り過ぎるまで(rect.height - vh)の進捗を 0〜1 で計算します。
  const totalScrollDistance = rect.height - vh;
  const currentScroll = -rect.top;
  
  const progress = clamp(currentScroll / totalScrollDistance, 0, 1);

  // 進捗(0〜1)を作品の数(3つ)で割って、現在のインデックス(0, 1, 2)を決定
  const idx = clamp(Math.floor(progress * projects.length), 0, projects.length - 1);

  projects.forEach((el, i) => {
    if (i === idx) {
      el.classList.add("is-active");
    } else {
      el.classList.remove("is-active");
    }
  });
}

window.addEventListener("scroll", update, { passive: true });
window.addEventListener("resize", update);
update(); // 初回読み込み時にも実行