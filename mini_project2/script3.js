// MINI PROJECT TO DO LIST

const formtodo = document.querySelector(".form-todo");

// I want to select the text in the input field of the form
const input = document.querySelector(".form-todo input[type='text']");
const todoList = document.querySelector(".todo-list");

formtodo.addEventListener("submit", (e)=>{
    e.preventDefault();
    //console.log(input.value);
    const newItem = document.createElement("li");
    newItem.innerHTML = `<span class="text">${input.value}</span>
          <div class="todo-buttons">
            <button class="todo-btn done">Done</button>
            <button class="todo-btn remove">Remove</button>
          </div>`
    todoList.append(newItem);

    input.value = ""; // to clear the input field after submitting the form
});

todoList.addEventListener("click", (e) => {
    //console.log(e.target); maine list per event listener laga diya ab m puri list 
    // m kabhi per bhi click kar sakta hu mujhe pata chal jayega ki kis button per click hua


    if (e.target.classList.contains("done")) {
        const todoItem = e.target.parentNode.previousElementSibling;
        todoItem.style.textDecoration = "line-through";
    } else if (e.target.classList.contains("remove")) {
        const todoItem = e.target.closest("li");
        todoItem.remove();
    }
});