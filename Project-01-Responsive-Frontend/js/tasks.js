const STORAGE_KEY = "taskflow.tasks.v1";

/**
 * Load saved tasks from browser localStorage.
 */
export function loadTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    if (!savedTasks) {
      return [];
    }

    const tasks = JSON.parse(savedTasks);

    return Array.isArray(tasks) ? tasks : [];
  } catch (error) {
    console.error("Unable to load tasks:", error);
    return [];
  }
}

/**
 * Save the current task collection.
 */
export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch (error) {
    console.error("Unable to save tasks:", error);
    return false;
  }
}

/**
 * Create a new task object.
 */
export function createTask({
  title,
  description = "",
  priority = "medium",
  dueDate = "",
}) {
  const now = new Date().toISOString();

  return {
    id: crypto.randomUUID(),
    title: title.trim(),
    description: description.trim(),
    priority,
    dueDate,
    completed: false,
    createdAt: now,
    updatedAt: now,
  };
}

/**
 * Update an existing task.
 */
export function updateTask(tasks, taskId, updates) {
  return tasks.map((task) => {
    if (task.id !== taskId) {
      return task;
    }

    return {
      ...task,
      ...updates,
      title: updates.title !== undefined ? updates.title.trim() : task.title,
      description:
        updates.description !== undefined
          ? updates.description.trim()
          : task.description,
      updatedAt: new Date().toISOString(),
    };
  });
}

/**
 * Delete a task using its unique ID.
 */
export function deleteTask(tasks, taskId) {
  return tasks.filter((task) => task.id !== taskId);
}

/**
 * Toggle a task between completed and pending.
 */
export function toggleTask(tasks, taskId) {
  return tasks.map((task) => {
    if (task.id !== taskId) {
      return task;
    }

    return {
      ...task,
      completed: !task.completed,
      updatedAt: new Date().toISOString(),
    };
  });
}

/**
 * Calculate dashboard statistics.
 */
export function getTaskStats(tasks) {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;

  return {
    total,
    pending,
    completed,
  };
}

/**
 * Get today's date in local YYYY-MM-DD format.
 */
function getTodayDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

/**
 * Filter and sort tasks for the selected dashboard view.
 */
export function filterTasks(
  tasks,
  { view = "dashboard", search = "", priority = "all" } = {},
) {
  let filteredTasks = [...tasks];

  // Filter by selected navigation view.
  if (view === "today") {
    filteredTasks = filteredTasks.filter(
      (task) => task.dueDate === getTodayDate(),
    );
  } else if (view === "completed") {
    filteredTasks = filteredTasks.filter((task) => task.completed);
  }

  // Filter by priority.
  if (priority !== "all") {
    filteredTasks = filteredTasks.filter((task) => task.priority === priority);
  }

  // Search in task title and description.
  const searchTerm = search.trim().toLowerCase();

  if (searchTerm) {
    filteredTasks = filteredTasks.filter((task) => {
      const title = task.title.toLowerCase();
      const description = task.description.toLowerCase();

      return title.includes(searchTerm) || description.includes(searchTerm);
    });
  }

  // Sort by due date, with tasks without dates at the end.
  filteredTasks.sort((a, b) => {
    if (!a.dueDate && !b.dueDate) {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }

    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;

    return a.dueDate.localeCompare(b.dueDate);
  });

  return filteredTasks;
}
