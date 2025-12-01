const htmlDiv = document.getElementById("wraper-element");

const newDiv = document.createElement("div");
newDiv.className = "container";
newDiv.id = "wraper";

const img = document.createElement("img");
img.src = "./img/pexel.jpg";
img.alt = "image";

newDiv.appendChild(img);

htmlDiv.appendChild(newDiv);

const button = document.createElement("button");
button.textContent = "Alert";

button.addEventListener("click", () => {
  alert("Hello World");
});

htmlDiv.appendChild(button);
