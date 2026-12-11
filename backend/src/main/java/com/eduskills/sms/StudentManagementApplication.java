package com.eduskills.sms;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main Spring Boot Application Entry Point
 * AICTE - EduSkills Virtual Internship: Week 7 & 8 Module
 * Student: Manjunath Reddy Dhanireddy (STU6900b70370ce51761654531)
 * Institution: Sreenidhi Institute of Science & Technology
 */
@SpringBootApplication
public class StudentManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(StudentManagementApplication.class, args);
        System.out.println("=============================================================");
        System.out.println("  Spring Boot Student Management System is Running!");
        System.out.println("  Connected to MySQL Database: student_management_db");
        System.out.println("  API Endpoints available at: http://localhost:8080/api/v1/students");
        System.out.println("=============================================================");
    }
}
