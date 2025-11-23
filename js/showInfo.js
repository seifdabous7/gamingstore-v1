import { createToast, getProducts } from "./lib.js";

let productpage = document.querySelector(".product-page");

window.addEventListener("load", async () => {
  await spreadData();
  showinfo();
});

async function spreadData() {
  const data = await getProducts(productpage);
  showinfo(data);
  createToast("success", productpage);
}

function showinfo(products, status) {
  const url = new URL(window.location.href);
  const id = url.searchParams.get("id");
  const specificProduct = products?.find(
    (product) => product.id === parseInt(id)
  );
  console.log(specificProduct); // debuging....

  let product$container = document.createElement("div"); // container
  product$container.className = "product-container-info";
  product$container.id = specificProduct.id;

  let img = document.createElement("img");
  img.className = "product-img-info";
  img.src = specificProduct?.thumbnail;

  let dataInfo = document.createElement("div"); // data container
  dataInfo.className = "data-info";

// platform , publisher  ,genre ,developer

  let nameforpro = document.createElement("h1"); // name or title
  nameforpro.className = "pro-name";
  nameforpro.textContent ="Game Name: " + specificProduct.title;

  let publisher = document.createElement("h3"); // name or title
  publisher.className = "publisher";
  publisher.textContent = "Publisher: "  + specificProduct?.publisher;

  let developer = document.createElement("h3"); // name or title
  developer.className = "developer";
  developer.textContent = "Developer: " + specificProduct?.developer;

  let pricing = document.createElement("div");
  pricing.className = "pricing-container";

  let price = document.createElement("h4");
  price.className = `pro-price ${specificProduct?.discount && "dis"}`;
  price.textContent = "Price: " +  specificProduct?.id + "$"; 

  let category = document.createElement("p");
  category.className = "category";

  category.innerHTML = `<span class="unique" >Short Description: </span>${specificProduct?.short_description}`;

  let contentContainer = document.createElement("div");
  contentContainer.className = "content";

  let checkOutBtn = document.createElement("button");
  checkOutBtn.className = "check-out";
  checkOutBtn.textContent = "Check Out";

  pricing.appendChild(price);
  dataInfo.appendChild(nameforpro);
  dataInfo.appendChild(publisher)
  dataInfo.appendChild(developer)
  dataInfo.appendChild(category);
  dataInfo.appendChild(pricing);

  contentContainer.appendChild(dataInfo);

  product$container.appendChild(img);
  product$container.appendChild(contentContainer);
  product$container.appendChild(checkOutBtn);

  productpage.appendChild(product$container);
}
