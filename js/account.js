import { createToast, CartList, favoriteList } from "./lib.js";

window.addEventListener("DOMContentLoaded", () => {
  createAccountPage();
});

let accountPage = document.querySelector(".account-page");

const orders = JSON.parse(localStorage.getItem("cart"));

const favorite = JSON.parse(localStorage.getItem("fav"));

function createAccountPage() {
  const userData = JSON.parse(localStorage.getItem("userData"));

  if (userData?.length > 0) {
    let accountInformation = document.createElement("div");
    accountInformation.className = "account-info";

    let imgContainer = document.createElement("div");
    imgContainer.className = "userimg-con";

    let uploadImg = document.createElement("input");
    uploadImg.type = "file";
    uploadImg.className = "file";
    uploadImg.id = "img";

    let userImg = document.createElement("img");
    userImg.className = "userimg";
    userImg.id = "img";

    imgContainer.addEventListener("click", () => {
      uploadImg.click();
    });
    userImg.src = userData[0]?.img;

    uploadImg.addEventListener("change", (e) => {
      const file = e.target.files[0];
      fileTO_base64(file);
      if (file) {
        const imgUrl = userData[0].img;
        userImg.src = imgUrl;
        window.location.reload();
        e.target.value = "";
      } else {
        createToast("No File Found", accountPage);
      }
      console.log(file);
    });

    let usertitles = document.createElement("div");
    usertitles.className = "user-titles";

    let userName = document.createElement("h2");
    userName.className = "user-name";
    userName.textContent = userData[0]?.name;

    let userEmail = document.createElement("p");
    userEmail.className = "user-email";
    userEmail.textContent = userData[0]?.email;

    usertitles.appendChild(userName);
    usertitles.appendChild(userEmail);

    imgContainer.appendChild(userImg);

    accountInformation.appendChild(imgContainer);
    accountInformation.appendChild(usertitles);
    accountInformation.appendChild(uploadImg);

    let switchToOrders = document.createElement("button");
    switchToOrders.className = "switch ord";
    switchToOrders.textContent = "Orders";

    let mainContainer = document.createElement("div");
    mainContainer.className = "main-container";

    let btnsDiv = document.createElement("div");
    btnsDiv.className = "btns-div";

    let switchToFavorite = document.createElement("button");
    switchToFavorite.className = "switch fav";
    switchToFavorite.textContent = "Favorite";

    let myOrders = document.createElement("div");
    myOrders.className = "sec my-orders";

    let myFavorite = document.createElement("div");
    myFavorite.className = "sec myFavorite";

    switchToOrders.addEventListener("click", (e) => {
      e.target.classList.toggle("active");
      switchToFavorite.classList.remove("active");
      orderClickPreview(myOrders, myFavorite);
    });
    switchToFavorite.addEventListener("click", (e) => {
      e.target.classList.toggle("active");
      switchToOrders.classList.remove("active");
      myFavoritePrevieqw(myFavorite, myOrders);
    });

    btnsDiv.appendChild(switchToFavorite);
    btnsDiv.appendChild(switchToOrders);

    mainContainer.appendChild(btnsDiv);
    mainContainer.appendChild(myOrders);
    mainContainer.appendChild(myFavorite);
    accountPage.appendChild(accountInformation);
    accountPage.appendChild(mainContainer);
  } else {
    let p = document.createElement("p");
    p.className = "error";
    p.textContent = "You Must Login First";
    accountPage.appendChild(p);
  }
}

function orderClickPreview(myOrders, myFavorite) {
  myOrders.innerHTML = "";
  let NoOrders = document.createElement("p");
  if (orders?.length < 1) {
    NoOrders.className = "no-orders";
    NoOrders.textContent = "No Orders Found";
    myOrders.appendChild(NoOrders);
  } else {
    myOrders.innerHTML = "";
    for (let el of orders) {
      let product = document.createElement("div");
      product.id = el.id;
      product.className = "Product";
      let addTOcart = document.createElement("button");
      addTOcart.className = "Add";
      addTOcart.textContent = "Favorite";
      addTOcart.addEventListener("click", () => {
        favoriteList(el, orders);
        createToast("Add Successfuly", accountPage);
      });
      let Img = document.createElement("img");
      Img.className = "p-img";
      Img.src = el.thumbnail;
      let title = document.createElement("p");
      title.className = "t-pro";
      title.textContent = el.title;
      product.appendChild(Img);
      product.appendChild(title);
      product.appendChild(addTOcart);
      myOrders.appendChild(product);
    }
  }
  myOrders.appendChild(NoOrders);
  myOrders.classList.add("preview");
  myFavorite.classList.remove("preview");
  myFavorite.classList.add("hide");
  myOrders.classList.remove("hide");
}
function myFavoritePrevieqw(myFavorite, myOrders) {
  myFavorite.innerHTML = "";
  if (favorite?.length < 1) {
    let NoFav = document.createElement("p");
    NoFav.className = "no-fav";
    NoFav.textContent = "Not Found";
    myFavorite.appendChild(NoFav);
    myFavorite.appendChild(NoFav);
  } else {
    myFavorite.innerHTML = "";
    for (let el of favorite) {
      let product = document.createElement("div");
      product.id = el.id;
      product.className = "Product";
      let addTOcart = document.createElement("button");
      addTOcart.className = "Add";
      addTOcart.textContent = "Add To Cart";
      addTOcart.addEventListener("click", () => {
        createToast("Add Successfuly", accountPage);
        CartList(el, orders);
        setTimeout(() => {
          window.location.reload();
        }, 3000);
      });
      let Img = document.createElement("img");
      Img.className = "p-img";
      Img.src = el.thumbnail;
      let title = document.createElement("p");
      title.className = "t-pro";
      title.textContent = el.title;
      product.appendChild(Img);
      product.appendChild(title);
      product.appendChild(addTOcart);
      myFavorite.appendChild(product);
    }
  }
  myFavorite.classList.add("preview");
  myOrders.classList.remove("preview");
  myOrders.classList.add("hide");
  myFavorite.classList.remove("hide");
}

async function fileTO_base64(file) {
  console.log(file);
  const userData = JSON.parse(localStorage.getItem("userData"));
  const reader = new FileReader();
  reader.onload = () => {
    const image = reader.result;
    userData.forEach((one) => (one.img = image));
    localStorage.setItem("userData", JSON.stringify(userData));
  };
  return reader.readAsDataURL(file);
}
