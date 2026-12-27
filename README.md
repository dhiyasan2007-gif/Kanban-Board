# Kanban Task Board

A simple, interactive, and responsive Kanban Task Board built using HTML, CSS, and JavaScript to organize, manage, and track tasks efficiently.

## Features

### Task Management
- Three task columns: To Do, In Progress, and Done.
- Add new tasks dynamically.
- Task priority selection: Low, Medium, and High.
- Add due dates to tasks.
- Move tasks between columns.
- Delete tasks with confirmation.
- Edit task titles using double-click.
- Empty task title validation.
- Automatic task count updates.

### Week 3 Features
- Save tasks using Browser LocalStorage.
- Automatically load saved tasks when the page refreshes.
- Store and retrieve data using JSON.stringify() and JSON.parse().
- Import 5 sample tasks from a public API.
- Fetch API data using async/await.
- Convert API tasks into the application's task format.
- Display loading messages while importing tasks.
- Handle API errors using try/catch.
- Live search to filter tasks by title.
- Case-insensitive task searching.
- Search without modifying saved task data.

### Optional Stretch Goals
- Clear Board button to remove all tasks.
- Priority filter to display tasks based on priority level.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- DOM Manipulation
- Event Handling
- LocalStorage API
- JSON
- Fetch API
- Async/Await
- Try/Catch Error Handling

## API Used

Sample tasks are imported from JSONPlaceholder:

https://jsonplaceholder.typicode.com/todos?_limit=5

The application fetches five sample tasks and converts them into the Kanban board's task format.

## Project Structure

```text
Kanban-Board/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open index.html in a web browser.
4. Start adding and managing your tasks.
5. Use the Import Sample Tasks button to import tasks from the public API.
6. Refresh the browser to verify that tasks are saved.
7. Use the search box to find tasks quickly.

## Testing

The following functionalities should be tested:

- Add Task
- Empty Title Validation
- Move Tasks Between Columns
- Delete Task
- Edit Task
- Automatic Column Count Updates
- LocalStorage Save and Load
- Task Persistence After Page Refresh
- Import Sample Tasks from API
- Loading Message During API Request
- API Error Handling
- Live Task Search
- Case-Insensitive Search
- Priority Filtering
- Clear Board
- Empty LocalStorage Handling
- JavaScript Console Error Check

## Developed By

**Santhiya V**