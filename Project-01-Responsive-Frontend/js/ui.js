/**
 * TASKFLOW — USER INTERFACE MODULE
 * Handles rendering, DOM updates, and accessibility.
 */

/* Store the element that opened the modal. */
let modalReturnFocus = null;

/**
 * Format a date for display.
 */
function formatDate(dateString) {
  if (!dateString) return "No due date";

  const date = new Date(`${dateString}T00:00:00`);

  if (Number.isNaN(date.getTime())) return "Invalid date";

  return date.toLocaleDateString("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Find visible and interactive elements inside the modal.
 */
function getModalFocusableElements() {
  const modal = document.querySelector(".task-modal");

  if (!modal) return [];

  const elements = modal.querySelectorAll(
    'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
  );

  return Array.from(elements).filter((element) => {
    return (
      !element.hidden &&
      element.getAttribute("aria-hidden") !== "true" &&
      element.getClientRects().length > 0
    );
  });
}

/**
 * Keep keyboard focus inside the open modal.
 */
function handleModalKeydown(event) {
  const modal = document.getElementById("task-modal");

  if (!modal || modal.hidden) return;

  if (event.key === "Escape") {
    event.preventDefault();
    closeModal();
    return;
  }

  if (event.key !== "Tab") return;

  const focusableElements = getModalFocusableElements();

  if (focusableElements.length === 0) {
    event.preventDefault();
    return;
  }

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
}

/**
 * Create a task card safely using DOM methods.
 */
function createTaskCard(task) {
  const card = document.createElement("article");

  card.className = `task-card${task.completed ? " is-completed" : ""}`;
  card.dataset.taskId = task.id;

  const checkbox = document.createElement("input");

  checkbox.type = "checkbox";
  checkbox.className = "task-checkbox";
  checkbox.checked = task.completed;

  checkbox.setAttribute(
    "aria-label",
    `Mark ${task.title} as ${task.completed ? "pending" : "completed"}`,
  );

  checkbox.dataset.action = "toggle";

  const content = document.createElement("div");
  content.className = "task-content";

  const title = document.createElement("h3");
  title.className = "task-title";
  title.textContent = task.title;

  content.appendChild(title);

  if (task.description) {
    const description = document.createElement("p");

    description.className = "task-description";
    description.textContent = task.description;

    content.appendChild(description);
  }

  const meta = document.createElement("div");
  meta.className = "task-meta";

  const priority = document.createElement("span");

  priority.className = `priority-badge priority-${task.priority}`;
  priority.textContent =
    task.priority.charAt(0).toUpperCase() + task.priority.slice(1);

  const dueDate = document.createElement("span");

  dueDate.className = "task-due-date";
  dueDate.textContent = formatDate(task.dueDate);

  meta.append(priority, dueDate);
  content.appendChild(meta);

  const actions = document.createElement("div");
  actions.className = "task-actions";

  const editButton = document.createElement("button");

  editButton.type = "button";
  editButton.className = "task-action-button";
  editButton.textContent = "Edit";
  editButton.dataset.action = "edit";

  editButton.setAttribute("aria-label", `Edit ${task.title}`);

  const deleteButton = document.createElement("button");

  deleteButton.type = "button";
  deleteButton.className = "task-action-button task-delete-button";
  deleteButton.textContent = "Delete";
  deleteButton.dataset.action = "delete";

  deleteButton.setAttribute("aria-label", `Delete ${task.title}`);

  actions.append(editButton, deleteButton);

  card.append(checkbox, content, actions);

  return card;
}

/**
 * Render the task list.
 */
export function renderTasks(tasks, container) {
  container.replaceChildren();

  if (tasks.length === 0) {
    const emptyState = document.createElement("div");

    emptyState.className = "empty-state";

    const icon = document.createElement("div");

    icon.className = "empty-state-icon";
    icon.textContent = "✓";
    icon.setAttribute("aria-hidden", "true");

    const heading = document.createElement("h3");

    heading.textContent = "Nothing here for now";

    const message = document.createElement("p");

    message.textContent = "Your tasks will appear here when you add them.";

    emptyState.append(icon, heading, message);

    container.appendChild(emptyState);

    return;
  }

  const fragment = document.createDocumentFragment();

  tasks.forEach((task) => {
    fragment.appendChild(createTaskCard(task));
  });

  container.appendChild(fragment);
}

/**
 * Update dashboard statistics.
 */
export function updateStats(stats) {
  document.getElementById("total-tasks").textContent = stats.total;
  document.getElementById("pending-tasks").textContent = stats.pending;
  document.getElementById("completed-tasks").textContent = stats.completed;

  const allTasksLink = document.querySelector('[data-view="all"]');

  if (allTasksLink) {
    let counter = allTasksLink.querySelector(".nav-count");

    if (!counter) {
      counter = document.createElement("span");
      counter.className = "nav-count";
      allTasksLink.appendChild(counter);
    }

    counter.textContent = stats.total;

    counter.setAttribute("aria-label", `${stats.total} total tasks`);
  }
}

/**
 * Open the task modal.
 */
export function openModal(task = null) {
  const modal = document.getElementById("task-modal");
  const form = document.getElementById("task-form");
  const modalTitle = document.getElementById("modal-title");
  const titleInput = document.getElementById("task-title");

  /* Remember the button that opened the modal. */
  modalReturnFocus =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

  form.reset();

  if (task) {
    titleInput.value = task.title;
    document.getElementById("task-description").value = task.description || "";

    document.getElementById("task-priority").value = task.priority;

    document.getElementById("task-due-date").value = task.dueDate || "";

    modalTitle.textContent = "Edit task";
  } else {
    modalTitle.textContent = "Create a task";
  }

  modal.hidden = false;

  document.body.classList.add("modal-open");

  /* Activate keyboard accessibility. */
  modal.addEventListener("keydown", handleModalKeydown);

  /* Move focus into the modal. */
  titleInput.focus();
}

/**
 * Close the task modal.
 */
export function closeModal() {
  const modal = document.getElementById("task-modal");
  const form = document.getElementById("task-form");

  if (modal.hidden) return;

  modal.hidden = true;

  document.body.classList.remove("modal-open");

  modal.removeEventListener("keydown", handleModalKeydown);

  form.reset();

  /* Return focus to the original trigger when possible. */
  if (modalReturnFocus && modalReturnFocus.isConnected) {
    modalReturnFocus.focus();
  } else {
    document.getElementById("add-task-button").focus();
  }

  modalReturnFocus = null;
}

/**
 * Read task information from the form.
 */
export function getFormData() {
  return {
    title: document.getElementById("task-title").value.trim(),

    description: document.getElementById("task-description").value.trim(),

    priority: document.getElementById("task-priority").value,

    dueDate: document.getElementById("task-due-date").value,
  };
}

/**
 * Update the selected navigation item and heading.
 */
export function updateActiveView(view) {
  const headings = {
    dashboard: "Your tasks",
    all: "All tasks",
    today: "Today's tasks",
    completed: "Completed tasks",
  };

  document.querySelectorAll("[data-view]").forEach((item) => {
    const isActive = item.dataset.view === view;

    item.classList.toggle("active", isActive);

    if (item.matches("a, button")) {
      if (isActive) {
        item.setAttribute("aria-current", "page");
      } else {
        item.removeAttribute("aria-current");
      }
    }
  });

  document.getElementById("task-heading").textContent =
    headings[view] || "Your tasks";
}

/**
 * Close the mobile navigation.
 */
export function closeSidebar() {
  const sidebar = document.getElementById("sidebar");
  const layout = document.querySelector(".app-layout");
  const menuButton = document.getElementById("menu-toggle");

  sidebar.classList.remove("is-open");

  layout.classList.remove("sidebar-open");

  menuButton.setAttribute("aria-expanded", "false");
}

/**
 * Toggle the mobile navigation.
 */
export function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const layout = document.querySelector(".app-layout");
  const menuButton = document.getElementById("menu-toggle");

  const isOpen = sidebar.classList.toggle("is-open");

  layout.classList.toggle("sidebar-open", isOpen);

  menuButton.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    const firstLink = sidebar.querySelector("[data-view]");

    firstLink?.focus();
  } else {
    menuButton.focus();
  }
}
