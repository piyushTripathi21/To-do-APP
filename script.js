const taskInput = document.getElementById('taskInput');
const taskDate = document.getElementById('taskDate');
const addBtn = document.getElementById('addBtn');
const tasksContainer = document.getElementById('tasksContainer');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function groupTasksByDate() {
    const grouped = {};
    tasks.forEach(task => {
        if (!grouped[task.date]) {
            grouped[task.date] = [];
        }
        grouped[task.date].push(task);
    });
    return grouped;
}

function renderTasks() {
    tasksContainer.innerHTML = '';
    const grouped = groupTasksByDate();
    const sortedDates = Object.keys(grouped).sort();

    sortedDates.forEach(date => {
        const dateSection = document.createElement('div');
        const dateHeader = document.createElement('div');
        dateHeader.classList.add('task-date');
        dateHeader.textContent = new Date(date).toDateString();
        dateSection.appendChild(dateHeader);

        grouped[date].forEach(task => {
            const taskItem = document.createElement('div');
            taskItem.classList.add('task-item');
            if (task.completed) {
                taskItem.classList.add('completed');
            }

            const taskText = document.createElement('div');
            taskText.classList.add('task-text');
            taskText.textContent = task.text;

            const actions = document.createElement('div');
            actions.classList.add('actions');

            const completeBtn = document.createElement('button');
            completeBtn.textContent = task.completed ? 'Undo' : '✓';
            completeBtn.onclick = () => {
                task.completed = !task.completed;
                saveTasks();
                renderTasks();
            };

            const editBtn = document.createElement('button');
            editBtn.textContent = '✎';
            editBtn.onclick = () => {
                const newText = prompt('Edit task', task.text);
                if (newText) {
                    task.text = newText;
                    saveTasks();
                    renderTasks();
                }
            };

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = '🗑';
            deleteBtn.onclick = () => {
                tasks = tasks.filter(t => t.id !== task.id);
                saveTasks();
                renderTasks();
            };

            actions.appendChild(completeBtn);
            actions.appendChild(editBtn);
            actions.appendChild(deleteBtn);

            taskItem.appendChild(taskText);
            taskItem.appendChild(actions);
            dateSection.appendChild(taskItem);
        });

        tasksContainer.appendChild(dateSection);
    });
}

addBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    const date = taskDate.value;

    if (text && date) {
        const newTask = {
            id: Date.now(),
            text: text,
            date: date,
            completed: false
        };
        tasks.push(newTask);
        saveTasks();
        renderTasks();
        taskInput.value = '';
    } else {
        alert('Please enter task and date.');
    }
});


renderTasks();
