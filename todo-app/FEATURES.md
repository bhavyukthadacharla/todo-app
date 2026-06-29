# Features & Functionalities

## Todo List Page (`/`)

### Create Todo
- Click **+ Add Todo** button to open a modal form.
- Fields: Title (required), Description, Priority, Due Date.

### View All Todos
- All todos are listed as cards showing title, priority badge, due date, and a short description preview.

### Filter Todos
- Three filter buttons: **All**, **Active**, **Completed**.
- Each button shows a count of todos in that category.

### Search Todos
- A search bar at the top filters todos in real time by title.

### Mark Complete / Incomplete
- Checkbox on each card toggles the completed state.
- Completed todos show a strikethrough on the title.

### Edit Todo
- Click **Edit** on any card to open the form pre-filled with existing data.
- All fields can be updated and saved.

### Delete Todo
- Click **Delete** on any card.
- A confirmation dialog appears before deleting.

### View Todo Detail
- Click **View** on any card to navigate to the detail page for that todo.

---

## Todo Detail Page (`/todo?id=<todoId>`)

- Accessed via the URL query parameter `id`.
- Displays full information: title, description, priority, status, due date, created at, last updated.
- **Mark Complete / Incomplete** button to toggle status directly from this page.
- **Edit** button opens the edit modal.
- **Delete** button removes the todo and redirects back to the list.
- **Back to all todos** link to return to the list page.

---

## Todo Fields

| Field       | Type    | Required | Description                          |
|-------------|---------|----------|--------------------------------------|
| title       | string  | Yes      | Short name for the todo              |
| description | string  | No       | Detailed notes about the todo        |
| priority    | enum    | No       | high / medium / low (default: medium)|
| dueDate     | date    | No       | Target completion date               |
| completed   | boolean | Auto     | Defaults to false on creation        |
| createdAt   | date    | Auto     | Set automatically on creation        |
| updatedAt   | date    | Auto     | Updated automatically on every edit  |

---

## Priority Badges

| Priority | Color  |
|----------|--------|
| High     | Red    |
| Medium   | Yellow |
| Low      | Green  |

---

## Data Storage

- Data is stored in `backend/data/todos.json`.
- Each todo has a unique ID generated using `uuid`.
- The file is created automatically if it does not exist when the server starts.
