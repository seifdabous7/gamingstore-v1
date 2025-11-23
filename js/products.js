import {
  readCategories,
  getProducts,
  createToast,
  CartList,
  favoriteList,
} from "./lib.js";

let productsPage = document.querySelector(".products-page");
let page;
window.addEventListener("DOMContentLoaded", async () => {
  page = 0;
  await getData();
  await readCate();
});

const items = await getProducts(productsPage);

function getUrl() {
  const url = new URL(window.location.href);
  let cat = url.searchParams.get("cat");
  return cat;
}

async function getData() {
  let cat = getUrl();
  const data = await getProducts(productsPage);
  createToast("success", productsPage);
  const realData = cat
    ? await data?.filter((item) =>
        item.genre.toLowerCase().includes(cat.trim().toLowerCase())
      )
    : data;
  console.log(cat);
  createDOM(realData);
}


function createDOM(products) {
  let productsContainer = document.createElement("div");
  productsContainer.className = "products";

  let productsSize = products?.length;

  let search_div = document.createElement("div");
  search_div.className = "search-con";

  let searchBar = document.createElement("input");
  searchBar.type = "search";
  searchBar.placeholder = "Search...";
  searchBar.className = "search";
  console.log("Products: ", products);
  search_div.appendChild(searchBar);
  productsPage.appendChild(search_div);
  renderProducts(products, productsContainer, productsSize);

  let values;
  searchBar.addEventListener("input", (e) => {
    values = e.target.value.trim();
    if (values) {
      let newUrl = "/pages/products.html";
      history.pushState(null, "", newUrl);
      getUrl()
    }
    productsContainer.innerHTML = "";
    const filterd =
      values != ""
        ? products.filter(
            (prod) =>
              prod.title.toLowerCase().includes(values.toLowerCase()) ||
              prod.genre.toLowerCase().includes(values.toLowerCase())
          )
        : products.map((e) => e);

    renderProducts(filterd, productsContainer, productsSize);
  });
}

function increasePages(filterd, productsContainer, productsSize) {
  page += 1;
  renderProducts(filterd, productsContainer, productsSize);
}

function renderProducts(filterd, productsContainer, productsSize) {
  let previewPages = 20;
  let start = page * previewPages;
  let end = start + previewPages;
  let loadMorebtn = document.createElement("button");
  loadMorebtn.className = "load-more";
  loadMorebtn.textContent = "+";

  loadMorebtn.addEventListener("click", () =>
    increasePages(filterd, productsContainer, productsSize)
  );

  let oldLoadBtn = document.querySelector(".load-container");
  if (oldLoadBtn) oldLoadBtn.remove();

  let loadDiv = document.createElement("div");
  loadDiv.className =
    filterd?.length < 20 ? "load-container hide" : "load-container";
  loadDiv.appendChild(loadMorebtn);

  let visibalProducts = [...filterd?.slice(start, end)];
  console.log(visibalProducts);
  for (let i = 0; i < visibalProducts.length; i++) {
    let productCard = document.createElement("div");
    let img = document.createElement("img");
    img.className = "pro-img";

    let infoContainer = document.createElement("div");
    infoContainer.className = "info";

    let title = document.createElement("p");
    title.className = "name";

    let category = document.createElement("p");
    category.className = "category";

    infoContainer.appendChild(title);
    infoContainer.appendChild(category);

    let pricing = document.createElement("div");
    pricing.className = "pricing";

    let price = document.createElement("p");
    price.className = "price";

    let btnAdd = document.createElement("button");
    btnAdd.className = "add-to-cart";
    btnAdd.textContent = "Buy";
    pricing.appendChild(price);
    pricing.appendChild(btnAdd);

    let addToFavorite = document.createElement("button");
    addToFavorite.className = "favoriteBtn";

    let heartIcon = document.createElement("i");
    heartIcon.className = "fa-solid fa-heart";

    let description = document.createElement("p");
    description.className = "description";

    addToFavorite.appendChild(heartIcon);
    infoContainer.appendChild(description);
    productCard.appendChild(addToFavorite);
    productCard.appendChild(img);
    productCard.appendChild(infoContainer);
    productCard.appendChild(pricing);
    productCard.className = "product-card";

    [productCard].map((e) => {
      addToFavorite.addEventListener("click", async () => {
        await favoriteList(e, items);
      });
      btnAdd.addEventListener("click", async () => {
        console.log(items);
        console.log(e);
        await CartList(e, items);
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      });
      return (
        (e.id = visibalProducts[i]?.id),
        (e.querySelector(".pro-img").src = visibalProducts[i]?.thumbnail),
        (e.querySelector(".info").querySelector(".name").textContent =
          visibalProducts[i]?.title),
        (e.querySelector(".info").querySelector(".category").textContent =
          visibalProducts[i]?.genre),
        (e.querySelector(".info").querySelector(".description").textContent =
          visibalProducts[i]?.short_description),
        (e.querySelector(".pricing").querySelector(".price").textContent =
          "Price " + visibalProducts[i]?.id + "$")
      );
    });
    [productCard]?.map((e) => {
      e.querySelector(".pro-img").addEventListener("click", (e) => {
        console.log("parente ", e.target.parentElement);
        console.log("target ", e.target);
        window.location.href = `/pages/productpage.html?id=${e.target.parentElement.id}`;
      });
    });

    productsContainer.appendChild(productCard);
  }

  productsContainer.appendChild(loadDiv);
  productsPage.appendChild(productsContainer);
}
