package com.eduskills.sms.repository;

import com.eduskills.sms.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Spring Data JPA Repository
 * AICTE - EduSkills Virtual Internship: Week 7 & 8 Module
 */
@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    Optional<Student> findByRollNo(String rollNo);

    List<Student> findByDepartmentIgnoreCase(String department);

    List<Student> findByStatusIgnoreCase(String status);

    List<Student> findByFullNameContainingIgnoreCaseOrRollNoContainingIgnoreCase(String name, String rollNo);

    @Query("SELECT AVG(s.cgpa) FROM Student s")
    Double getAverageCGPA();

    @Query("SELECT AVG(s.attendance) FROM Student s")
    Double getAverageAttendance();
}
