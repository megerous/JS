// // target & this
// let boxEl = document.getElementById("wraper");

// boxEl.addEventListener("click", function () {
//   // console.log(e.target);
//   console.log(this);
// });

// let titleNew = document.querySelector(".title");

// titleNew.addEventListener("click", function () {
//   // console.log(e.target);
//   console.log(this);
// });

// // accordion example
// let divsArray = document.querySelectorAll(".accor-block");

// // for (let item of divsArray) {
// //   item.addEventListener("click", function () {
// //     // console.log(this); //div
// //     this.classList.toggle("activeAccor");
// //   });
// // }

// divsArray.forEach(function (element) {
//   element.addEventListener("click", function () {
//     this.classList.toggle("activeAccor");
//   });
// });

// // ajax
// // 1. xml http requist
// // 2.fetch

// // xml http requist

// let requist = new XMLHttpRequest();
// requist.open("GET", "https://jsonplaceholder.typicode.com/users");

// requist.addEventListener("load", function () {
//   // console.log(this);

//   let responseInfo = this.responseText;
//   // console.log(responseInfo); //info rogorc stringi
//   let responseData = JSON.parse(responseInfo);
//   console.log(responseData); //info rogorc js

//   let ul = document.createElement("ul");

//   responseData.forEach((item) => {
//     // console.log(item); // titoeuli obj
//     let li = document.createElement("li");
//     li.textContent = item.username;
//     ul.appendChild(li);
//   });

//   document.getElementById("api").appendChild(ul);
// });

// requist.addEventListener("error", function () {
//   let pError = document.createElement("p");
//   pError.textContent = "Server Error";
//   document.getElementById("api").appendChild(pError);
// });

// requist.send();

// // fetch

// fetch("https://jsonplaceholder.typicode.com/users", {
//   method: "GET",
// })
//   .then(function (responsenewData) {
//     console.log(responsenewData);
//     if (!responsenewData.ok) {
//       throw responsenewData.status;
//     }
//     return responsenewData.json();
//   })
//   .then(function (responseJs) {
//     console.log(responseJs); //mosuli info rogroc Js
//     let titleUser = document.createElement("h3");
//     titleUser.textContent = responseJs[1].email;
//     document.getElementById("fetchapi").appendChild(titleUser);
//   })
//   .catch(function (error) {
//     if (error === 404) {
//       let pNewError = document.createElement("p");
//       pNewError.textContent = "Page Not Found";
//       document.getElementById("fetchapi").appendChild(pNewError);
//     } else {
//       let pNewError = document.createElement("p");
//       pNewError.textContent = "Sever Error";
//       document.getElementById("fetchapi").appendChild(pNewError);
//     }
//   });

// users example reqres fetch

let divWraperUsers = document.getElementById("fetchusers");
let ulListUsers = document.getElementById("ul-users");
let btnLoad = document.getElementById("loadmore");

function getUSers() {
  fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita", {
    method: "GET",
  })
    .then(function (response) {
      console.log(response);
      return response.json();
    })
    .then(function (newData) {
      console.log(newData.drinks);
    })
    .catch(function (error) {
      console.log(error);
    });
}

getUSers();
