-- =========================================================
-- AICTE - EduSkills Virtual Internship Project
-- Project: Student Management System
-- Candidate: Manjunath Reddy Dhanireddy
-- Institution: Sreenidhi Institute of Science & Technology
-- AICTE Student ID: STU6900b70370ce51761654531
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
INSERT INTO students (roll_no, full_name, email, phone_number, department, semester, cgpa, attendance, status)
VALUES 
('22SN1A0501', 'Manjunath Reddy Dhanireddy', 'manjunath.reddy@sreenidhi.edu.in', '+91 9876543210', 'Computer Science', 6, 9.42, 94.50, 'Active'),
('22SN1A0502', 'Aarav Sharma', 'aarav.sharma@sreenidhi.edu.in', '+91 9845123456', 'Computer Science', 6, 8.85, 91.00, 'Active'),
('22SN1A1201', 'Ananya Iyer', 'ananya.iyer@sreenidhi.edu.in', '+91 9712345678', 'Information Technology', 5, 9.15, 96.00, 'Active'),
('22SN1A0401', 'Rohan Verma', 'rohan.verma@sreenidhi.edu.in', '+91 9923456789', 'Electronics & Communication', 4, 8.40, 87.50, 'Active'),
('22SN1A7201', 'Pooja Hegde', 'pooja.hegde@sreenidhi.edu.in', '+91 9834567890', 'Data Science & AI', 6, 9.55, 98.00, 'Active'),
('22SN1A0301', 'Vikramaditya Rao', 'vikram.rao@sreenidhi.edu.in', '+91 9811223344', 'Mechanical Engineering', 6, 7.90, 82.00, 'Active'),
('21SN1A0588', 'Sneha Kulkarni', 'sneha.k@sreenidhi.edu.in', '+91 9744556677', 'Computer Science', 8, 9.20, 95.00, 'Graduated'),
('22SN1A1245', 'Karthik Nair', 'karthik.nair@sreenidhi.edu.in', '+91 9655443322', 'Information Technology', 5, 6.85, 68.00, 'Inactive');
