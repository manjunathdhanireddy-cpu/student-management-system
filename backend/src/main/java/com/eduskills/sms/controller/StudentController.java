package com.eduskills.sms.controller;

import com.eduskills.sms.entity.Student;
import com.eduskills.sms.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Spring Boot REST Controller
 * AICTE - EduSkills Virtual Internship: Week 7 & 8 Module
 * Endpoints for Student CRUD & Analytics
 */
@RestController
@RequestMapping("/api/v1/students")
@CrossOrigin(origins = "*") // Allows VS Code Live Server cross-origin requests
public class StudentController {

    @Autowired
    private StudentService studentService;

    // GET /api/v1/students - Retrieve all students
    @GetMapping
    public ResponseEntity<List<Student>> getAllStudents() {
        return ResponseEntity.ok(studentService.getAllStudents());
    }

    // GET /api/v1/students/{id} - Retrieve student by ID
    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable Long id) {
        return ResponseEntity.ok(studentService.getStudentById(id));
    }

    // POST /api/v1/students - Register a new student
    @PostMapping
    public ResponseEntity<Student> createStudent(@RequestBody Student student) {
        Student createdStudent = studentService.saveStudent(student);
        return new ResponseEntity<>(createdStudent, HttpStatus.CREATED);
    }

    // PUT /api/v1/students/{id} - Update an existing student
    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(@PathVariable Long id, @RequestBody Student studentDetails) {
        Student updatedStudent = studentService.updateStudent(id, studentDetails);
        return ResponseEntity.ok(updatedStudent);
    }

    // DELETE /api/v1/students/{id} - Delete a student
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Boolean>> deleteStudent(@PathVariable Long id) {
        studentService.deleteStudent(id);
        Map<String, Boolean> response = new HashMap<>();
        response.put("deleted", Boolean.TRUE);
        return ResponseEntity.ok(response);
    }

    // GET /api/v1/students/search?q={query}
    @GetMapping("/search")
    public ResponseEntity<List<Student>> searchStudents(@RequestParam("q") String query) {
        return ResponseEntity.ok(studentService.searchStudents(query));
    }

    // GET /api/v1/students/stats - Summary analytics
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalStudents", studentService.getAllStudents().size());
        stats.put("averageCGPA", studentService.getAverageCGPA());
        stats.put("averageAttendance", studentService.getAverageAttendance());
        return ResponseEntity.ok(stats);
    }
}
