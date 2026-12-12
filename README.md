Student Management System

A Student Management System developed as part of the 8-Week AICTE – EduSkills Virtual Internship.

Technologies Used

Frontend

- HTML
- CSS
- JavaScript
- Bootstrap
- Chart.js

Backend

- Java
- Spring Boot
- Spring Data JPA
- Maven

Database

- MySQL

Features

- Add, view, update and delete student records
- Search and filter student records
- Dashboard statistics and charts
- Export student data to CSV and JSON
- Generate PDF reports
- LocalStorage fallback when the backend is unavailable

Project Structure

student-management-system/
├── backend/
│   ├── src/
│   └── pom.xml
├── css/
├── data/
├── js/
├── .github/
│   └── workflows/
├── index.html
├── report.html
└── README.md

Requirements

- Java JDK
- Maven
- MySQL Server
- MySQL Workbench (recommended)
- Git

Database Setup

1. Start MySQL Server.
2. Open MySQL Workbench.
3. Create the database:

CREATE DATABASE student_management_db;

Running the Backend

1. Clone the repository:

git clone https://github.com/manjunathdhanireddy-cpu/student-management-system.git

2. Open the project folder in VS Code.
3. Open a terminal and configure your database environment variables in PowerShell:

$env:DB_URL="jdbc:mysql://localhost:3306/student_management_db"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"

4. Navigate to the backend:

cd backend

5. Start Spring Boot:

mvn spring-boot:run

The backend runs at:

"http://localhost:8080"

API endpoint:

"http://localhost:8080/api/v1/students"

Running the Frontend

Open "index.html" using VS Code Live Server, or visit the deployed GitHub Pages website:

https://manjunathdhanireddy-cpu.github.io/student-management-system/

To use the database features, each visitor must run their own Spring Boot backend and MySQL database on their computer. Student records are stored in that visitor's own database.

If the backend is unavailable, the frontend uses browser LocalStorage as a fallback.

Important

- Never upload your ".env" file or database passwords to GitHub.
- Do not use real or confidential student information in the public demo.
- GitHub Pages hosts the frontend; it does not host the Spring Boot backend or MySQL database.

Internship Information

AICTE – EduSkills Virtual Internship
Institution: Sreenidhi Institute of Science & Technology
Branch: Computer Science and Engineering