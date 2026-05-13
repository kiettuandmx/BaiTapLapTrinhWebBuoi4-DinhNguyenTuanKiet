# TodoList Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page TodoList UI inside the existing ASP.NET Core MVC app using one Razor view plus separate CSS and JavaScript files, with in-memory CRUD behavior and modal dialogs.

**Architecture:** `Views/Home/Index.cshtml` will provide the static page shell, table structure, and modal markup. `wwwroot/css/todo.css` will style the page to match the classroom sample with a cleaner high-contrast look inspired by `DESIGN.md`, and `wwwroot/js/todo.js` will own all TodoList state, rendering, validation, and modal interactions in the browser.

**Tech Stack:** ASP.NET Core MVC, Razor view, plain HTML, plain CSS, vanilla JavaScript, browser `confirm`, Bootstrap layout baseline already included by the app.

---

## File Structure

- Modify: `Views/Home/Index.cshtml`
  - Replace the default welcome content with the TodoList page shell and modal markup.
- Create: `wwwroot/css/todo.css`
  - Add page-specific styles, color tokens, table styling, buttons, and modal styling.
- Create: `wwwroot/js/todo.js`
  - Add sample data, render logic, add/edit/detail/delete actions, and validation.
- Optional verify only: `Views/Shared/_Layout.cshtml`
  - Confirm the shared layout already supports page-level `Styles` and `Scripts` sections before wiring assets from the view.

### Task 1: Replace the Home view with the TodoList page shell

**Files:**
- Modify: `Views/Home/Index.cshtml`

- [ ] **Step 1: Write the failing test**

There is no automated frontend test harness in this MVC app, so the smallest practical failing check is to load the page and confirm the current markup does not contain the required TodoList title or table.

Expected current state:

```html
<h1 class="display-4">Welcome</h1>
```

- [ ] **Step 2: Run the failing check**

Run:

```powershell
Get-Content Views\Home\Index.cshtml
```

Expected: the file still shows the default welcome page instead of `DANH SÁCH CÔNG VIỆC`.

- [ ] **Step 3: Write the minimal implementation**

Replace the view body with:

```cshtml
@{
    ViewData["Title"] = "TodoList";
}

@section Styles {
    <link rel="stylesheet" href="~/css/todo.css" asp-append-version="true" />
}

<section class="todo-page">
    <div class="todo-hero">
        <p class="todo-kicker">Bài tập vận dụng</p>
        <h1 class="todo-title">DANH SÁCH CÔNG VIỆC</h1>
        <button type="button" class="todo-link-button" id="createTaskButton">Tạo mới công việc</button>
    </div>

    <div class="todo-table-wrap">
        <table class="todo-table" aria-label="Danh sách công việc">
            <thead>
                <tr>
                    <th>Mã công việc</th>
                    <th>Tên công việc</th>
                    <th>Trạng thái hoàn thành</th>
                    <th>Hành động</th>
                </tr>
            </thead>
            <tbody id="taskTableBody"></tbody>
        </table>
    </div>
</section>
```

Then add reusable modal markup and a `Scripts` section that loads `~/js/todo.js`.

- [ ] **Step 4: Run the verification check**

Run:

```powershell
Get-Content Views\Home\Index.cshtml
```

Expected: the view contains `DANH SÁCH CÔNG VIỆC`, the table headers, and `@section Styles` / `@section Scripts`.

- [ ] **Step 5: Commit**

```bash
git add Views/Home/Index.cshtml
git commit -m "feat: replace home view with todo shell"
```

### Task 2: Add TodoList page styles

**Files:**
- Create: `wwwroot/css/todo.css`

- [ ] **Step 1: Write the failing test**

The page-specific stylesheet does not exist yet.

- [ ] **Step 2: Run the failing check**

Run:

```powershell
Test-Path wwwroot\css\todo.css
```

Expected: `False`

- [ ] **Step 3: Write the minimal implementation**

Create a stylesheet with:

