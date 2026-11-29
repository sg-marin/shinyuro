let hamMenu = document.getElementById("ham-menu");
let headerContents = document.querySelector(".header-contents");
let hamBtn = document.querySelector(".ham-btn");
let hamCont = document.querySelector(".ham-cont");

hamBtn.addEventListener("click", function () {
  headerContents.classList.toggle("position-static");
  hamMenu.classList.toggle("open");
  hamCont = classList.toggle("hidden");
});

let inPageLink = document.querySelectorAll("#in-page-link");

inPageLink.forEach(function (pageLink) {
  pageLink.addEventListener("click", function () {
    headerContents.classList.remove("position-static");
    hamMenu.classList.remove("open");
    hamCont = classList.remove("hidden");
  });
});
