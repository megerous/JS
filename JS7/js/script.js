fetch("https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita", {
  method: "GET",
})
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  })
  .then((data) => {
    let ulEl = document.createElement("ul");

    console.log(data.drinks);
    console.log(data.drinks.length);
    data.drinks.forEach((element) => {
      let li = document.createElement("li");
      li.textContent = element.strDrink;
      let img = document.createElement("img");
      img.src = element.strDrinkThumb;
      img.alt = element.strDrink;
      ulEl.appendChild(li);
      ulEl.appendChild(img);
    });
    document.getElementById("title").appendChild(ulEl);
  })
  .catch((error) => {
    console.error("Error fetching data:", error);
  });

//

let xmlElement = new XMLHttpRequest();
xmlElement.open("GET", "https://jsonplaceholder.typicode.com/users");

xmlElement.addEventListener("load", function () {
  let responseInfo = this.responseText;
  let responseData = JSON.parse(responseInfo);
  let ul = document.createElement("ul");
  responseData.forEach((element) => {
    let li = document.createElement("li");
    li.textContent = element.company.name;
    ul.appendChild(li);
  });
  let comName = document.createElement("h2");
  comName.textContent = "Companies";
  document.getElementById("name").appendChild(comName);
  document.getElementById("name").appendChild(ul);
});

xmlElement.addEventListener("error", function () {
  let pError = document.createElement("p");
  pError.textContent = "Server Error";
  document.getElementById("api").appendChild(pError);
});

xmlElement.send();
