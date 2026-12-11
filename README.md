# Student Management System (SMS)
### 8-Week AICTE – EduSkills Virtual Internship Final Project

- **Candidate Name:** Manjunath Reddy Dhanireddy
- **AICTE Student ID:** `STU6900b70370ce51761654531`
- **Institution:** Sreenidhi Institute of Science & Technology
- **Program & Branch:** B.Tech (Computer Science and Engineering)
- **Internship Duration:** 8 Weeks (Jun 2026 - Jul 2026)
- **Supported by:** EduSkills Academy
- **Mentor:** Sagarabala Behera, Mentor, EduSkills Academy

---

## 🚀 Quick Start Guide (Run with Live Server & Backend Server)

### Step 1: Open the Project in VS Code
1. Open Visual Studio Code.
2. Click **File > Open Folder...**
3. Select this directory:
   `C:\Users\manjunath reddy\.gemini\antigravity\scratch\student-management-system`

---

### Step 2: Start the Backend REST API Server
The backend is built with pure Node.js (no `npm install` required!).
1. Open the built-in terminal in VS Code (`Ctrl + ~` or **Terminal > New Terminal**).
2. Run:
   ```bash
   node server.js
   ```
   *(Or on Windows, simply double-click [`start-server.bat`](file:///C:/Users/manjunath%20reddy/.gemini/antigravity/scratch/student-management-system/start-server.bat)).*
3. You will see:
   ```text
   =============================================================
     AICTE - EduSkills Student Management System Backend Server
     Candidate: Manjunath Reddy Dhanireddy (STU6900b70370ce51761654531)
     Server running live at: http://localhost:3000
     REST API endpoint:      http://localhost:3000/api/v1/students
     Health Check:           http://localhost:3000/api/v1/health
   =============================================================
   ```
4. All student registrations, updates, and deletions will be automatically persisted to disk in [`data/students.json`](file:///C:/Users/manjunath%20reddy/.gemini/antigravity/scratch/student-management-system/data/students.json).

---

### Step 3: Launch Frontend with "Live Server"
1. In the VS Code Explorer, right-click on [**`index.html`**](file:///C:/Users/manjunath%20reddy/.gemini/antigravity/scratch/student-management-system/index.html).
2. Select **"Open with Live Server"** (or press `Alt + L, Alt + O`).
3. Your browser will open `http://127.0.0.1:5500/index.html`.
4. You will see the green status badge:
   `🟢 Backend Online (Port 3000) - Loaded records live from Backend API`.
5. Any student you add, edit, or delete will make live REST API requests (`POST`, `PUT`, `DELETE`) directly to the backend server!

> **Note:** If you run without starting `node server.js`, the app gracefully switches to **Offline Mode (LocalStorage)** so you can still test all features seamlessly without error.

---

### Step 4: View & Print the Official AICTE Project Report
1. In VS Code, right-click on [**`report.html`**](file:///C:/Users/manjunath%20reddy/.gemini/antigravity/scratch/student-management-system/report.html) -> **"Open with Live Server"** (or click the yellow **"Project Report (PDF)"** navbar link in the live app).
2. Click **"Print / Save as PDF"** at the top right to print or export the 13-page formal report.

---

## 📁 Project Directory Structure

```text
student-management-system/
│
├── server.js             # Pure Node.js REST API Server (port 3000, zero-dependency)
├── start-server.bat      # Windows 1-click batch launcher for backend server
├── index.html            # Main Single-Page Web Application (Dashboard + Student Directory)
├── report.html           # 13-Page AICTE - EduSkills Virtual Internship Project Report (Print to PDF)
├── README.md             # Project documentation and quick start guide
│
├── data/
│   └── students.json     # Persistent database storage on backend disk
│
├── css/
│   └── style.css         # Custom modern styling, color schemes, responsive rules
│
├── js/
│   └── app.js            # JavaScript / jQuery logic: dual-mode REST fetch & LocalStorage CRUD
│
└── backend/              # Enterprise Java Spring Boot Architecture (Weeks 5 - 8)
    ├── Student.java           # JPA Entity with Hibernate validation annotations
    ├── StudentRepository.java # Spring Data JPA repository with custom queries
    ├── StudentService.java    # Business logic service layer
    ├── StudentController.java # Spring Boot REST Controller (@RestController)
    └── schema.sql             # Relational MySQL 8.0 database schema and seed data
```

---

## 📡 Backend REST API Specifications

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **`GET`** | `/api/v1/health` | Health check endpoint returning server status & timestamp |
| **`GET`** | `/api/v1/students` | Retrieve all student records (supports `?q=`, `?department=`, `?status=`) |
| **`GET`** | `/api/v1/students/:id` | Retrieve single student by ID or Roll Number |
| **`POST`** | `/api/v1/students` | Register new student (with duplicate roll number prevention) |
| **`PUT`** | `/api/v1/students/:id` | Update existing student record |
| **`DELETE`** | `/api/v1/students/:id` | Delete student record |
| **`GET`** | `/api/v1/students/stats` | Academic analytics (Avg CGPA, Avg Attendance, Department count) |
| **`POST`** | `/api/v1/students/reset` | Reset database to default AICTE demo records |

---

## 🌟 8-Week AICTE – EduSkills Curriculum Mapping

| Week | Module | Implementation Feature |
| :--- | :--- | :--- |
| **Week 1** | **HTML5** | Semantic structure (`<nav>`, `<main>`, `<section>`, `<footer>`), accessible modal registration forms, structured tables. |
| **Week 2** | **CSS3** | Modern color palette, custom responsive Flexbox/Grid layouts, badge pills, glassmorphism cards. |
| **Week 3** | **Bootstrap 5** | Responsive layout, Navbar, interactive Modals (Add, Edit, View), Progress bars, and Icons. |
| **Week 4** | **JavaScript & jQuery** | Full REST fetch integration, instant search, multi-criteria filtering, Chart.js visual graphs, and LocalStorage persistence. |
| **Week 5** | **Core Java** | Object-Oriented design, `Student` class model, collections, and input validation handling. |
| **Week 6** | **Advanced Java** | Multi-tier architecture, PreparedStatement queries, and RESTful service contracts. |
| **Week 7** | **Spring Boot** | REST API endpoints (`@GetMapping`, `@PostMapping`, `@PutMapping`, `@DeleteMapping`), dependency injection (`@Autowired`). |
| **Week 8** | **Hibernate & MySQL** | JPA Entity mappings (`@Entity`, `@Table`, `@Id`), ACID transactions, MySQL table constraints, and Git versioning. |
