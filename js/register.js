import { createToast } from "./lib.js";

let register_form = document.querySelector(".Form");

let username = document.querySelector(".user");

let email = document.querySelector(".user-email");

let passwordA = document.querySelector(".passwordA");

let passwordB = document.querySelector(".passwordB");

let registerPage = document.querySelector(".register-page");

class User {
  #name;
  #email;
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
  addUser() {
    const UserData = [
      {
        name: this.name,
        email: this.email,
      },
    ];
    localStorage.setItem("userData", JSON.stringify(UserData));
  }
}

register_form.addEventListener("submit", (e) => {
  e.preventDefault();
  addNewUser();
});

function addNewUser() {
  let usernameResult = username.value.trim();
  let emailResult = email.value.trim();
  let passwordAResult = passwordA.value.trim();
  let passwordBResult = passwordB.value.trim();

  if (passwordAResult.length < 8) {
    createToast("Password should be 8 or more characters", registerPage);
  } else {
    if (passwordAResult !== passwordBResult) {
      createToast("Please check password feilds", registerPage);
    } else {
      let newUser = new User(usernameResult, emailResult);
      newUser.addUser();
      window.location.href = "/pages" + "/account.html";
    }
  }
}
