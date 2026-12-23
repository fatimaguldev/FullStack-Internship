# TaskFlow — Design Decisions

## 1. Design Approach

TaskFlow follows a clean, minimal, and user-friendly design approach. The main goal is to make task management simple while maintaining a professional appearance across different devices.

The interface uses a warm color palette, organized layouts, clear typography, and consistent spacing.

## 2. Color Palette

The project uses the following brand colors:

| Color | Hex Code | Purpose |
|---|---|---|
| Mocha Mousse | `#A68A7B` | Brand identity and visual accents |
| Ethereal Blue | `#ADD4E0` | Soft highlights and supporting elements |
| Moonlit Grey | `#F2F0EA` | Sidebar and background elements |

Additional neutral colors are used for text, borders, and surfaces to maintain readability.

## 3. Typography

Two Google Fonts are used:

- **Inter:** Used for headings and important interface elements.
- **Open Sans:** Used for body text and general content.

Fluid font sizing with CSS `clamp()` helps typography adjust across different screen sizes.

## 4. Layout Decisions

### CSS Grid
CSS Grid is used for major page layouts and dashboard statistics because it provides a structured way to organize content.

### Flexbox
Flexbox is used for smaller components, including navigation elements, task cards, toolbars, and buttons.

### Responsive Design
The application follows a mobile-first approach.

Responsive breakpoints are used to adjust the layout for mobile, tablet, and desktop screens.

## 5. Navigation Design

A sidebar provides access to the application's main sections.

On smaller screens, the sidebar becomes an off-canvas navigation menu that can be opened and closed using a menu button.

A top navigation bar provides workspace context and profile information.

## 6. Task Management Interface

Tasks are displayed in individual cards to make information easy to scan.

Each task can include:

- Task title
- Description
- Priority level
- Due date
- Completion status
- Edit and delete actions

Priority levels use different visual indicators to help users identify important tasks.

## 7. Modal Design

A modal form is used for creating and editing tasks.

This approach allows users to manage tasks without navigating away from the main dashboard.

Keyboard accessibility is supported through focus management, Escape-key handling, and focus restoration.

## 8. Data Storage

Browser Local Storage is used to save task information.

This decision allows task data to remain available after refreshing or reopening the application without requiring a backend server or database.

## 9. Accessibility Decisions

The following practices are incorporated:

- Semantic HTML elements.
- Accessible labels for controls.
- Keyboard-accessible navigation and modal interactions.
- Visible focus states.
- Readable typography and color choices.
- Reduced-motion support.

## 10. Performance Decisions

The project avoids unnecessary frameworks and dependencies.

Other decisions include:

- Lightweight vanilla JavaScript.
- Separate CSS and JavaScript files.
- Responsive CSS layouts.
- Minimal external dependencies.
- Efficient browser-based data storage.

## 11. Final Design Goal

The final design aims to balance usability, accessibility, responsiveness, and performance while providing a consistent experience across mobile, tablet, and desktop devices.