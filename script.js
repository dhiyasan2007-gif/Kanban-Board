
// 1. Store all tasks in LocalStorage

let tasks = [];

function loadTasks() {

    try {

        const savedTasks = localStorage.getItem("kanbanTasks");

        tasks = savedTasks ? JSON.parse(savedTasks) : [];

        if (!Array.isArray(tasks)) {
            tasks = [];
        }

    } catch (error) {

        console.error("Error loading tasks:", error);

        tasks = [];

    }

}

// 2. Save tasks to LocalStorage

function saveTasks() {

    try {

        localStorage.setItem(
            "kanbanTasks",
            JSON.stringify(tasks)
        );

    } catch (error) {

        console.error("Error saving tasks:", error);

        alert("Unable to save tasks. Please check browser storage.");

    }

}

// 3. Get HTML elements

const form = document.getElementById("taskForm");

const titleInput = document.getElementById("taskTitle");

const priorityInput = document.getElementById("taskPriority");

const dateInput = document.getElementById("taskDate");

const board = document.getElementById("board");

const searchInput = document.getElementById("searchInput");

const importTasksBtn = document.getElementById("importTasksBtn");

const loadingMessage = document.getElementById("loadingMessage");

const errorMessage = document.getElementById("errorMessage");

const clearBoardBtn = document.getElementById("clearBoardBtn");

const priorityFilter = document.getElementById("priorityFilter");

const statuses = ["todo", "doing", "done"];

// 4. Render function

function render() {

    const columns = document.querySelectorAll(".column");

    // Clear all columns

    columns.forEach(column => {

        column.querySelector(".task-list").innerHTML = "";

    });

    // Get search and priority filter values

    const searchText = searchInput.value.toLowerCase().trim();

    const selectedPriority = priorityFilter.value;

    // Filter tasks without changing original saved data

    const filteredTasks = tasks.filter(task => {

        const matchesSearch = task.title
            .toLowerCase()
            .includes(searchText);

        const matchesPriority =
            selectedPriority === "all" ||
            task.priority === selectedPriority;

        return matchesSearch && matchesPriority;

    });

    // Display matching tasks

    filteredTasks.forEach(task => {

        const column = document.querySelector(
            `.column[data-status="${task.status}"]`
        );

        if (!column) return;

        const taskList = column.querySelector(".task-list");

        const card = document.createElement("article");

        card.className = "task-card";

        card.dataset.id = task.id;

        const heading = document.createElement("h3");

        heading.textContent = task.title;

        heading.title = "Double-click to edit task";

        const priority = document.createElement("span");

        priority.className =
            "priority-" + task.priority.toLowerCase();

        priority.textContent = task.priority;

        const date = document.createElement("p");

        date.textContent = task.dueDate
            ? "Due: " + task.dueDate
            : "No due date";

        // Action buttons

        const actions = document.createElement("div");

        actions.className = "task-actions";

        const leftButton = document.createElement("button");

        leftButton.type = "button";

        leftButton.textContent = "← Move Left";

        leftButton.dataset.action = "left";

        leftButton.dataset.id = task.id;

        if (task.status === "todo") {

            leftButton.disabled = true;

        }

        const rightButton = document.createElement("button");

        rightButton.type = "button";

        rightButton.textContent = "Move Right →";

        rightButton.dataset.action = "right";

        rightButton.dataset.id = task.id;

        if (task.status === "done") {

            rightButton.disabled = true;

        }

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";

        deleteButton.textContent = "Delete";

        deleteButton.dataset.action = "delete";

        deleteButton.dataset.id = task.id;

        actions.append(
            leftButton,
            rightButton,
            deleteButton
        );

        card.append(
            heading,
            priority,
            date,
            actions
        );

        taskList.appendChild(card);

    });

    // Update column counts using all tasks

    statuses.forEach(status => {

        const count = tasks.filter(
            task => task.status === status
        ).length;

        document.getElementById(
            status + "Count"
        ).textContent = `(${count})`;

    });

}

