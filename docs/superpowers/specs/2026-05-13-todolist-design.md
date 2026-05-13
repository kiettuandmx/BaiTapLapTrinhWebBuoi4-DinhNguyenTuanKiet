# TodoList MVC Frontend Design

## Goal

Build a simple TodoList page inside the existing ASP.NET Core MVC app using:

- `Views/Home/Index.cshtml` for the page markup
- `wwwroot/css/todo.css` for styling
- `wwwroot/js/todo.js` for client-side behavior

The page will use plain HTML, CSS, and JavaScript for all TodoList interactions. No backend persistence is required. Data will live in a JavaScript array initialized with the sample tasks from the assignment.

## Visual Direction

The layout should stay close to the provided classroom sample:

- Large page title: `DANH SÁCH CÔNG VIỆC`
- A simple text action: `Tạo mới công việc`
- A clean table with four columns
- Action links shown inline as `Sửa | Chi tiết | Xoá`

Styling will borrow the tone of `DESIGN.md` without turning the page into a commerce landing page:

- White background with soft gray surfaces
- Strong black typography and thin gray borders
- High contrast links and buttons
- Minimal rounded corners
- Clear, centered modal overlays for create, edit, and detail

## Structure

### `Views/Home/Index.cshtml`

This page will contain:

- A top-level TodoList section container
- Header area with title and short supporting text
- `Tạo mới công việc` trigger button styled as a link
- Table shell with headers:
  - Mã công việc
  - Tên công việc
  - Trạng thái hoàn thành
  - Hành động
- Empty `<tbody>` for JavaScript rendering
- One reusable modal for create and edit
- One read-only modal for detail

### `wwwroot/css/todo.css`

This stylesheet will define:

- Color variables inspired by `DESIGN.md`
- Page spacing and readable type scale
- Table styling close to the screenshot
- Custom link/button styles
- Modal overlay, panel, form rows, and action buttons
- Responsive adjustments for smaller screens

### `wwwroot/js/todo.js`

This script will manage:

- Initial TodoList data
- Table rendering
- Create flow
- Edit flow
- Detail flow
- Delete confirmation
- Checkbox display for completion state

## Data Model

Each task object will use this shape:

```js
{
  id: 1,
  name: "Đi chợ",
  completed: true
}
```

Initial data:

```js
[
  { id: 1, name: "Đi chợ", completed: true },
  { id: 2, name: "Chơi thể thao", completed: false },
  { id: 3, name: "Chơi game", completed: false },
  { id: 4, name: "Học bài", completed: true }
]
```

## Behavior

### View list

- The page loads with the sample tasks rendered in the table.
- The completion column shows a disabled checkbox reflecting task state.

### Create task

- Clicking `Tạo mới công việc` opens a modal form.
- The form includes:
  - Task name input
  - Completed checkbox
- Saving creates a new task with an incremented id, updates the array, and re-renders the table.

### Edit task

- Clicking `Sửa` opens the same form modal in edit mode.
- The form is prefilled with the selected task.
- Saving updates the task in the array and re-renders the table.

### View detail

- Clicking `Chi tiết` opens a read-only modal.
- The modal shows:
  - Mã công việc
  - Tên công việc
  - Trạng thái

### Delete task

- Clicking `Xoá` prompts the user with a confirmation dialog.
- Confirming removes the task from the array and re-renders the table.

## Validation

- Task name cannot be empty.
- Trim leading and trailing whitespace before saving.
- If the name is empty after trimming, the form stays open and shows a small error message.

## Error Handling

- If a task id is not found during edit, detail, or delete, the script will safely return without breaking the page.
- Modal close actions will reset temporary form state.

## Testing Strategy

Because this is a browser-based UI inside MVC with no existing frontend test setup, implementation will focus on lightweight behavior verification:

- Manual verification in the browser for create, edit, detail, and delete
- Check that the initial sample data renders correctly
- Check that modal open/close behavior works
- Check that empty-name validation blocks saving

## Scope Boundaries

Included:

- Single-page TodoList UI
- In-memory JavaScript data
- Reusable modals
- Clean classroom-style design

Excluded:

- Database or backend storage
- Server-side form submission
- Search, filter, pagination, or authentication
