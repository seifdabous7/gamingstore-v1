import { readCategories } from "./lib.js";
let homePage = document.querySelector(".home-page");

let imgSrc = "../pages/assets/0mLnovQZ.jpg";
let logoImg = "../pages/assets/—Pngtree—game logo neon sign creator_5974740.png"
function createHomePage$DOM$() {
  let ad_container = document.createElement("div");
  ad_container.className = "ad-container";
  let  imgForLogo = document.createElement("img")
  imgForLogo.className = "img-for-logo"
  imgForLogo.src = logoImg

  let ad_img = document.createElement("img");
  ad_img.className = "ad-img";
  ad_img.src = imgSrc;

  let ShopBtn = document.createElement("button");
  ShopBtn.className = "shop-btn";
  ShopBtn.textContent = "View Games";
  ShopBtn.addEventListener("click", () => {
     window.location.href = "/pages/products.html"
  })
  let textContainer = document.createElement("div");
  textContainer.className = "text-container";
/////
  let TiTle = document.createElement("h2");
  TiTle.className = "Title";
  TiTle.textContent = "Gamer's Galaxy";
 //////

  let textAd = document.createElement("h3");
  textAd.className = "text-add";
  textAd.textContent =
    "A place where recreational games are stored. Game larder: a building where game carcasses are stored. A Video game retailer. A hobby shop.";
///


  textContainer.appendChild(TiTle);
  textContainer.appendChild(textAd);
  textContainer.appendChild(imgForLogo)

  let illousion = document.createElement("div");
  illousion.className = "illousion";
  illousion.appendChild(ad_img);
  ad_container.appendChild(textContainer);
  ad_container.appendChild(ShopBtn);
  illousion.appendChild(ad_container);
  homePage.appendChild(illousion);
}

async function createCategoryViewer() {
  const categories = await readCategories();
  let catDiv = document.createElement("div");
  catDiv.className = "category-list";

  for (let cat of categories) {
    let cat_circle = document.createElement("button");
    cat_circle.className = "cat-circle";
    cat_circle.innerHTML = '<i class="fa-solid fa-gamepad"></i> ' + cat;
    catDiv.appendChild(cat_circle);
  }

  catDiv.querySelectorAll(".cat-circle").forEach((cat) => {
    cat.addEventListener("click", () => doThis(cat.textContent));
  });

  homePage.appendChild(catDiv);

  console.log(categories);
}

function doThis(cat) {
  let text = cat;
  window.location.href = `/pages/products.html?cat=${text}`;
}

window.addEventListener("DOMContentLoaded", () => {
  createHomePage$DOM$();
  createCategoryViewer();
});
