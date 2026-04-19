const box = document.getElementById("box");
const color = document.getElementById("color");

const input = document.getElementById("input");
const add = document.getElementById("add");
const ul = document.getElementById("ul");

color.onclick = function () {
    const colors = ["red", "black", "burgundy", "yellow", "blue", "orange"];

     const randomColor = colors[Math.floor(Math.random() * colors.length)];

     box.style.background = randomColor;
};

add.onclick = function () {
    const li = document.createElement("li");
    li.textContent = input.value;

    ul.append(li);
};