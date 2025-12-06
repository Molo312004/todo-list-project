const API_URL = "http://localhost:8081/tasks";

let taskList = document.getElementById("taskList");

// Load tasks
async function loadTasks() {
    try {
        let response = await fetch(API_URL);
        let tasks = await response.json();

        taskList.innerHTML = "";

        tasks.forEach((taskObj, index) => {
            let li = document.createElement("li");

            // taskObj contains: { text: "task here" }
            li.textContent = taskObj.text;

            li.onclick = () => deleteTask(index);

            taskList.appendChild(li);
        });

    } catch (error) {
        console.error("Failed to load tasks:", error);
    }
}

// Add task
async function addTask() {
    const taskInput = document.getElementById("taskInput");
    let task = taskInput.value.trim();

    if (task === "") return;

    try {
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: task }) // send object
        });

        taskInput.value = "";
        loadTasks();

    } catch (error) {
        console.error("Failed to add task:", error);
    }
}

// Delete task
async function deleteTask(index) {
    try {
        await fetch(`${API_URL}/${index}`, {
            method: "DELETE"
        });

        loadTasks();

    } catch (error) {
        console.error("Failed to delete task:", error);
    }
}

loadTasks();
