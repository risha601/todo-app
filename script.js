const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const completedCounter = document.getElementById("completed-counter");
const uncompletedCounter = document.getElementById("uncompleted-counter");
const addBtn = document.getElementById("input-button");

// counters update
function updateCounters() {
    const completed = document.querySelectorAll(".completed").length;
    const uncompleted = document.querySelectorAll("#list-container li:not(.completed)").length;

    completedCounter.textContent = completed;
    uncompletedCounter.textContent = uncompleted; 
}

// add task
function addTask() {
    const task = inputBox.value.trim();

    if (!task) {
        alert("Please write a task");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <input type="checkbox">
        <span class="task-text">${task}</span>
        <span class="delete-btn">Delete</span>
    `;

    listContainer.appendChild(li);
    inputBox.value = "";

    updateCounters();
}

// handle clicks
listContainer.addEventListener("click", function (e) {

    const li = e.target.closest("li");

    if (!li) return;

    const checkbox = li.querySelector("input");

    // delete
    if (e.target.classList.contains("delete-btn")) {
        li.remove();
        updateCounters();
    }

    // complete
    if (e.target.tagName === "INPUT") {
        li.classList.toggle("completed", checkbox.checked);
        updateCounters();
    }
});

// add button click
addBtn.addEventListener("click", addTask);

// enter key
inputBox.addEventListener("keyup", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});