package com.eduskills.sms.service;

import com.eduskills.sms.entity.Student;
import com.eduskills.sms.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Student Business Service Layer
 * AICTE - EduSkills Virtual Internship: Week 7 Spring Framework
 */
@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with ID: " + id));
    }

    public Student getStudentByRollNo(String rollNo) {
        return studentRepository.findByRollNo(rollNo)
                .orElseThrow(() -> new RuntimeException("Student not found with Roll No: " + rollNo));
    }

    public Student saveStudent(Student student) {
        if (studentRepository.findByRollNo(student.getRollNo()).isPresent()) {
            throw new IllegalArgumentException("Student with Roll No " + student.getRollNo() + " already exists!");
        }
        return studentRepository.save(student);
    }

    public Student updateStudent(Long id, Student studentDetails) {
        Student student = getStudentById(id);
        student.setFullName(studentDetails.getFullName());
        student.setEmail(studentDetails.getEmail());
        student.setPhoneNumber(studentDetails.getPhoneNumber());
        student.setDepartment(studentDetails.getDepartment());
        student.setSemester(studentDetails.getSemester());
        student.setCgpa(studentDetails.getCgpa());
        student.setAttendance(studentDetails.getAttendance());
        student.setStatus(studentDetails.getStatus());
        return studentRepository.save(student);
    }

    public void deleteStudent(Long id) {
        Student student = getStudentById(id);
        studentRepository.delete(student);
    }

    public List<Student> searchStudents(String query) {
        return studentRepository.findByFullNameContainingIgnoreCaseOrRollNoContainingIgnoreCase(query, query);
    }

    public Double getAverageCGPA() {
        return studentRepository.getAverageCGPA();
    }

    public Double getAverageAttendance() {
        return studentRepository.getAverageAttendance();
    }
}
