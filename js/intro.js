const target = document.getElementById("typeTarget");
const intro = document.getElementById("intro");

const text = "Erena Portfolio";
const totalMs = 4000;
const intervalMs = Math.max(30, Math.floor(totalMs / text.length));

let i = 0;

function type() {
  target.textContent = text.slice(0, i);
  i++;

  if (i <= text.length) {
    setTimeout(type, intervalMs);
  } else {

    // ★ 打ち終わったらフェードアウト開始
    setTimeout(() => {
            // フェードアウト直前
      sessionStorage.setItem("fadeInWorks", "1");
      intro.classList.add("fade-out");

      // ★ フェード完了後に次のページへ
      setTimeout(() => {
        window.location.href = "works.html";
      }, 1000); // ← CSSの animation 1s と合わせる
    }, 500); // 打ち終わって少し余韻
  }
}

// フォント読み込み後にタイピング開始（チラつき防止）
document.fonts.ready.then(type);
