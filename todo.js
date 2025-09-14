document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('todo-form');
    const input = document.getElementById('todo-input');
    const list = document.getElementById('todo-list');

    // Load tasks from localStorage
    const loadTasks = () => {
        const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        list.innerHTML = '';
        tasks.forEach(taskText => addTaskToDOM(taskText));
    };

    // Save all tasks to localStorage
    const saveTasks = () => {
        const tasks = [];
        document.querySelectorAll('#todo-list li span').forEach(taskElement => {
            tasks.push(taskElement.textContent);
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    // Add a single task to the display
    const addTaskToDOM = (text) => {
        const li = document.createElement('li');
        const taskText = document.createElement('span');
        taskText.textContent = text;
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', () => {
            li.remove();
            saveTasks();
        });
        li.appendChild(taskText);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    };

    // Form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const taskText = input.value.trim();
        if (taskText) {
            addTaskToDOM(taskText);
            saveTasks();
            input.value = '';
        }
    });

    // Initial load
    loadTasks();
});