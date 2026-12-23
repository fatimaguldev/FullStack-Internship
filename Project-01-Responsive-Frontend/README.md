# TaskFlow — Responsive Task Management App

TaskFlow is a simple, responsive task management web application designed to help users organize their daily activities, manage priorities, and track task completion.

The project was developed as **Project 01** of my DecodeLabs Full Stack Development Internship.

## Preview

TaskFlow provides a clean dashboard with task statistics, task management controls, and a responsive navigation interface.

## Features

- **Add Tasks:** Create new tasks with titles, descriptions, priorities, and due dates.
- **Edit Tasks:** Update existing task information.
- **Delete Tasks:** Remove tasks when they are no longer needed.
- **Complete Tasks:** Mark tasks as completed or incomplete.
- **Priority Management:** Organize tasks into High, Medium, and Low priority levels.
- **Search:** Find tasks quickly.
- **Filtering:** Filter tasks according to available criteria.
- **Local Storage:** Preserve task information after refreshing the browser.
- **Responsive Interface:** Adapt to mobile, tablet, and desktop screens.
- **Accessible Modal:** Manage tasks using keyboard-friendly interactions.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality |
| Local Storage | Persistent task data |
| CSS Grid | Main layout structure |
| Flexbox | Component alignment |

No frontend frameworks were used.

## Design System

The application uses a warm and minimal visual identity.

| Color | Hex Code |
|---|---|
| Mocha Mousse | `#A68A7B` |
| Ethereal Blue | `#ADD4E0` |
| Moonlit Grey | `#F2F0EA` |

Typography:
- Inter
- Open Sans

## Project Structure

```text
Project-01-Responsive-Frontend/
│
├── index.html
│
├── assets/
│   ├── images/
│   └── icons/
│
├── css/
│   ├── variables.css
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── app.js
│   ├── tasks.js
│   └── ui.js
│
├── docs/
│   ├── requirements.md
│   ├── design-decisions.md
│   ├── user-research.md
│   └── wireframe.md
│
└── README.md
```

## How to Run Locally

1. Clone the repository:

```bash
git clone https://github.com/fatimaguldev/FullStack-Internship.git
```

2. Open the project folder:

```text
Project-01-Responsive-Frontend
```

3. Open `index.html` in your browser or use the VS Code Live Server extension.

## Testing and Performance

The project was tested for:

- Task creation, editing, completion, and deletion.
- Search and filtering.
- Local Storage persistence.
- Responsive layouts on mobile, tablet, and desktop.
- Keyboard interaction with the task modal.

### Lighthouse Results

| Category | Score |
|---|---:|
| Performance | 100 |
| Accessibility | 95 |
| Best Practices | 100 |
| SEO | 100 |

*Scores represent the recorded desktop Lighthouse test and may vary between runs.*

## Documentation

Additional project documentation is available in the `docs/` directory:

- Requirements
- Design Decisions
- User Research
- Wireframe

## Author

**Fatima Fazal**

GitHub: [@fatimaguldev](https://github.com/fatimaguldev)

---

*Developed as part of the DecodeLabs Full Stack Development Internship.*