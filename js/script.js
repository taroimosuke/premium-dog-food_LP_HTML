const questions = document.querySelectorAll(".qa__box-question");  // 質問ボタン

questions.forEach((question) => {
  question.addEventListener("click", () => {                   // クリックした時
    const box = question.closest(".qa__box");                  // 親の箱
    const isOpen = box.classList.toggle("is-open");            // 付け外し
    question.setAttribute("aria-expanded", isOpen);            // 状態を反映
  });
});

const drawerIcon = document.querySelector("#js-drawer-icon");
const drawerMenu = document.querySelector("#js-drawer-menu");

// ボタンを押すたびに開閉
drawerIcon.addEventListener("click", () => {
  const isOpen = drawerMenu.classList.toggle("is-open");
  drawerIcon.classList.toggle("is-open", isOpen);
  drawerIcon.setAttribute("aria-expanded", isOpen);
});

// メニュー内のリンクを押したら閉じる
drawerMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    drawerMenu.classList.remove("is-open");
    drawerIcon.classList.remove("is-open");
    drawerIcon.setAttribute("aria-expanded", "false");
  });
});

const pagetop = document.querySelector(".js-pagetop");

// 300px以上スクロールしたら表示
window.addEventListener("scroll", () => {
  pagetop.classList.toggle("is-show", window.scrollY > 300);
});

// クリックでなめらかに一番上へ
pagetop.addEventListener("click", (e) => {
  e.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});