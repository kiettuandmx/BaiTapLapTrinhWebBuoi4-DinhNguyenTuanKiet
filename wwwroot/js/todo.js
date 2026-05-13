const tasks = [
  { id: 1, name: "Đi chợ", completed: true },
  { id: 2, name: "Chơi thể thao", completed: false },
  { id: 3, name: "Chơi game", completed: false },
  { id: 4, name: "Học bài", completed: true }
];

let editingTaskId = null;

const taskTableBody = document.getElementById("taskTableBody");
const createTaskButton = document.getElementById("createTaskButton");
const taskModal = document.getElementById("taskModal");
const detailModal = document.getElementById("detailModal");
const taskModalTitle = document.getElementById("taskModalTitle");
const taskForm = document.getElementById("taskForm");
const taskIdInput = document.getElementById("taskId");
const taskNameInput = document.getElementById("taskName");
const taskCompletedInput = document.getElementById("taskCompleted");
const taskFormError = document.getElementById("taskFormError");
const detailTaskId = document.getElementById("detailTaskId");
const detailTaskName = document.getElementById("detailTaskName");
const detailTaskStatus = document.getElementById("detailTaskStatus");

function getNextTaskId() {
  return tasks.reduce((maxId, task) => Math.max(maxId, task.id), 0) + 1;
}

function getStatusLabel(completed) {
  return completed ? "Đã hoàn thành" : "Chưa hoàn thành";
}

function resetTaskForm() {
  editingTaskId = null;
  taskIdInput.value = "";
  taskForm.reset();
  taskFormError.hidden = true;
}

function openTaskModal(mode, task) {
  resetTaskForm();

  if (mode === "edit" && task) {
    editingTaskId = task.id;
    taskIdInput.value = String(task.id);
    taskNameInput.value = task.name;
    taskCompletedInput.checked = task.completed;
    taskModalTitle.textContent = "Sửa công việc";
  } else {
    taskModalTitle.textContent = "Tạo mới công việc";
  }

  taskModal.hidden = false;
  document.body.style.overflow = "hidden";
  taskNameInput.focus();
}

function closeTaskModal() {
  taskModal.hidden = true;
  document.body.style.overflow = "";
  resetTaskForm();
}

function openDetailModal(task) {
  if (!task) {
    return;
  }

  detailTaskId.textContent = String(task.id);
  detailTaskName.textContent = task.name;
  detailTaskStatus.textContent = getStatusLabel(task.completed);
  detailModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeDetailModal() {
  detailModal.hidden = true;
  document.body.style.overflow = "";
}

function findTaskById(taskId) {
  return tasks.find((task) => task.id === taskId);
}

function renderTasks() {
  if (!taskTableBody) {
    return;
  }

  if (tasks.length === 0) {
    taskTableBody.innerHTML = `
      <tr>
        <td colspan="4" class="todo-empty-state">Chưa có công việc nào. Hãy tạo công việc đầu tiên.</td>
      </tr>
    `;
    return;
  }

  const rows = tasks.map((task) => `
    <tr>
      <td class="todo-id-cell">${task.id}</td>
      <td>${task.name}</td>
      <td class="todo-status-cell">
        <label class="todo-status-indicator">
          <input type="checkbox" ${task.completed ? "checked" : ""} disabled aria-label="${getStatusLabel(task.completed)}" />
          <span class="todo-status-text">${getStatusLabel(task.completed)}</span>
        </label>
      </td>
      <td class="todo-actions-cell">
        <button type="button" class="todo-action-link" data-action="edit" data-id="${task.id}">Sửa</button>
        <span>|</span>
        <button type="button" class="todo-action-link" data-action="detail" data-id="${task.id}">Chi tiết</button>
        <span>|</span>
        <button type="button" class="todo-action-link" data-action="delete" data-id="${task.id}">Xoá</button>
      </td>
    </tr>
  `);

  taskTableBody.innerHTML = rows.join("");
}

function handleTaskSubmit(event) {
  event.preventDefault();

  const trimmedName = taskNameInput.value.trim();
  if (!trimmedName) {
    taskFormError.hidden = false;
    taskNameInput.focus();
    return;
  }

  taskFormError.hidden = true;

  if (editingTaskId === null) {
    tasks.push({
      id: getNextTaskId(),
      name: trimmedName,
      completed: taskCompletedInput.checked
    });
  } else {
    const task = findTaskById(editingTaskId);
    if (!task) {
      closeTaskModal();
      return;
    }

    task.name = trimmedName;
    task.completed = taskCompletedInput.checked;
  }

  renderTasks();
  closeTaskModal();
}

function handleTableClick(event) {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) {
    return;
  }

  const taskId = Number(actionButton.dataset.id);
  const task = findTaskById(taskId);
  if (!task) {
    return;
  }

  switch (actionButton.dataset.action) {
    case "edit":
      openTaskModal("edit", task);
      break;
    case "detail":
      openDetailModal(task);
      break;
    case "delete":
      if (window.confirm(`Bạn có chắc muốn xoá công việc "${task.name}" không?`)) {
        const taskIndex = tasks.findIndex((item) => item.id === taskId);
        if (taskIndex === -1) {
          return;
        }

        tasks.splice(taskIndex, 1);
        renderTasks();
      }
      break;
    default:
      break;
  }
}

function handleEscapeKey(event) {
  if (event.key !== "Escape") {
    return;
  }

  if (!taskModal.hidden) {
    closeTaskModal();
  }

  if (!detailModal.hidden) {
    closeDetailModal();
  }
}

if (createTaskButton && taskForm && taskTableBody) {
  createTaskButton.addEventListener("click", () => openTaskModal("create"));
  taskForm.addEventListener("submit", handleTaskSubmit);
  taskTableBody.addEventListener("click", handleTableClick);

  document.querySelectorAll("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", closeTaskModal);
  });

  document.querySelectorAll("[data-close-detail-modal]").forEach((button) => {
    button.addEventListener("click", closeDetailModal);
  });

  document.addEventListener("keydown", handleEscapeKey);
  renderTasks();
}