// 5. Add new task

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = titleInput.value.trim();

    if (title === "") {

        alert("Please enter a task title!");

        titleInput.focus();

        return;

    }

    const newTask = {

        id: Date.now(),

        title: title,

        priority: priorityInput.value,

        dueDate: dateInput.value,

        status: "todo"

    };

    tasks.push(newTask);

    // Save changes

    saveTasks();

    form.reset();

    render();

});

// 6. Move and Delete tasks

board.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const taskId = Number(button.dataset.id);

    const action = button.dataset.action;

    const task = tasks.find(
        task => task.id === taskId
    );

    if (!task) return;

    // Move left

    if (action === "left") {

        const currentIndex = statuses.indexOf(task.status);

        if (currentIndex > 0) {

            task.status = statuses[currentIndex - 1];

        }

    }

    // Move right

    else if (action === "right") {

        const currentIndex = statuses.indexOf(task.status);

        if (currentIndex < statuses.length - 1) {

            task.status = statuses[currentIndex + 1];

        }

    }

    // Delete task

    else if (action === "delete") {

        const confirmed = confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmed) return;

        tasks = tasks.filter(
            task => task.id !== taskId
        );

    }

    saveTasks();

    render();

});

// 7. Edit task title

board.addEventListener("dblclick", function(event) {

    const heading = event.target.closest(".task-card h3");

    if (!heading) return;

    const card = heading.closest(".task-card");

    const taskId = Number(card.dataset.id);

    const task = tasks.find(
        task => task.id === taskId
    );

    if (!task) return;

    const newTitle = prompt(
        "Edit task title:",
        task.title
    );

    if (newTitle === null) return;

    if (newTitle.trim() === "") {

        alert("Task title cannot be empty!");

        return;

    }

    task.title = newTitle.trim();

    saveTasks();

    render();

});

// 8. Search tasks live

searchInput.addEventListener("input", function() {

    render();

});

// 9. Filter tasks by priority

priorityFilter.addEventListener("change", function() {

    render();

});

// 10. Import sample tasks from public API

importTasksBtn.addEventListener("click", async function() {

    // Clear previous error

    errorMessage.textContent = "";

    // Show loading message

    loadingMessage.textContent = "Importing...";

    importTasksBtn.disabled = true;

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/todos?_limit=5"
        );

        if (!response.ok) {

            throw new Error("Failed to fetch sample tasks.");

        }

        const apiTasks = await response.json();

        if (!Array.isArray(apiTasks) || apiTasks.length === 0) {

            throw new Error("No sample tasks received.");

        }

        // Convert API data into our task format

        const importedTasks = apiTasks.map(item => ({

            id: Date.now() + Math.random(),

            title: item.title,

            priority: "Medium",

            dueDate: "",

            status: item.completed ? "done" : "todo"

        }));

        // Add imported tasks to existing tasks

        tasks.push(...importedTasks);

        saveTasks();

        render();

        loadingMessage.textContent = "5 sample tasks imported successfully!";

    } catch (error) {

        console.error("Import error:", error);

        errorMessage.textContent =
            "Unable to import tasks. Please check your internet connection and try again.";

    } finally {

        // Hide loading state

        if (errorMessage.textContent) {

            loadingMessage.textContent = "";

        }

        importTasksBtn.disabled = false;

    }

});

// 11. Clear Board (Optional Stretch Goal)

clearBoardBtn.addEventListener("click", function() {

    const confirmed = confirm(
        "Are you sure you want to clear the entire board?"
    );

    if (!confirmed) return;

    tasks = [];

    saveTasks();

    render();

    errorMessage.textContent = "";

    loadingMessage.textContent = "Board cleared successfully!";

});

// 12. Initial page load

loadTasks();

render();

console.log("Kanban Board JavaScript Connected!");
