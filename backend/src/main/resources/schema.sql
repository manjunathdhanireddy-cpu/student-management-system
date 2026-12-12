PS C:\Users\manjunath reddy\OneDrive\Desktop\project> Get-Content backend/src/main/resources/schema.sql
-- =========================================================
-- AICTE - EduSkills Virtual Internship Project
-- Project: Student Management System
-- Institution: Sreenidhi Institute of Science & Technology
-- Week 8: Hibernate ORM & MySQL Database Schema
-- =========================================================

CREATE DATABASE IF NOT EXISTS student_management_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE student_management_db;

-- Students Table
CREATE TABLE IF NOT EXISTS students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    roll_no VARCHAR(30) NOT NULL UNIQUE,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone_number VARCHAR(15),
    department VARCHAR(50) NOT NULL,
    semester INT NOT NULL CHECK (semester BETWEEN 1 AND 8),
    cgpa DECIMAL(3, 2) NOT NULL CHECK (cgpa >= 0.00 AND cgpa <= 10.00),
    attendance DECIMAL(5, 2) NOT NULL CHECK (attendance >= 0.00 AND attendance <= 100.00),
    status VARCHAR(20) NOT NULL DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_department (department),
    INDEX idx_roll_no (roll_no)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Seed Sample Records
-- INSERT IGNORE prevents duplicate-key errors when rerunning this script.
INSERT IGNORE INTO students
(roll_no, full_name, email, phone_number, department, semester, cgpa, attendance, status)
VALUES
('DEMO2026001', 'Demo Student One', 'student1@example.com', '+91 9000000001', 'Computer Science', 6, 9.42, 94.50, 'Active'),
('DEMO2026002', 'Aarav Kumar', 'student2@example.com', '+91 9000000002', 'Computer Science', 6, 8.85, 91.00, 'Active'),
('DEMO2026003', 'Ananya Rao', 'student3@example.com', '+91 9000000003', 'Information Technology', 5, 9.15, 96.00, 'Active'),
('DEMO2026004', 'Rohan Kumar', 'student4@example.com', '+91 9000000004', 'Electronics & Communication', 4, 8.40, 87.50, 'Active'),
('DEMO2026005', 'Pooja Sharma', 'student5@example.com', '+91 9000000005', 'Data Science & AI', 6, 9.55, 98.00, 'Active'),
('DEMO2026006', 'Vikram Rao', 'student6@example.com', '+91 9000000006', 'Mechanical Engineering', 6, 7.90, 82.00, 'Active'),
('DEMO2026007', 'Sneha Kumar', 'student7@example.com', '+91 9000000007', 'Computer Science', 8, 9.20, 95.00, 'Graduated'),
('DEMO2026008', 'Karthik Sharma', 'student8@example.com', '+91 9000000008', 'Information Technology', 5, 6.85, 68.00, 'Inactive');