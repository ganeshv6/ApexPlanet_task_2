document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    const errors = [];
    if (!name) errors.push('!! Please enter your name.');
    if (!validateEmail(email)) errors.push('!! Please enter a valid email address.');
    if (message.length < 10) errors.push('!! Message must be at least 10 characters.');

    if (errors.length) {
      alert(errors.join('\n'));
    } else {
      alert(':) Thanks — your message was sent!');
      contactForm.reset();
    }
  });

  function validateEmail(email) {
    return /^\S+@\S+\.\S+$/.test(email);
  }

  const todoForm = document.getElementById('todoForm');
  const todoInput = document.getElementById('todoInput');
  const todoList = document.getElementById('todoList');
  let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

  function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }
  function renderTasks() {
    todoList.innerHTML = '';
    tasks.forEach((task, i) => {
      const li = document.createElement('li');

      const left = document.createElement('div');
      const chk = document.createElement('input');
      chk.type = 'checkbox';
      chk.checked = task.done;
      chk.dataset.index = i;

      const span = document.createElement('span');
      span.textContent = task.text;
      if (task.done) span.classList.add('done');

      left.appendChild(chk);
      left.appendChild(span);

      const del = document.createElement('button');
      del.textContent = 'Delete';
      del.dataset.index = i;

      li.appendChild(left);
      li.appendChild(del);
      todoList.appendChild(li);
    });
  }

  todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = todoInput.value.trim();
    if (!text) return;
    tasks.push({ text, done: false });
    todoInput.value = '';
    saveTasks();
    renderTasks();
    alert(':) Task added successfully!');
  });

  todoList.addEventListener('click', (e) => {
    const idx = e.target.dataset.index;
    if (e.target.type === 'checkbox') {
      tasks[idx].done = e.target.checked;
      saveTasks();
      renderTasks();
    } else if (e.target.tagName === 'BUTTON') {
      tasks.splice(idx, 1);
      saveTasks();
      renderTasks();
      alert(' Task deleted successfully!');
    }
  });

  renderTasks();
});
