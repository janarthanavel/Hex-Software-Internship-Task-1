// Elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");

const incompleteList = document.getElementById("incompleteList");
const completedList = document.getElementById("completedList");

const navLinks = document.querySelectorAll("nav a");
const pages = document.querySelectorAll(".page");

// Switch pages
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    pages.forEach(page => {
      page.classList.remove("active");
      if (page.id === link.dataset.page) {
        page.classList.add("active");
      }
    });
  });
});

// Add a task
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = taskText;
  li.appendChild(span);

  // Complete button
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✔";
  completeBtn.addEventListener("click", () => {
    li.classList.add("completed");
    completedList.appendChild(li);
    completeBtn.remove(); // remove complete button
  });
  li.appendChild(completeBtn);

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.style.background = "#dc3545";
  deleteBtn.addEventListener("click", () => li.remove());
  li.appendChild(deleteBtn);

  incompleteList.appendChild(li);

  taskInput.value = "";
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

// Delete all tasks
deleteAllBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to delete all tasks?")) {
    incompleteList.innerHTML = "";
    completedList.innerHTML = "";
  }
});
