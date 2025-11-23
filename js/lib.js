export function createToast(toastMessage, page) {
  let toast = document.createElement("div");
  toast.className = "toast";

  let toastMsg = document.createElement("p");
  toastMsg.className = "toast-msg";

  toastMsg.textContent = toastMessage;

  toast.appendChild(toastMsg);

  page.appendChild(toast);
  setTimeout(() => {
    page.removeChild(toast);
  }, 2000);
}

const API = "https://free-to-play-games-database.p.rapidapi.com/api/games";

export async function getProducts(page) {
  try {

    let loadComp = document.createElement("div");
    loadComp.className = "load";
    document.body.appendChild(loadComp);
    const response = await fetch(`${API}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-rapidapi-key": "edf6420049msh07806b039053923p1637abjsn797f939cfd0a",
        "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
      },
    });

    let clone = response.clone();
    let cloneText = await clone.text();
    let totlaBytes = new TextEncoder().encode(cloneText).length;

    const reader = response.body.getReader();

    let receivedLength = 0;
    let chunks = [];

    while (true) {
      const { value, done } = await reader.read();
      if (done) {
        break;
      }
      chunks.push(value);
      receivedLength += value.length;
      let percent =
        totlaBytes && Math.round((receivedLength / totlaBytes) * 100);

      if (percent) {
        requestAnimationFrame(() => {
          loadComp.style.width = percent + "%";
        });
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
    }
    document.body.removeChild(loadComp);

    let allChunks = new Uint8Array(receivedLength);
    let pos = 0;
    for (let ch of chunks) {
      allChunks.set(ch, pos);
      pos += ch.length;
    }
    let res = new TextDecoder("utf-8").decode(allChunks);
    let data = JSON.parse(res);
    return data;
  } catch (error) {
    return error;
  }
}

export async function readCategories() {
  const response = await fetch(`${API}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "x-rapidapi-key": "edf6420049msh07806b039053923p1637abjsn797f939cfd0a",
      "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
    },
  });
  if (!response.ok) {
    const data = await response.json();
    console.log(data);
  }
  const products = await response.json();
  let allCategories;
  for (let i = 0; i <= products.length; i++) {
    let data = products.map((it) => it.genre);
    const newDataSet = [...new Set(data)];
    allCategories = newDataSet;
  }
  return allCategories;
}

export async function getCategories(category) {
  try {
    const response = await fetch(`${API}/category?type=${category}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) {
      const data = await response.json();
      return data;
    }
    const data = await response.json();
    return data;
  } catch (error) {
    return error;
  }
}

export async function favoriteList(product, items) {
  const selectedItem = items.find((item) => item?.id === parseInt(product.id));

  let storedData = JSON.parse(localStorage.getItem("fav")) || [];

  const isExist = storedData.find((item) => item.id === selectedItem?.id);

  if (isExist) {
    storedData = storedData.map((item) => {
      if (item.id === selectedItem?.id) {
        return { ...item };
      } else {
        return item;
      }
    });
  } else {
    storedData.push({ ...selectedItem });
  }
  localStorage.setItem("fav", JSON.stringify(storedData));
}

export async function CartList(product, items) {
  const selectedItem = items?.find(
    (item) => item?.id === parseInt(product?.id)
  );

  let storedData = JSON.parse(localStorage.getItem("cart")) || [];

  const isExist = storedData.find((item) => item.id === selectedItem?.id);

  if (isExist) {
    storedData = storedData.map((item) => {
      if (item.id === selectedItem?.id) {
        return { ...item, quantity: item.quantity + 1 || 1 };
      } else {
        return item;
      }
    });
  } else {
    storedData.push({ ...selectedItem, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(storedData));
}

export async function decreament_cartList(product, items) {
  const selectedItem = items?.find(
    (item) => item?.id === parseInt(product?.id)
  );

  let storedData = JSON.parse(localStorage.getItem("cart")) || [];

  const isExist = storedData.find((item) => item.id === selectedItem?.id);

  if (isExist) {
    storedData = storedData
      .map((item) => {
        if (item.id === selectedItem?.id) {
          if (item.quantity > 1) {
            return { ...item, quantity: item.quantity - 1 };
          } else {
            return null;
          }
        } else {
          return item;
        }
      })
      .filter((item) => item != null);
  }
  localStorage.setItem("cart", JSON.stringify(storedData));
}

let localData = JSON.parse(localStorage.getItem("cart"));

export function getQunatity() {
  let quantity;
  quantity =
    localData?.reduce((acc, item) => {
      return acc + item.quantity;
    }, 0) || 0;
  return quantity;
}
