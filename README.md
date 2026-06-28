# 📝 Task Manager

A clean, responsive Task Manager web application built with vanilla HTML, CSS, and JavaScript. Manage your daily tasks with priority levels, due day tracking, and real-time status updates.

---

## 🚀 Features

- **Add Tasks** — Create tasks with a title, priority level (Low / Medium / High), and due days

- **Task Status Tracking** — Tasks are marked as `Pending`, `Completed`, or `Overdue` automatically

- **Auto Overdue Detection** — A daily interval checks due days and marks tasks as `Overdue` when days reach zero

- **Complete & Delete Actions** — Mark tasks as completed or remove them with a custom confirmation dialog

- **Filter Tasks** — Filter task list by All / Completed / Pending status

- **Persistent Storage** — All tasks are saved in `localStorage`, so data is retained even after page refresh

- **Custom Alert & Confirm UI** — Replaced default browser `alert()` and `confirm()` with styled custom popups

- **Responsive Design** — Mobile-friendly layout with an offcanvas sidebar for smaller screens

- **Sidebar Navigation** — Fixed sidebar with dropdown menu for desktop; collapsible offcanvas menu for mobile

---

## 🛠️ Tech Stack

| Technology | Usage |

|---|---|

| HTML5 | Structure & Markup |

| CSS3 | Styling & Responsive Layout |

| JavaScript (Vanilla) | Logic, DOM Manipulation, localStorage |

| Bootstrap 5 | Grid, Components, Offcanvas, Dropdowns |

| Bootstrap Icons | UI Icons |

| Google Fonts (Playfair Display) | Typography |

---

## 📁 Project Structure

```

Task2/

├── Home.html        # Main HTML file

├── Home.css         # Stylesheet

└── Home.js          # JavaScript logic

```

---

## ⚙️ How It Works

1. Enter a **Task Title**, select a **Priority**, and enter the number of **Due Days**

2. Click **Add Task** — task gets saved to `localStorage` and displayed in the table

3. Click ✅ to mark a task as **Completed**

4. Click 🗑️ to **Delete** a task (with confirmation prompt)

5. Use the **Filter** button to view All / Completed / Pending tasks

6. Every 24 hours, due days automatically decrease by 1 — tasks with 0 days remaining are marked **Overdue** (highlighted in red)

---

## 📱 Responsive Behavior

| Screen | Behavior |

|---|---|

| Desktop (≥768px) | Fixed sidebar with navigation |

| Mobile (<768px) | Top navbar with offcanvas slide-in menu |

---

## 🔧 Setup & Run

No installation or build tools required.

1. Clone or download the project

2. Open `Home.html` directly in any modern browser

3. That's it — fully functional with no dependencies to install

```bash

git clone https://github.com/your-username/task-manager.git

cd task-manager/Task2

open Home.html

```

---

## 🎨 Color Palette

| Role | Color |

|---|---|

| Primary Dark | `#2E2040` |

| Accent / Brand | `#A21668` |

| Navbar Background | `#1E1D30` |

| Success | `#28a745` |

| Danger | `#dc3545` |

---

## 🙋‍♂️ Author

**Arun Prasath**

Software Developer

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

