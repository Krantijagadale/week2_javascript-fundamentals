let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";
let draggedIndex = null;

/* 🌙 Theme Toggle */
function toggleTheme() {
    let body = document.getElementById("body");

    if (body.classList.contains("dark")) {
        body.classList.remove("dark");
        body.classList.add("light");
    } else {
        body.classList.remove("light");
        body.classList.add("dark");
    }
}

/* 💾 Save */
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* ➕ Add Task */
function addTask() {
    let text = document.getElementById("taskInput").value.trim();
    let date = document.getElementById("dueDate").value;

    if (text === "") {
        alert("Enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false,
        dueDate: date
    });

    document.getElementById("taskInput").value = "";
    document.getElementById("dueDate").value = "";

    saveTasks();
    renderTasks();
}

/* ❌ Delete */
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    saveTasks();
    renderTasks();
}

/* ✅ Toggle Complete */
function toggleComplete(id) {
    tasks = tasks.map(t => {
        if (t.id === id) t.completed = !t.completed;
        return t;
    });

    saveTasks();
    renderTasks();
}

/* 🔘 Filter */
function filterTasks(filter) {
    currentFilter = filter;
    renderTasks();
}

/* 🔍 Render Tasks */
function renderTasks() {
    let list = document.getElementById("taskList");
    let search = document.getElementById("searchInput").value.toLowerCase();

    list.innerHTML = "";

    let filtered = tasks.filter(t => {
        let matchFilter =
            currentFilter === "all" ||
            (currentFilter === "active" && !t.completed) ||
            (currentFilter === "completed" && t.completed);

        let matchSearch = t.text.toLowerCase().includes(search);

        return matchFilter && matchSearch;
    });

    filtered.forEach((task, index) => {
        let li = document.createElement("li");

        /* 🔄 Drag & Drop */
        li.draggable = true;

        li.ondragstart = () => draggedIndex = index;
        li.ondragover = (e) => e.preventDefault();
        li.ondrop = () => {
            let draggedTask = tasks[draggedIndex];
            tasks.splice(draggedIndex, 1);
            tasks.splice(index, 0, draggedTask);

            saveTasks();
            renderTasks();
        };

        li.innerHTML = `
            <span onclick="toggleComplete(${task.id})"
            class="${task.completed ? 'completed' : ''}">
            <i class="fas fa-check-circle"></i> ${task.text}
            </span>

            <br>
            <i class="fas fa-calendar"></i> ${task.dueDate || "No date"}

            <br>

            <button onclick="deleteTask(${task.id})">
                <i class="fas fa-trash"></i>
            </button>
        `;

        list.appendChild(li);
    });

    updateStats();
}

/* 📊 Stats */
function updateStats() {
    let total = tasks.length;
    let completed = tasks.filter(t => t.completed).length;

    document.getElementById("stats").innerText =
        `Total: ${total} | Completed: ${completed}`;
}

/* 🚀 Start */
renderTasks();
