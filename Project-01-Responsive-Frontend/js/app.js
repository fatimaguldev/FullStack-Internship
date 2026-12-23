/**
 * TASKFLOW — APPLICATION ENTRY POINT
 * Connects task data, UI rendering and user interactions.
 */

import {
  loadTasks,
  saveTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTask,
  getTaskStats,
  filterTasks,
} from "./tasks.js";

import {
  renderTasks,
  updateStats,
  openModal,
  closeModal,
  getFormData,
  updateActiveView,
  closeSidebar,
  toggleSidebar,
} from "./ui.js";

/* =========================================
   APPLICATION STATE
   ========================================= */

let tasks = loadTasks();

let currentView = "dashboard";

let editingTaskId = null;

/* =========================================
   DOM ELEMENTS
   ========================================= */

const taskList = document.getElementById("task-list");
const taskForm = document.getElementById("task-form");
const addTaskButton = document.getElementById("add-task-button");
const closeModalButton = document.getElementById("close-modal");
const cancelTaskButton = document.getElementById("cancel-task");
const searchInput = document.getElementById("task-search");
const priorityFilter = document.getElementById("priority-filter");
const menuToggle = document.getElementById("menu-toggle");
const appLayout = document.querySelector(".app-layout");

/* =========================================
   RENDER APPLICATION
   ========================================= */

/**
 * Refresh task list and dashboard statistics.
 */
function refreshUI() {
  const filteredTasks = filterTasks(tasks, {
    view: currentView,
    search: searchInput.value,
    priority: priorityFilter.value,
  });

  renderTasks(filteredTasks, taskList);

  updateStats(getTaskStats(tasks));
}

/**
 * Save changes and refresh the interface.
 */
function persistChanges() {
  const saved = saveTasks(tasks);

  if (!saved) {
    alert("Your changes could not be saved. Please check browser storage.");
  }

  refreshUI();
}

/* =========================================
   CREATE AND EDIT TASKS
   ========================================= */

/**
 * Open the form for creating a new task.
 */
addTaskButton.addEventListener("click", () => {
  editingTaskId = null;
  openModal();
});

/**
 * Handle task form submission.
 */
taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = getFormData();

  if (!formData.title) {
    document.getElementById("task-title").focus();
    return;
  }

  if (editingTaskId) {
    tasks = updateTask(tasks, editingTaskId, formData);
  } else {
    const newTask = createTask(formData);
    tasks.push(newTask);
  }

  persistChanges();

  editingTaskId = null;
  closeModal();
});

/**
 * Close modal using the close and cancel buttons.
 */
closeModalButton.addEventListener("click", () => {
  editingTaskId = null;
  closeModal();
});

cancelTaskButton.addEventListener("click", () => {
  editingTaskId = null;
  closeModal();
});

/**
 * Close the modal when clicking outside its content.
 */
document.getElementById("task-modal").addEventListener("click", (event) => {
  if (event.target.id === "task-modal") {
    editingTaskId = null;
    closeModal();
  }
});

/**
 * Close the modal with the Escape key.
 */
document.addEventListener("keydown", (event) => {
  const modal = document.getElementById("task-modal");

  if (event.key === "Escape" && !modal.hidden) {
    editingTaskId = null;
    closeModal();
  }
});

/* =========================================
   TASK CARD INTERACTIONS
   ========================================= */

/**
 * Handle edit and delete button clicks.
 */
taskList.addEventListener("click", (event) => {
  const actionButton = event.target.closest("[data-action]");

  if (!actionButton) return;

  const taskCard = actionButton.closest(".task-card");

  if (!taskCard) return;

  const taskId = taskCard.dataset.taskId;

  const task = tasks.find((item) => item.id === taskId);

  if (!task) return;

  const action = actionButton.dataset.action;

  if (action === "edit") {
    editingTaskId = taskId;
    openModal(task);
  }

  if (action === "delete") {
    const shouldDelete = confirm(
      `Are you sure you want to delete "${task.title}"?`,
    );

    if (!shouldDelete) return;

    tasks = deleteTask(tasks, taskId);
    persistChanges();
  }
});

/**
 * Handle task completion checkboxes.
 */
taskList.addEventListener("change", (event) => {
  if (!event.target.matches('[data-action="toggle"]')) {
    return;
  }

  const taskCard = event.target.closest(".task-card");

  if (!taskCard) return;

  tasks = toggleTask(tasks, taskCard.dataset.taskId);

  persistChanges();
});

/* =========================================
   SEARCH AND PRIORITY FILTER
   ========================================= */

searchInput.addEventListener("input", refreshUI);

priorityFilter.addEventListener("change", refreshUI);

/* =========================================
   SIDEBAR NAVIGATION
   ========================================= */

document.querySelectorAll("[data-view]").forEach((item) => {
  item.addEventListener("click", (event) => {
    event.preventDefault();

    currentView = item.dataset.view;

    updateActiveView(currentView);

    refreshUI();

    closeSidebar();
  });
});

/* =========================================
   MOBILE MENU
   ========================================= */

menuToggle.addEventListener("click", toggleSidebar);

/**
 * Close sidebar when clicking the dark overlay.
 */
appLayout.addEventListener("click", (event) => {
  if (
    event.target === appLayout &&
    appLayout.classList.contains("sidebar-open")
  ) {
    closeSidebar();
  }
});

/**
 * Close the mobile sidebar when switching to desktop width.
 */
window.addEventListener("resize", () => {
  if (window.innerWidth > 767) {
    closeSidebar();
  }
});

/* =========================================
   STORAGE SYNCHRONIZATION
   ========================================= */

/**
 * Refresh the app if tasks change in another browser tab.
 */
window.addEventListener("storage", (event) => {
  if (event.key === "taskflow.tasks.v1") {
    tasks = loadTasks();
    refreshUI();
  }
});

/* =========================================
   INITIALIZE APPLICATION
   ========================================= */

function initializeApp() {
  updateActiveView(currentView);
  refreshUI();

  console.log("TaskFlow initialized successfully.");
}

initializeApp();
