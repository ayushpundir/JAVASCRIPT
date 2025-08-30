//change background in every setting
const body = document.body;

const id = setInterval(() => {
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);
    body.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
}, 500); // every 500ms browser will send this function to callback queue

const button = document.querySelector("#button1");
button.addEventListener("click", ()=>{
    clearInterval(id); // stop sending
    button.textContent = body.style.backgroundColor;
});