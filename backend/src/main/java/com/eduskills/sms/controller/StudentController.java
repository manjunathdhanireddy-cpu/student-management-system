package com.eduskills.sms.controller;

import com.eduskills.sms.entity.Student;
import com.eduskills.sms.service.StudentService;

import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/students")
@CrossOrigin(origins = {
    "http://localhost:5500",
    "http://127.0.0.1:5500",
    "https://manjunathdhanireddy-cpu.github.io"
})
public class StudentController {

    @Autowired
    private StudentService studentService;

    // Get all students
    @GetMapping
    public List<Student> getAllStudents() {
        return studentService.getAllStudents();
    }

    // Get student by ID
    @GetMapping("/{id}")
    public Student getStudentById(@PathVariable Long id) {
        return studentService.getStudentById(id);
    }

    // Create a new student
    @PostMapping
    public ResponseEntity<Student> createStudent(
            @Valid @RequestBody Student student) {

        Student savedStudent = studentService.saveStudent(student);

        return new ResponseEntity<>(
                savedStudent, HttpStatus.CREATED);
    }
    // Update an existing student
    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(
            @PathVariable Long id,
            @Valid @RequestBody Student studentDetails) {

        Student updatedStudent =
                studentService.updateStudent(id, studentDetails);

        return ResponseEntity.ok(updatedStudent);
    }

    // Delete a student
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Boolean>> deleteStudent(
            @PathVariable Long id) {

        studentService.deleteStudent(id);

        Map<String, Boolean> response = new HashMap<>();
        response.put("deleted", Boolean.TRUE);

        return ResponseEntity.ok(response);
    }

    // Search students
    @GetMapping("/search")
    public List<Student> searchStudents(
            @RequestParam("q") String query) {

        return studentService.searchStudents(query);
    }

    // Get student statistics
    @GetMapping("/stats")
    public Map<String, Object> getStats() {

        Map<String, Object> stats = new HashMap<>();

        stats.put("totalStudents",
                studentService.getAllStudents().size());

        stats.put("averageCGPA",
                studentService.getAverageCGPA());

        stats.put("averageAttendance",
                studentService.getAverageAttendance());

        return stats;
    }
}