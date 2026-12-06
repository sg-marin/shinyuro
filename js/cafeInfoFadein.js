let cafeContents = document.querySelector(".cafe-contents");
let scrollTargets = document.querySelectorAll(".cafe-scroll-target");

window.addEventListener("scroll", function () {
  let scrollY = window.scrollY;
  let windowH = window.innerHeight;

  let rect = cafeContents.getBoundingClientRect().top + scrollY;

  if (scrollY > rect - windowH + windowH / 3) {
    scrollTargets.forEach(function (target) {
      target.classList.add("fade-in");
    });
  }
});
