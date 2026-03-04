/**
 * @typedef {Object} Todo
 * @property {string} id
 * @property {string} text
 * @property {boolean} done
 * @property {number} createdAt
 */

const STORAGE_KEY = "todo_app_items_v1";

const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const message = document.getElementById("message");

let todos = loadTodos();
render(todos);

addBtn.addEventListener("click", () => addTodo(todoInput.value));
todoInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTodo(todoInput.value);
});

/** @returns {Todo[]} */
function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (item) =>
        typeof item?.id === "string" &&
        typeof item?.text === "string" &&
        typeof item?.done === "boolean" &&
        typeof item?.createdAt === "number"
    );
  } catch {
    return [];
  }
}

/** @param {Todo[]} todosToSave */
function saveTodos(todosToSave) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todosToSave));
}

/** @param {Todo[]} todosToRender */
function render(todosToRender) {
  todoList.innerHTML = "";

  for (const todo of todosToRender) {
    const li = document.createElement("li");
    li.className = `todo-item${todo.done ? " done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    checkbox.setAttribute("aria-label", `切换 ${todo.text} 完成状态`);
    checkbox.addEventListener("change", () => toggleTodo(todo.id));

    const text = document.createElement("span");
    text.textContent = todo.text;

    const del = document.createElement("button");
    del.type = "button";
    del.textContent = "删除";
    del.setAttribute("aria-label", `删除 ${todo.text}`);
    del.addEventListener("click", () => deleteTodo(todo.id));

    li.append(checkbox, text, del);
    todoList.appendChild(li);
  }
}

/** @param {string} text */
function addTodo(text) {
  const cleanText = text.trim();
  if (!cleanText) {
    setMessage("内容不能为空");
    return;
  }

  const todo = {
    id: createId(),
    text: cleanText,
    done: false,
    createdAt: Date.now(),
  };

  todos = [todo, ...todos];
  saveTodos(todos);
  render(todos);
  todoInput.value = "";
  todoInput.focus();
  setMessage("");
}

/** @param {string} id */
function toggleTodo(id) {
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, done: !todo.done } : todo
  );
  saveTodos(todos);
  render(todos);
}

/** @param {string} id */
function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  saveTodos(todos);
  render(todos);
}

function createId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `todo_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

/** @param {string} text */
function setMessage(text) {
  message.textContent = text;
}
