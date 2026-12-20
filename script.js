
// 1. Store all tasks in an array

let tasks = [
    {
        id: 1,
        title: "Create Homepage",
        priority: "High",
        dueDate: "2026-12-25",
        status: "todo"
    },
    {
        id: 2,
        title: "Design Login Page",
        priority: "Medium",
        dueDate: "2026-12-27",
        status: "todo"
    },
    {
        id: 3,
        title: "Build Navigation Bar",
        priority: "High",
        dueDate: "2026-12-28",
        status: "doing"
    },
    {
        id: 4,
        title: "Style Buttons",
        priority: "Low",
        dueDate: "2026-12-29",
        status: "doing"
    },
    {
        id: 5,
        title: "Create HTML Structure",
        priority: "Low",
        dueDate: "2026-12-20",
        status: "done"
    },
    {
        id: 6,
        title: "Setup Project",
        priority: "Medium",
        dueDate: "2026-12-21",
        status: "done"
    }
];

// 2. Get HTML elements

const form = document.getElementById("taskForm");
const titleInput = document.getElementById("taskTitle");
const priorityInput = document.getElementById("taskPriority");
const dateInput = document.getElementById("taskDate");

const board = document.getElementById("board");

const statuses = ["todo", "doing", "done"];

// 3. Render function

function render() {

    const columns = document.querySelectorAll(".column");

    // Clear all columns before rendering

    columns.forEach(column => {
        column.querySelector(".task-list").innerHTML = "";
    });

    // Display tasks in their matching columns

    tasks.forEach(task => {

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

    // 4. Update column counts

    statuses.forEach(status => {

        const count = tasks.filter(
            task => task.status === status
        ).length;

        document.getElementById(
            status + "Count"
        ).textContent = `(${count})`;

    });

}

// 5. Add new task using form submit

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = titleInput.value.trim();

    // Reject empty titles

    if (title === "") {
        alert("Please enter a task title!");
        titleInput.focus();
        return;
    }

    // Create new task object

    const newTask = {

        id: Date.now(),

        title: title,

        priority: priorityInput.value,

        dueDate: dateInput.value,

        status: "todo"

    };

    // Add task to array

    tasks.push(newTask);

    // Clear form

    form.reset();

    // Update board

    render();

});

// 6. Event delegation for move and delete buttons

board.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const taskId = Number(button.dataset.id);

    const action = button.dataset.action;

    // Find selected task

    const task = tasks.find(
        task => task.id === taskId
    );

    if (!task) return;

    // Move task left

    if (action === "left") {

        const currentIndex = statuses.indexOf(task.status);

        if (currentIndex > 0) {

            task.status = statuses[currentIndex - 1];

        }

    }

    // Move task right

    else if (action === "right") {

        const currentIndex = statuses.indexOf(task.status);

        if (currentIndex < statuses.length - 1) {

            task.status = statuses[currentIndex + 1];

        }

    }

    // Delete task after confirmation

    else if (action === "delete") {

        const confirmed = confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmed) return;

        tasks = tasks.filter(
            task => task.id !== taskId
        );

    }

    // Refresh board

    render();

});

// 7. Optional stretch goal: Edit task title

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

    render();

});

// 8. Initial render

render();

console.log("Kanban Board JavaScript Connected!");