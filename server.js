/**
 * Student Management System - Backend REST API Server
 * AICTE - EduSkills Virtual Internship Program
 * Student: Manjunath Reddy Dhanireddy (STU6900b70370ce51761654531)
 *
 * Runs with pure Node.js (Zero external npm dependencies needed!)
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'students.json');

// MIME types for static files
const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

// Default seed data
const DEFAULT_STUDENTS = [
  {
    id: "1",
    rollNo: "22SN1A0501",
    fullName: "Manjunath Reddy Dhanireddy",
    email: "manjunath.reddy@sreenidhi.edu.in",
    phone: "+91 9876543210",
    department: "Computer Science",
    semester: 6,
    cgpa: 9.42,
    attendance: 94.5,
    status: "Active"
  },
  {
    id: "2",
    rollNo: "22SN1A0502",
    fullName: "Aarav Sharma",
    email: "aarav.sharma@sreenidhi.edu.in",
    phone: "+91 9845123456",
    department: "Computer Science",
    semester: 6,
    cgpa: 8.85,
    attendance: 91.0,
    status: "Active"
  },
  {
    id: "3",
    rollNo: "22SN1A1201",
    fullName: "Ananya Iyer",
    email: "ananya.iyer@sreenidhi.edu.in",
    phone: "+91 9712345678",
    department: "Information Technology",
    semester: 5,
    cgpa: 9.15,
    attendance: 96.0,
    status: "Active"
  },
  {
    id: "4",
    rollNo: "22SN1A0401",
    fullName: "Rohan Verma",
    email: "rohan.verma@sreenidhi.edu.in",
    phone: "+91 9923456789",
    department: "Electronics & Communication",
    semester: 4,
    cgpa: 8.40,
    attendance: 87.5,
    status: "Active"
  },
  {
    id: "5",
    rollNo: "22SN1A7201",
    fullName: "Pooja Hegde",
    email: "pooja.hegde@sreenidhi.edu.in",
    phone: "+91 9834567890",
    department: "Data Science & AI",
    semester: 6,
    cgpa: 9.55,
    attendance: 98.0,
    status: "Active"
  },
  {
    id: "6",
    rollNo: "22SN1A0301",
    fullName: "Vikramaditya Rao",
    email: "vikram.rao@sreenidhi.edu.in",
    phone: "+91 9811223344",
    department: "Mechanical Engineering",
    semester: 6,
    cgpa: 7.90,
    attendance: 82.0,
    status: "Active"
  },
  {
    id: "7",
    rollNo: "21SN1A0588",
    fullName: "Sneha Kulkarni",
    email: "sneha.k@sreenidhi.edu.in",
    phone: "+91 9744556677",
    department: "Computer Science",
    semester: 8,
    cgpa: 9.20,
    attendance: 95.0,
    status: "Graduated"
  },
  {
    id: "8",
    rollNo: "22SN1A1245",
    fullName: "Karthik Nair",
    email: "karthik.nair@sreenidhi.edu.in",
    phone: "+91 9655443322",
    department: "Information Technology",
    semester: 5,
    cgpa: 6.85,
    attendance: 68.0,
    status: "Inactive"
  }
];

// Helper: Ensure data file exists
function ensureDataFile() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(DEFAULT_STUDENTS, null, 2), 'utf8');
  }
}

// Helper: Read students
function getStudents() {
  try {
    ensureDataFile();
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading students data file:', err);
    return [...DEFAULT_STUDENTS];
  }
}

// Helper: Save students
function saveStudents(students) {
  try {
    ensureDataFile();
    fs.writeFileSync(DATA_FILE, JSON.stringify(students, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error writing students data file:', err);
    return false;
  }
}

// Helper: Parse request body
function parseRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', err => reject(err));
  });
}

// Helper: Send JSON response with CORS headers
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
  res.end(JSON.stringify(data));
}

// Server Request Handler
const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // Handle CORS Preflight
  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '86400'
    });
    res.end();
    return;
  }

  const timestamp = new Date().toLocaleTimeString();
  console.log(`[${timestamp}] ${method} ${pathname}`);

  // -------------------------------------------------------------
  // API ENDPOINTS
  // -------------------------------------------------------------

  // Health check
  if (pathname === '/api/v1/health' && method === 'GET') {
    sendJSON(res, 200, {
      status: 'UP',
      server: 'EduSkills SMS Backend Server',
      timestamp: new Date().toISOString(),
      studentCount: getStudents().length
    });
    return;
  }

  // GET /api/v1/students/stats - Analytics summary
  if (pathname === '/api/v1/students/stats' && method === 'GET') {
    const list = getStudents();
    const total = list.length;
    const sumCGPA = list.reduce((acc, s) => acc + Number(s.cgpa || 0), 0);
    const sumAtt = list.reduce((acc, s) => acc + Number(s.attendance || 0), 0);
    const depts = new Set(list.map(s => s.department));

    sendJSON(res, 200, {
      totalStudents: total,
      averageCGPA: total > 0 ? (sumCGPA / total).toFixed(2) : 0,
      averageAttendance: total > 0 ? (sumAtt / total).toFixed(1) : 0,
      departmentCount: depts.size
    });
    return;
  }

  // POST /api/v1/students/reset - Reset to default seed records
  if (pathname === '/api/v1/students/reset' && method === 'POST') {
    saveStudents(DEFAULT_STUDENTS);
    console.log('Database reset to initial internship seed records.');
    sendJSON(res, 200, { message: 'Database reset successfully', students: DEFAULT_STUDENTS });
    return;
  }

  // GET /api/v1/students - Retrieve all students (with optional query search)
  if (pathname === '/api/v1/students' && method === 'GET') {
    let list = getStudents();
    const q = (parsedUrl.query.q || '').toLowerCase();
    const dept = parsedUrl.query.department;
    const status = parsedUrl.query.status;

    if (q) {
      list = list.filter(s =>
        s.fullName.toLowerCase().includes(q) ||
        s.rollNo.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q)
      );
    }
    if (dept) {
      list = list.filter(s => s.department === dept);
    }
    if (status) {
      list = list.filter(s => s.status === status);
    }

    sendJSON(res, 200, list);
    return;
  }

  // GET /api/v1/students/:id - Retrieve specific student
  const studentIdMatch = pathname.match(/^\/api\/v1\/students\/([^\/]+)$/);
  if (studentIdMatch && method === 'GET') {
    const id = studentIdMatch[1];
    const list = getStudents();
    const found = list.find(s => s.id === id || s.rollNo.toLowerCase() === id.toLowerCase());
    if (found) {
      sendJSON(res, 200, found);
    } else {
      sendJSON(res, 404, { error: 'Student not found with ID/RollNo: ' + id });
    }
    return;
  }

  // POST /api/v1/students - Add a new student
  if (pathname === '/api/v1/students' && method === 'POST') {
    try {
      const data = await parseRequestBody(req);
      if (!data.rollNo || !data.fullName || !data.email || !data.department) {
        sendJSON(res, 400, { error: 'Missing required fields: rollNo, fullName, email, department' });
        return;
      }

      const list = getStudents();
      const duplicate = list.find(s => s.rollNo.toLowerCase() === data.rollNo.trim().toLowerCase());
      if (duplicate) {
        sendJSON(res, 409, { error: `Student with Roll Number '${data.rollNo}' already exists!` });
        return;
      }

      const newStudent = {
        id: data.id || Date.now().toString(),
        rollNo: data.rollNo.trim(),
        fullName: data.fullName.trim(),
        email: data.email.trim(),
        phone: data.phone ? data.phone.trim() : '',
        department: data.department,
        semester: Number(data.semester) || 1,
        cgpa: parseFloat(data.cgpa) || 0.0,
        attendance: parseFloat(data.attendance) || 0.0,
        status: data.status || 'Active',
        createdAt: new Date().toISOString()
      };

      list.unshift(newStudent);
      saveStudents(list);
      console.log(`Registered new student: ${newStudent.fullName} (${newStudent.rollNo})`);
      sendJSON(res, 201, newStudent);
    } catch (err) {
      sendJSON(res, 400, { error: 'Invalid JSON payload' });
    }
    return;
  }

  // PUT /api/v1/students/:id - Update student record
  if (studentIdMatch && method === 'PUT') {
    try {
      const id = studentIdMatch[1];
      const data = await parseRequestBody(req);
      const list = getStudents();
      const idx = list.findIndex(s => s.id === id || s.rollNo.toLowerCase() === id.toLowerCase());

      if (idx === -1) {
        sendJSON(res, 404, { error: 'Student not found with ID: ' + id });
        return;
      }

      list[idx] = {
        ...list[idx],
        fullName: data.fullName !== undefined ? data.fullName.trim() : list[idx].fullName,
        email: data.email !== undefined ? data.email.trim() : list[idx].email,
        phone: data.phone !== undefined ? data.phone.trim() : list[idx].phone,
        department: data.department || list[idx].department,
        semester: data.semester !== undefined ? Number(data.semester) : list[idx].semester,
        cgpa: data.cgpa !== undefined ? parseFloat(data.cgpa) : list[idx].cgpa,
        attendance: data.attendance !== undefined ? parseFloat(data.attendance) : list[idx].attendance,
        status: data.status || list[idx].status,
        updatedAt: new Date().toISOString()
      };

      saveStudents(list);
      console.log(`Updated student record: ${list[idx].fullName} (${list[idx].rollNo})`);
      sendJSON(res, 200, list[idx]);
    } catch (err) {
      sendJSON(res, 400, { error: 'Invalid JSON payload' });
    }
    return;
  }

  // DELETE /api/v1/students/:id - Delete student record
  if (studentIdMatch && method === 'DELETE') {
    const id = studentIdMatch[1];
    const list = getStudents();
    const idx = list.findIndex(s => s.id === id || s.rollNo.toLowerCase() === id.toLowerCase());

    if (idx === -1) {
      sendJSON(res, 404, { error: 'Student not found with ID: ' + id });
      return;
    }

    const removed = list.splice(idx, 1)[0];
    saveStudents(list);
    console.log(`Deleted student: ${removed.fullName} (${removed.rollNo})`);
    sendJSON(res, 200, { deleted: true, student: removed });
    return;
  }

  // -------------------------------------------------------------
  // STATIC FILE SERVING (Fallback if opened via http://localhost:3000)
  // -------------------------------------------------------------
  let filePath = path.join(__dirname, pathname === '/' ? 'index.html' : pathname);

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Access-Control-Allow-Origin': '*'
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

// Start Server
ensureDataFile();
server.listen(PORT, () => {
  console.log('=============================================================');
  console.log(`  AICTE - EduSkills Student Management System Backend Server`);
  console.log(`  Candidate: Manjunath Reddy Dhanireddy (STU6900b70370ce51761654531)`);
  console.log(`  Server running live at: http://localhost:${PORT}`);
  console.log(`  REST API endpoint:      http://localhost:${PORT}/api/v1/students`);
  console.log(`  Health Check:           http://localhost:${PORT}/api/v1/health`);
  console.log('=============================================================');
});
