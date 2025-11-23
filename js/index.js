import { getQunatity } from "./lib.js";

let userData = JSON.parse(localStorage.getItem("userData"));

let navbar_container = document.getElementById("nav");

let getqun = getQunatity();

// o registration page
// o my account page
// o about us page
// o contact us page
// o product or game page
// o categories page

let options = [
  "Account",
  "About",
  "Contact",
  "Products",
  "Cart",
  "Categories",
  "Register",
];
let options_icons = [
  "fa-solid fa-user",
  "fa-solid fa-address-card",
  "fa-solid fa-address-book",
  "fa-solid fa-bag-shopping",
  "fa-solid fa-cart-shopping",
  "fa-solid fa-table-list",
  "fa-solid fa-arrow-right-to-bracket",
];

//<i class="fa-solid fa-cart-shopping"></i> cart
// <i class="fa-solid fa-user"></i> profile
// <i class="fa-solid fa-address-card"></i> about
// <i class="fa-solid fa-address-book"></i> contact
// <i class="fa-solid fa-bag-shopping"></i> products
// <i class="fa-solid fa-table-list"></i> categories
// <i class="fa-solid fa-arrow-right-to-bracket"></i> register

let logo = "../pages/assets/—Pngtree—game logo neon sign creator_5974740.png";

var link = document.querySelector("link[rel~='icon']");
if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
}
link.href = logo;

let page = document.querySelector(".page");

function createNavBar() {
  navbar_container.className = "opened";
  page.classList.add("isOpend");

  let logoDiv = document.createElement("div");
  logoDiv.className = "logo-div";
  let icon = document.createElement("i");
  icon.className = "fa-solid fa-circle-xmark menu";

  let rightsContent = document.createElement("p");
  rightsContent.className = "rights";
  rightsContent.textContent = "© E-SHOP 2025. All rights reserved.";

  let logoImg = document.createElement("img");
  logoImg.className = "logo";
  logoImg.src = logo;

  logoImg.addEventListener("click", () => {
    window.location.href = "/pages/index.html";
  });

  logoDiv.appendChild(logoImg);
  logoDiv.appendChild(icon);

  let linksList = document.createElement("ul");
  linksList.className = "list";

  for (let el of options) {
    let links = document.createElement("a");

    links.href = "/pages" + "/" + el.toLowerCase() + ".html";
    links.textContent = el;
    links.className = "link";
    if (links.textContent === "Cart") {
      let qunatity = document.createElement("span");
      qunatity.className = "quan-acc";
      qunatity.textContent = getqun;
      links.appendChild(qunatity);
    }
    linksList.appendChild(links);
  }
  let currentPage = window.location.pathname.split("/").pop();

  let a = linksList.querySelectorAll(".link");
  for (let i = 0; i < a.length; i++) {
    let ic = document.createElement("i");
    ic.className = options_icons[i];
    a.item(i).prepend(ic);
    if (a[i].href.includes(currentPage)) {
      a[i].classList.add("active");
    }
  }

  if (userData) {
    let specificLink = [...linksList.querySelectorAll(".link")].find(
      (el) => el.href.split("/").pop() === "register.html"
    );
    specificLink.innerHTML =
      '<i class="fa-solid fa-right-from-bracket"></i> Logout';
    specificLink.addEventListener("click", () => {
      localStorage.clear();
    });
  }

  navbar_container.appendChild(logoDiv);
  navbar_container.appendChild(linksList);
  navbar_container.appendChild(rightsContent);

  let menu = document.querySelector(".menu");
  // <i class="fa-solid fa-bars"></i> - Menu Icon

  menu.addEventListener("click", () => {
    menu.classList.toggle("fa-bars");
    menu.classList.toggle("fa-circle-xmark");
    navbar_container.classList.toggle("opened");
    page.classList.toggle("isOpend");
  });
}

createNavBar();
