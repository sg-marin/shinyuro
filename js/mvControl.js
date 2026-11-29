let products = document.getElementById("products");
let concept = document.getElementById("concept");

window.addEventListener("scroll", function () {
  let scrollY = window.scrollY; // ユーザーのスクロール量を取得
  let windowH = window.innerHeight; // 画面の高さを取得

  let rect = products.getBoundingClientRect().top + scrollY;

  if (scrollY > rect - windowH + windowH / 3) {
    concept.classList.add("hide-mv");
  } else {
    concept.classList.remove("hide-mv");
  }
});
