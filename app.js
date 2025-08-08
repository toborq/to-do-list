const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

const todos = JSON.parse(localStorage.getItem('todos')) || [];

function render() {
  list.innerHTML = '';
  todos.forEach((t, i) => {
    const li = document.createElement('li');
    li.textContent = t.text;
    if (t.completed) li.classList.add('completed');
    li.addEventListener('click', () => toggle(i));
    li.addEventListener('contextmenu', e => { e.preventDefault(); remove(i); });
    list.appendChild(li);
  });
}

function add(text) {
  todos.push({ text, completed: false });
  saveRender();
}

function toggle(index) {
  todos[index].completed = !todos[index].completed;
  saveRender();
}

function remove(index) {
  todos.splice(index, 1);
  saveRender();
}

function saveRender() {
  localStorage.setItem('todos', JSON.stringify(todos));
  render();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (text) add(text);
  input.value = '';
});

render();
