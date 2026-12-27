
// Select the task input and task list
const taskInput = document.querySelector("#task-input");
const addTaskButton = document.querySelector("#add-task");
const taskList = document.querySelector("#task-list");

// Add a new task
function addTask() {
    const taskName = taskInput.value.trim();

    // Prevent empty tasks
    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    const taskItem = document.createElement("div");

    taskItem.classList.add("task-item");

    taskItem.innerHTML = `
        <span>${taskName}</span>
        <button class="complete-task">Complete</button>
        <button class="delete-task">Delete</button>
    `;

    // Add the task to the page
    taskList.appendChild(taskItem);

    // Clear the input
    taskInput.value = "";
}

// Listen for the Add Task button
addTaskButton.addEventListener("click", addTask);

// Handle task completion and deletion
taskList.addEventListener("click", function(event) {

    const taskItem = event.target.closest(".task-item");

    if (!taskItem) return;

    if (event.target.classList.contains("complete-task")) {
        taskItem.classList.toggle("completed-task");
    }

    if (event.target.classList.contains("delete-task")) {
        taskItem.remove();
    }

});
