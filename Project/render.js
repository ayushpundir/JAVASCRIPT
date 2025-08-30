import store from "./store.js";

function render() {
  const todos = document.querySelector(".todos");

  const todoElements = store.todos // get trap is triggerd
    .map(
      (todo) => `<li class="todo" data-id=${todo.id}>
<span class="todo-title ${todo.completed ? "completed" : ""}"> ${
        todo.title
      } </span>
<div class="toggle-delete">
  <input type="checkbox" name="completed" class="todo-checkbox" ${
    todo.completed ? "checked" : ""
  } />
  <button class="delete-todo-button">x</button>
</div>
</li>`
    )
    .join(""); // it will join all todo elements into a single string
  todos.innerHTML = todoElements;
}

export default render;