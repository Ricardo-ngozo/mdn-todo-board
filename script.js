const STORAGE_KEY = "mdnTodoTasks";

const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const taskCount = document.querySelector("#taskCount");
const emptyState = document.querySelector("#emptyState");
const filterButtons = document.querySelectorAll(".filter-button");
const reflectionButton = document.querySelector("#reflectionButton");
const reflectionDialog = document.querySelector("#reflectionDialog");
const closeReflection = document.querySelector("#closeReflection");
const dueDateInput = document.querySelector("#dueDate"); // Nonkululeko

let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
  const savedTasks = localStorage.getItem(STORAGE_KEY);

  if (!savedTasks) {
    return [];
  }

  try {
    const parsedTasks = JSON.parse(savedTasks);
    return Array.isArray(parsedTasks) ? parsedTasks : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function getVisibleTasks() {
  if (currentFilter === "active") {
    return tasks.filter((task) => !task.completed);
  }

  if (currentFilter === "completed") {
    return tasks.filter((task) => task.completed);
  }

  return tasks;
}

function renderTasks() {
  const visibleTasks = getVisibleTasks();
  taskList.innerHTML = "";

  visibleTasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = task.completed ? "task-item completed" : "task-item";

    const today = new Date().toISOString().split("T")[0]; // Nonkululeko
    if (
      task.dueDate &&
      task.dueDate < today &&
      !task.completed
    ) {
      item.classList.add("overdue");
    }    

    const checkbox = document.createElement("input");
    checkbox.className = "task-check";
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.text} complete`);
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const text = document.createElement("div"); // Nonkululeko
    text.className = "task-text";
    text.innerHTML = `
     <strong>${task.text}</strong>
     <br>
     <small> Due: ${task.dueDate || "No due date"}</small>
     `; //Nonkululeko - Added due date display

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    item.append(checkbox, text, deleteButton);
    taskList.append(item);
  });

  const remainingTasks = tasks.filter((task) => !task.completed).length;
  const totalLabel = tasks.length === 1 ? "task" : "tasks";
  const remainingLabel = remainingTasks === 1 ? "active" : "active";
  taskCount.textContent = `${tasks.length} ${totalLabel}, ${remainingTasks} ${remainingLabel}`;
  emptyState.classList.toggle("show", visibleTasks.length === 0);
}

function addTask(text, dueDate) { // Nonkululeko
  tasks.push({
    id: `${Date.now()}-${Math.floor(Math.random() * 100000)}`,
    text,
    dueDate, // Nonkululeko - Store due date in task object
    completed: false,
  });

  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map((task) => {
    if (task.id === id) {
      return { ...task, completed: !task.completed };
    }

    return task;
  });

  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskText = taskInput.value.trim();

  if (!taskText) {
    return;
  }

  const dueDate = dueDateInput.value; // Nonkululeko
  addTask(taskText, dueDate); //Nonkululeko
  taskInput.value = "";
  dueDateInput.value = ""; // Nonkululeko
  taskInput.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      filterButton.classList.toggle("active", filterButton === button);
    });

    renderTasks();
  });
});

reflectionButton.addEventListener("click", () => {
  reflectionDialog.showModal();
});

closeReflection.addEventListener("click", () => {
  reflectionDialog.close();
});

renderTasks();