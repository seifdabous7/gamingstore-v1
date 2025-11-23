import { CartList, getProducts, decreament_cartList } from "./lib.js";
let cartPage = document.querySelector(".cart-page");

let items;

window.addEventListener("DOMContentLoaded", async () => {
  cartItems();
  items = await getProducts(cartPage);
});

function cartItems() {
  const data = JSON.parse(localStorage.getItem("cart"));
  let itemsLength = data?.length;

  let allItems = data.map((item) => item);
  let total = document.createElement("div");
  total.className = "total-price";
  total.textContent =
    "Total Price: " +
    data.reduce((acc, item) => {
      return item.discount
        ? acc + Math.round(item.id / item.discount) * item.quantity
        : acc + item.id * item.quantity;
    }, 0) +
    "$";

  let user_cart = document.createElement("div");
  user_cart.className = "cart-container";

  user_cart.appendChild(total);

  if (itemsLength > 0) {
    for (let i = 0; i < itemsLength; i++) {
      let cartitem = document.createElement("div");
      cartitem.className = "cart-item";

      let cartitem_img = document.createElement("img");
      cartitem_img.className = "item-img";

      let information = document.createElement("div");
      information.className = "cartItems-info";

      let itemTitle = document.createElement("h3");
      itemTitle.className = "item-title";

      let itemcategory = document.createElement("p");
      itemcategory.className = "item-category";

      let checkOut = document.createElement("button");
      checkOut.className = "check-out";
      checkOut.textContent = "Check Out";

      let priceWithDiscount = document.createElement("div");
      priceWithDiscount.className = "pricing-info";

      let price = document.createElement("p");
      price.className = "item-price";

      let discount = document.createElement("p");
      discount.className = "item-discount";

      let quantityDiv = document.createElement("div");
      quantityDiv.className = "quantity-info";

      let increament = document.createElement("button");
      increament.className = "increament";
      increament.textContent = "+";

      let realQuantity = document.createElement("p");
      realQuantity.className = "qun";

      let decreament = document.createElement("button");
      decreament.className = "decreament";
      decreament.textContent = "-";

      quantityDiv.appendChild(increament);
      quantityDiv.appendChild(realQuantity);
      quantityDiv.appendChild(decreament);

      cartitem.appendChild(cartitem_img);
      information.appendChild(itemTitle);
      information.appendChild(itemcategory);

      priceWithDiscount.appendChild(price);
      priceWithDiscount.appendChild(discount);
      priceWithDiscount.appendChild(checkOut);
      priceWithDiscount.appendChild(quantityDiv);

      cartitem.appendChild(information);
      cartitem.appendChild(priceWithDiscount);
      user_cart.appendChild(cartitem);
      cartPage.appendChild(user_cart);

      [cartitem]?.map((item) => {
        increament.addEventListener("click", async () => {
          await CartList(item, items);
          setTimeout(() => {
            window.location.reload();
          }, 1000);
        });
        decreament.addEventListener("click", async () => {
          await decreament_cartList(item, items);
          setTimeout(() => {
            window.location.reload();
          }, 1000);
        });
        item.id = allItems[i].id;
        item.querySelector(".item-img").src = allItems[i].thumbnail;
        item.querySelector(".item-title").textContent = allItems[i].genre;
        item.querySelector(".item-category").textContent = allItems[i].title;
        item.querySelector(
          ".item-price"
        ).innerHTML = `<span class="unique" >Price: </span><span class="${
          allItems[i]?.discount && "uniqueP"
        }" >${allItems[i]?.id * parseInt(allItems[i].quantity)}$</span> ${
          allItems[i]?.discount
            ? Math.round(allItems[i]?.id / allItems[i]?.discount) *
                parseInt(allItems[i].quantity) +
              "$"
            : ""
        }`;
        item.querySelector(".qun").textContent = allItems[i].quantity;
      });
    }
  } else {
    cartPage.innerHTML = "Cart Is Empty";
  }
}