```css
:root {
  --todo-ink: #111111;
  --todo-canvas: #ffffff;
  --todo-soft: #f5f5f5;
  --todo-line: #d9d9d9;
  --todo-muted: #6b7280;
  --todo-link: #1151ff;
}

.todo-page {
  max-width: 1100px;
  margin: 0 auto;
  padding: 2rem 0 4rem;
}

.todo-title {
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 500;
  letter-spacing: -0.04em;
  color: var(--todo-ink);
}

.todo-table {
  width: 100%;
  border-collapse: collapse;
}

.todo-modal[hidden] {
  display: none;
}
```

Then expand it to cover table cells, action links, form controls, overlay, modal card, and responsive behavior.

- [ ] **Step 4: Run the verification check**

Run:

```powershell
Get-Content wwwroot\css\todo.css
```

Expected: the file exists and includes root color variables plus selectors for `.todo-page`, `.todo-table`, and `.todo-modal`.

- [ ] **Step 5: Commit**

```bash
git add wwwroot/css/todo.css
git commit -m "feat: add todo page styles"
```

### Task 3: Add client-side TodoList behavior

**Files:**
- Create: `wwwroot/js/todo.js`

- [ ] **Step 1: Write the failing test**

The page currently has no JavaScript file that can render the sample tasks or open modals.

- [ ] **Step 2: Run the failing check**

Run:

```powershell
Test-Path wwwroot\js\todo.js
```

Expected: `False`

- [ ] **Step 3: Write the minimal implementation**

Create a script with the initial data and render function:

```js
const tasks = [
  { id: 1, name: "Đi chợ", completed: true },
  { id: 2, name: "Chơi thể thao", completed: false },
  { id: 3, name: "Chơi game", completed: false },
  { id: 4, name: "Học bài", completed: true }
];

function renderTasks() {
  const tableBody = document.getElementById("taskTableBody");
  tableBody.innerHTML = "";
}

document.addEventListener("DOMContentLoaded", renderTasks);
```

Then extend it to:

- render all rows
- show disabled completion checkboxes
- open create/edit modal
- validate trimmed task names
- save create and edit changes back into the array
- open detail modal
- confirm before delete
- re-render after each mutation

- [ ] **Step 4: Run the verification check**

Run:

```powershell
Get-Content wwwroot\js\todo.js
```

Expected: the file exists and includes the sample task data, `renderTasks`, modal helpers, and CRUD handlers.

- [ ] **Step 5: Commit**

```bash
git add wwwroot/js/todo.js
git commit -m "feat: add todo list client behavior"
```

### Task 4: Verify the page behavior manually

**Files:**
- Verify: `Views/Home/Index.cshtml`
- Verify: `wwwroot/css/todo.css`
- Verify: `wwwroot/js/todo.js`

- [ ] **Step 1: Start the app locally**

Run:

```powershell
dotnet run
```

Expected: ASP.NET Core starts successfully and prints a local URL.

- [ ] **Step 2: Open the home page and verify initial rendering**

Check:

- The page title reads `DANH SÁCH CÔNG VIỆC`
- The table shows 4 sample tasks
- The checkboxes reflect the requested completion states
- The actions read `Sửa | Chi tiết | Xoá`

- [ ] **Step 3: Verify create and edit flows**

Check:

- Clicking `Tạo mới công việc` opens the form modal
- Saving an empty task name shows an error and does not close the modal
- Saving a valid task adds a new row with the next id
- Clicking `Sửa` opens the modal with existing data
- Saving changes updates the row correctly

- [ ] **Step 4: Verify detail and delete flows**

Check:

- Clicking `Chi tiết` opens a read-only modal with id, name, and completion status
- Clicking `Xoá` prompts for confirmation
- Confirming removes the selected row

- [ ] **Step 5: Commit**

```bash
git add Views/Home/Index.cshtml wwwroot/css/todo.css wwwroot/js/todo.js
git commit -m "feat: finish todo list page"
```
