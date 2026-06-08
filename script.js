const colors =["#FF5733", "#33FF57", "#3357FF", "#F333FF", "#FF33A1"];
const btn =document.getElementById("btn");
const colorText =document.getElementById("color");

btn.addEventListener("click", () => {

    const randomColor= colors[Math.floor(Math.random() *
    colors.length)];

    document.body.style.backgroundColor =randomColor;

    colorText.textContent =randomColor;
});