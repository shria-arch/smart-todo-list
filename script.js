let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let text = document.getElementById("taskInput").value;
    let priority = document.getElementById("priority").value;
    let deadline = document.getElementById("deadline").value;

    if (text === "") return;

    tasks.push({
        text,
        priority,
        deadline,
        completed: false
    });

    saveTasks();
    renderTasks();
}

function renderTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    let completedCount = 0;

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        li.classList.add(task.priority.toLowerCase());
        if (task.completed) {
            li.classList.add("completed");
            completedCount++;
        }

        li.innerHTML = `
            <span onclick="toggleTask(${index})">
                ${task.text} (${task.deadline || "No date"})
            </span>
            <button onclick="deleteTask(${index})">❌</button>
        `;

        list.appendChild(li);
    });

    document.getElementById("progress").innerText =
        `Completed: ${completedCount} / ${tasks.length}`;
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

// Initial load
renderTasks();