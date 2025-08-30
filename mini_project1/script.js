const button = document.querySelector(".container .my-btn");
const colorValue = document.getElementById("colorValue");

button.addEventListener("click", (e)=>{
    const RandomColor = getRandomColor();
    document.body.style.backgroundColor = RandomColor;
    colorValue.textContent = RandomColor;
});

function getRandomColor() {
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);
    return `rgb(${red}, ${green}, ${blue})`;
}
