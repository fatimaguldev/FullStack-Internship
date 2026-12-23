
# TaskFlow — Low-Fidelity Wireframe

## 1. Wireframe Purpose

The wireframe defines the basic structure, content hierarchy,
and navigation of TaskFlow before final visual styling.

It focuses on layout and usability rather than colors,
decorations, and detailed visual components.

## 2. Desktop Layout

```text
+--------------------------------------------------------------+
| SIDEBAR           | TOPBAR                         PROFILE   |
|                   |------------------------------------------|
| TASKFLOW          |                                          |
|                   |         WELCOME SECTION                  |
| Workspace         |         Make room for                    |
|                   |         meaningful work.                 |
| Navigation        |                                          |
|                   |------------------------------------------|
| Overview          |                                          |
| All Tasks         |  +------------+ +------------+ +--------+|
| Today             |  | Total      | | Pending    | |Complete||
| Completed         |  | Tasks      | | Tasks      | | Tasks  ||
|                   |  +------------+ +------------+ +--------+|
|                   |                                          |
|                   |         YOUR TASKS                       |
|                   |                        [ + Add Task ]    |
|                   |                                          |
|                   |  [ Search Tasks       ] [ Priority ]     |
|                   |                                          |
|                   |  +------------------------------------+  |
|                   |  | Task title                 Actions |  |
|                   |  | Description                       |  |
|                   |  | Priority       Due date            |  |
|                   |  +------------------------------------+  |
|                   |                                          |
|                   | FOOTER                                   |
+--------------------------------------------------------------+
```

## 3. Mobile Layout

```text
+--------------------------------+
| MENU       TASKFLOW       USER  |
|--------------------------------|
|                                |
| Make room for                  |
| meaningful work.               |
|                                |
| +----------------------------+ |
| | Total Tasks                | |
| +----------------------------+ |
| | Pending Tasks              | |
| +----------------------------+ |
| | Completed Tasks            | |
| +----------------------------+ |
|                                |
| YOUR TASKS                     |
| [ + Add Task ]                 |
|                                |
| [ Search Tasks              ] |
| [ Priority Filter           ] |
|                                |
| +----------------------------+ |
| | Task Title                 | |
| | Description                | |
| | Priority       Due Date    | |
| | Edit              Delete   | |
| +----------------------------+ |
|                                |
| FOOTER                         |
+--------------------------------+
```

## 4. Main Interface Components

| Component | Purpose |
|---|---|
| Sidebar | Application navigation |
| Topbar | Workspace context and profile |
| Welcome section | Introduces the dashboard |
| Statistics | Displays task progress |
| Task toolbar | Search and priority filtering |
| Task list | Displays task information |
| Task modal | Creates and edits tasks |
| Footer | Displays application information |

## 5. Navigation Structure

- Overview: general task dashboard.
- All Tasks: complete task collection.
- Today: tasks due today.
- Completed: finished tasks.

## 6. Interaction Flow

### Creating a Task

User clicks Add Task
    -> Task modal opens
    -> User enters task details
    -> User submits form
    -> Task is added to the list
    -> Browser storage is updated

### Completing a Task

User selects completion checkbox
    -> Task status changes
    -> Statistics update
    -> Browser storage is updated

### Editing a Task

User clicks Edit
    -> Existing details appear in modal
    -> User modifies information
    -> Updated task is rendered
    -> Browser storage is updated

## 7. Responsive Layout Strategy

### Mobile
- Single-column content layout.
- Collapsible navigation.
- Stacked statistics.
- Flexible task controls.

### Tablet
- Adapted sidebar and content spacing.
- Two-column statistics where space permits.
- Flexible task rows.

### Desktop
- Sidebar and main-content grid.
- Three-column statistics.
- Wider task list and toolbar.

## 8. Conclusion

The wireframe establishes the structure of TaskFlow and provides
a foundation for the final responsive interface.
