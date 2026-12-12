const API_BASE_URL = 'http://localhost:8080/api/v1';

// Initial Default Dataset (used as local fallback)
const INITIAL_STUDENTS = [
  {
    id: "1",
    rollNo: "22SN1A0501",
    fullName: "Demo Student",
    email: "demo.student@example.com",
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
    email: "aarav.sharma@example.com",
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
    email: "ananya.iyer@example.com",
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
    email: "rohan.verma@example.com",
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
    email: "pooja.hegde@example.com",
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
    email: "vikram.rao@example.com",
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
    email: "sneha.k@example.com",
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
    email: "karthik.nair@example.com",
    phone: "+91 9655443322",
    department: "Information Technology",
    semester: 5,
    cgpa: 6.85,
    attendance: 68.0,
    status: "Inactive"
  }
];

// App State
let students = [];
let isBackendConnected = false;
let deptChartInstance = null;
let cgpaChartInstance = null;
let studentModalInstance = null;
let viewModalInstance = null;

// Safely convert values before inserting them into HTML
function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    };

    return entities[character];
  });
}

// Safely read numeric values
function safeNumber(value, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

// Get phone number from either frontend or backend property
function getStudentPhone(student) {
  return student.phoneNumber || student.phone || '';
}

// Convert backend student data into a format supported by the frontend
function normalizeStudent(student) {
  return {
    ...student,
    phone: getStudentPhone(student)
  };
}

// Initialize on Document Load
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Bootstrap Modals
  studentModalInstance = new bootstrap.Modal(
    document.getElementById('studentModal')
  );

  viewModalInstance = new bootstrap.Modal(
    document.getElementById('viewStudentModal')
  );

  // Initialize Charts
  initCharts();

  // Check Backend Server and Load Data
  checkBackendAndLoad(false);

  // Update Clock
  updateClock();
  setInterval(updateClock, 60000);
});

// Update Server Status Badge in UI
function updateServerStatusUI(connected, count) {
  isBackendConnected = connected;

  const badge = document.getElementById('serverStatusBadge');
  const storageInfo = document.getElementById('storageInfoBadge');

  if (connected) {
    if (badge) {
      badge.className =
        'badge bg-success-subtle text-success border border-success-subtle px-2 py-1';

      badge.innerHTML =
        '<i class="bi bi-broadcast text-success me-1"></i> Backend Online (Port 8080)';

      badge.title =
        'Connected to Spring Boot REST API at http://localhost:8080';
    }

    if (storageInfo) {
      storageInfo.innerHTML =
        `<i class="bi bi-database-check text-success me-1"></i> Loaded <strong>${safeNumber(count)}</strong> records live from Spring Boot Backend API`;
    }

  } else {
    if (badge) {
      badge.className =
        'badge bg-warning-subtle text-dark border border-warning-subtle px-2 py-1';

      badge.innerHTML =
        '<i class="bi bi-hdd-fill text-warning me-1"></i> Offline Mode (LocalStorage)';

      badge.title =
        'Backend server offline. Start your Spring Boot backend on port 8080.';
    }

    if (storageInfo) {
      storageInfo.innerHTML =
        '<i class="bi bi-hdd-stack text-warning me-1"></i> Server offline. Storing in browser LocalStorage. Start the Spring Boot backend to connect.';
    }
  }
}

// Check Backend Server and Load Records
async function checkBackendAndLoad(notifyUser = false) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 2000);

  try {
    const response = await fetch(`${API_BASE_URL}/students`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      },
      signal: controller.signal
    });

    if (response.ok) {
      const data = await response.json();

      students = Array.isArray(data)
        ? data.map(normalizeStudent)
        : [];

      saveToLocalStorage();

      updateServerStatusUI(true, students.length);
      renderStudentTable();
      updateDashboardMetrics();
      updateCharts();

      if (notifyUser) {
        showToast(
          `Connected to backend server! Loaded ${students.length} students live.`
        );
      }

      return;
    }

  } catch (err) {
    // Backend offline: use LocalStorage fallback
  } finally {
    clearTimeout(timeoutId);
  }

  // Fallback to LocalStorage
  loadFromLocalStorage();
  updateServerStatusUI(false, students.length);

  if (notifyUser) {
    showToast(
      'Backend server offline (http://localhost:8080). Loaded from LocalStorage.'
    );
  }
}

// LocalStorage Fallback Reader
function loadFromLocalStorage() {
  const stored = localStorage.getItem('eduSkills_students_v1');

  if (stored) {
    try {
      const data = JSON.parse(stored);

      students = Array.isArray(data)
        ? data.map(normalizeStudent)
        : [...INITIAL_STUDENTS];

    } catch (e) {
      students = [...INITIAL_STUDENTS];
      saveToLocalStorage();
    }

  } else {
    students = [...INITIAL_STUDENTS];
    saveToLocalStorage();
  }

  renderStudentTable();
  updateDashboardMetrics();
  updateCharts();
}

// Save Data to LocalStorage
function saveToLocalStorage() {
  localStorage.setItem(
    'eduSkills_students_v1',
    JSON.stringify(students)
  );
}

// Reset Data
async function resetToSampleData() {
  if (!confirm('Reset student directory to default AICTE demo dataset?')) {
    return;
  }

  // The Spring Boot backend does not currently have a reset endpoint.
  if (isBackendConnected) {
    alert(
      'The backend reset feature is not available yet. Your database records have not been changed.'
    );
    return;
  }

  students = [...INITIAL_STUDENTS];

  saveToLocalStorage();
  renderStudentTable();
  updateDashboardMetrics();
  updateCharts();

  showToast('Reset to default internship dataset successfully!');
}

// Calculate initials for Avatar
function getInitials(name) {
  if (!name) return 'ST';

  const parts = String(name).trim().split(/\s+/);

  if (parts.length >= 2) {
    return (
      parts[0][0] +
      parts[parts.length - 1][0]
    ).toUpperCase();
  }

  return parts[0].substring(0, 2).toUpperCase();
}

// Render Table
function renderStudentTable(dataToRender = null) {
  const tbody = document.getElementById('studentTableBody');
  const noResults = document.getElementById('noResultsMessage');
  const currentList = dataToRender || getFilteredStudents();

  tbody.innerHTML = '';

  if (currentList.length === 0) {
    noResults.classList.remove('d-none');

    document.getElementById('tableSummary').innerText =
      `Showing 0 of ${students.length} students`;

    return;
  }

  noResults.classList.add('d-none');

  currentList.forEach(student => {
    const tr = document.createElement('tr');

    // Status Badge Color
    let statusBadgeClass =
      'bg-success-subtle text-success border border-success-subtle';

    if (student.status === 'Inactive') {
      statusBadgeClass =
        'bg-danger-subtle text-danger border border-danger-subtle';
    }

    if (student.status === 'Graduated') {
      statusBadgeClass =
        'bg-primary-subtle text-primary border border-primary-subtle';
    }

    // CGPA Badge Color
    const cgpa = safeNumber(student.cgpa);

    let cgpaBadgeClass = 'text-success fw-bold';

    if (cgpa < 7.5) {
      cgpaBadgeClass = 'text-warning fw-bold';
    }

    if (cgpa < 6.0) {
      cgpaBadgeClass = 'text-danger fw-bold';
    }

    // Attendance Color
    const attendance = Math.min(
      100,
      Math.max(0, safeNumber(student.attendance))
    );

    let attBadgeClass = 'bg-success';

    if (attendance < 75) {
      attBadgeClass = 'bg-danger';
    } else if (attendance < 85) {
      attBadgeClass = 'bg-warning';
    }

    // Escape values that come from student records
    const id = escapeHTML(student.id);
    const rollNo = escapeHTML(student.rollNo);
    const fullName = escapeHTML(student.fullName);
    const email = escapeHTML(student.email);
    const department = escapeHTML(student.department);
    const status = escapeHTML(student.status);

    tr.innerHTML = `
      <td>
        <span class="fw-bold font-monospace text-navy">${rollNo}</span>
      </td>
      <td>
        <div class="d-flex align-items-center gap-2">
          <div class="student-avatar">${escapeHTML(getInitials(student.fullName))}</div>
          <div>
            <div class="fw-semibold text-navy">${fullName}</div>
            <div class="fs-2xs text-muted"><i class="bi bi-envelope"></i> ${email}</div>
          </div>
        </div>
      </td>
      <td>
        <div><span class="fw-medium">${department}</span></div>
        <div class="fs-2xs text-muted">Semester ${safeNumber(student.semester)}</div>
      </td>
      <td class="text-center">
      <span class="${cgpaBadgeClass} fs-6">${cgpa.toFixed(2)}</span>
      </td>
      <td class="text-center">
        <div class="d-flex align-items-center justify-content-center gap-1">
          <div class="progress" style="width: 50px; height: 6px;">
            <div class="progress-bar ${attBadgeClass}" style="width: ${attendance}%"></div>
          </div>
          <span class="fs-xs fw-semibold">${attendance}%</span>
        </div>
      </td>
      <td class="text-center">
        <span class="badge ${statusBadgeClass} rounded-pill px-2 py-1">${status}</span>
      </td>
      <td class="text-end">
        <div class="btn-group btn-group-sm">
          <button class="btn btn-light text-primary" onclick="viewStudent('${id}')" title="View Profile">
            <i class="bi bi-eye"></i>
          </button>
          <button class="btn btn-light text-secondary" onclick="editStudent('${id}')" title="Edit Student">
            <i class="bi bi-pencil-square"></i>
          </button>
          <button class="btn btn-light text-danger" onclick="deleteStudent('${id}')" title="Delete Record">
            <i class="bi bi-trash"></i>
          </button>
        </div>
      </td>
    `;

    tbody.appendChild(tr);
  });

  document.getElementById('tableSummary').innerText =
    `Showing ${currentList.length} of ${students.length} students`;
}

// Filter and Search Logic
function getFilteredStudents() {
  const searchTerm = (
    document.getElementById('searchInput')?.value || ''
  ).toLowerCase().trim();

  const deptFilter =
    document.getElementById('deptFilter')?.value || '';

  const statusFilter =
    document.getElementById('statusFilter')?.value || '';

  return students.filter(s => {
    const matchesSearch =
      String(s.fullName || '').toLowerCase().includes(searchTerm) ||
      String(s.rollNo || '').toLowerCase().includes(searchTerm) ||
      String(s.email || '').toLowerCase().includes(searchTerm) ||
      String(s.department || '').toLowerCase().includes(searchTerm);

    const matchesDept =
      !deptFilter || s.department === deptFilter;

    const matchesStatus =
      !statusFilter || s.status === statusFilter;

    return matchesSearch && matchesDept && matchesStatus;
  });
}

function filterStudents() {
  sortStudents();
}

function sortStudents() {
  const sortVal =
    document.getElementById('sortBy')?.value || 'name_asc';

  let filtered = getFilteredStudents();

  filtered.sort((a, b) => {
    if (sortVal === 'name_asc') {
      return String(a.fullName || '').localeCompare(String(b.fullName || ''));
    }

    if (sortVal === 'name_desc') {
      return String(b.fullName || '').localeCompare(String(a.fullName || ''));
    }

    if (sortVal === 'roll_asc') {
      return String(a.rollNo || '').localeCompare(String(b.rollNo || ''));
    }

    if (sortVal === 'cgpa_desc') {
      return safeNumber(b.cgpa) - safeNumber(a.cgpa);
    }

    if (sortVal === 'cgpa_asc') {
      return safeNumber(a.cgpa) - safeNumber(b.cgpa);
    }

    if (sortVal === 'attendance_desc') {
      return safeNumber(b.attendance) - safeNumber(a.attendance);
    }

    return 0;
  });

  renderStudentTable(filtered);
}

// Dashboard Statistics Calculation
function updateDashboardMetrics() {
  const total = students.length;

  document.getElementById('statTotalStudents').innerText = total;

  if (total === 0) {
    document.getElementById('statAvgCGPA').innerText = '0.00';
    document.getElementById('statAvgAttendance').innerText = '0%';
    document.getElementById('statDepartmentsCount').innerText = '0';
    return;
  }

  const sumCGPA = students.reduce(
    (acc, curr) => acc + safeNumber(curr.cgpa),
    0
  );

  const avgCGPA = (sumCGPA / total).toFixed(2);

  document.getElementById('statAvgCGPA').innerText = avgCGPA;

  const sumAtt = students.reduce(
    (acc, curr) => acc + safeNumber(curr.attendance),
    0
  );

  const avgAtt = (sumAtt / total).toFixed(1);

  document.getElementById('statAvgAttendance').innerText = `${avgAtt}%`;

  const depts = new Set(
    students.map(s => s.department).filter(Boolean)
  );

  document.getElementById('statDepartmentsCount').innerText = depts.size;
}

// Chart.js Visualizations
function initCharts() {
  const ctxDept = document.getElementById('deptChart').getContext('2d');

  deptChartInstance = new Chart(ctxDept, {
    type: 'doughnut',
    data: {
      labels: [],
      datasets: [{
        data: [],
        backgroundColor: [
          '#2563eb',
          '#06b6d4',
          '#10b981',
          '#f59e0b',
          '#8b5cf6'
        ],
        borderWidth: 2,
        borderColor: '#ffffff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: {
            boxWidth: 12,
            font: {
              size: 11,
              family: 'Plus Jakarta Sans'
            }
          }
        }
      },
      cutout: '65%'
    }
  });

  const ctxCgpa = document.getElementById('cgpaChart').getContext('2d');

  cgpaChartInstance = new Chart(ctxCgpa, {
    type: 'bar',
    data: {
      labels: ['< 7.0', '7.0 - 7.9', '8.0 - 8.9', '9.0 - 10.0'],
      datasets: [{
        label: 'Number of Students',
        data: [0, 0, 0, 0],
        backgroundColor: '#3b82f6',
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            stepSize: 1,
            precision: 0
          }
        },
        x: {
          grid: {
            display: false
          }
        }
      }
    }
  });

  updateCharts();
}

function updateCharts() {
  if (!deptChartInstance || !cgpaChartInstance) return;

  const deptCounts = {};

  students.forEach(s => {
    const department = s.department || 'Unknown';
    deptCounts[department] = (deptCounts[department] || 0) + 1;
  });

  deptChartInstance.data.labels = Object.keys(deptCounts);
  deptChartInstance.data.datasets[0].data =
    Object.values(deptCounts);

  deptChartInstance.update();

  let c1 = 0;
  let c2 = 0;
  let c3 = 0;
  let c4 = 0;

  students.forEach(s => {
    const g = safeNumber(s.cgpa);

    if (g < 7.0) c1++;
    else if (g < 8.0) c2++;
    else if (g < 9.0) c3++;
    else c4++;
  });

  cgpaChartInstance.data.datasets[0].data = [c1, c2, c3, c4];
  cgpaChartInstance.update();
}

// Modal Handlers
function openAddModal() {
  document.getElementById('studentForm').reset();
  document.getElementById('studentId').value = '';

  document.getElementById('modalTitle').innerHTML =
    '<i class="bi bi-person-plus-fill me-2"></i> Register New Student';

  document.getElementById('submitBtn').innerText =
    'Save Student Record';

  document.getElementById('rollNo').disabled = false;
}

function editStudent(id) {
  const student = students.find(
    s => String(s.id) === String(id)
  );

  if (!student) return;

  document.getElementById('studentId').value = student.id;
  document.getElementById('rollNo').value = student.rollNo;
  document.getElementById('rollNo').disabled = true;
  document.getElementById('fullName').value = student.fullName;
  document.getElementById('email').value = student.email;
  document.getElementById('phone').value = getStudentPhone(student);
  document.getElementById('department').value = student.department;
  document.getElementById('semester').value = student.semester;
  document.getElementById('cgpa').value = student.cgpa;
  document.getElementById('attendance').value = student.attendance;
  document.getElementById('status').value = student.status;

  document.getElementById('modalTitle').innerHTML =
    '<i class="bi bi-pencil-square me-2"></i> Edit Student Record';

  document.getElementById('submitBtn').innerText =
    'Update Student';

  studentModalInstance.show();
}

// Read error message returned by backend
async function getBackendError(response) {
  try {
    const errorData = await response.json();

    return errorData.error ||
      errorData.message ||
      `Server error: ${response.status}`;

  } catch (error) {
    return `Server error: ${response.status}`;
  }
}

// Submit Form (Backend REST API or LocalStorage)
async function handleStudentFormSubmit(event) {
  event.preventDefault();

  const id = document.getElementById('studentId').value;
  const rollNo = document.getElementById('rollNo').value.trim();
  const fullName = document.getElementById('fullName').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const department = document.getElementById('department').value;
  const semester = parseInt(document.getElementById('semester').value);
  const cgpa = parseFloat(document.getElementById('cgpa').value);
  const attendance = parseFloat(document.getElementById('attendance').value);
  const status = document.getElementById('status').value;

  // Java entity uses phoneNumber, not phone
  const payload = {
    rollNo,
    fullName,
    email,
    phoneNumber: phone,
    department,
    semester,
    cgpa,
    attendance,
    status
  };

  if (isBackendConnected) {
    try {
      let response;

      if (id) {
        response = await fetch(`${API_BASE_URL}/students/${encodeURIComponent(id)}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });
      } else {
        response = await fetch(`${API_BASE_URL}/students`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });
      }

      if (!response.ok) {
        const message = await getBackendError(response);
        alert(message);
        return;
      }

      const savedStudent = normalizeStudent(await response.json());

      if (id) {
        const idx = students.findIndex(
          s => String(s.id) === String(id)
        );

        if (idx !== -1) {
          students[idx] = savedStudent;
        }

        showToast(`Student ${fullName} updated on Backend Server!`);

      } else {
        students.unshift(savedStudent);

        showToast(`New student ${fullName} saved to Backend Server!`);
      }

      saveToLocalStorage();
      studentModalInstance.hide();
      renderStudentTable();
      updateDashboardMetrics();
      updateCharts();

      return;

    } catch (err) {
      console.error('Backend submit failed:', err);

      alert(
        'The backend request failed. Please check your server and refresh the page before trying again. Your data was not saved locally.'
      );

      return;
    }
  }

  // LocalStorage Fallback Logic
  if (id) {
    const idx = students.findIndex(
      s => String(s.id) === String(id)
    );

    if (idx !== -1) {
      students[idx] = {
        ...students[idx],
        ...payload,
        phone: phone
      };

      showToast(`Student ${fullName} updated locally!`);
    }

  } else {
    if (students.some(
      s => String(s.rollNo).toLowerCase() === rollNo.toLowerCase()
    )) {
      alert(`Student with Roll Number "${rollNo}" already exists!`);
      return;
    }

    const newStudent = {
      id: Date.now().toString(),
      ...payload,
      phone: phone
    };

    students.unshift(newStudent);

    showToast(`New student ${fullName} registered locally!`);
  }

  saveToLocalStorage();
  studentModalInstance.hide();
  renderStudentTable();
  updateDashboardMetrics();
  updateCharts();
}

// View Student Details
function viewStudent(id) {
  const student = students.find(
    s => String(s.id) === String(id)
  );

  if (!student) return;

  document.getElementById('viewAvatar').innerText =
    getInitials(student.fullName);

  document.getElementById('viewName').innerText =
    student.fullName;

  document.getElementById('viewRoll').innerText =
    `Roll No: ${student.rollNo}`;

  document.getElementById('viewDept').innerText =
    student.department;

  document.getElementById('viewSem').innerText =
    `Semester ${student.semester}`;

  document.getElementById('viewCGPA').innerText =
    `${safeNumber(student.cgpa).toFixed(2)} / 10.0`;

  document.getElementById('viewAttendance').innerText =
    `${safeNumber(student.attendance)}%`;

  document.getElementById('viewEmail').innerText =
    student.email;

  document.getElementById('viewPhone').innerText =
    getStudentPhone(student) || 'N/A';

  const badge = document.getElementById('viewStatusBadge');

  badge.innerText = student.status;

  badge.className = student.status === 'Active'
    ? 'badge bg-success-subtle text-success border border-success-subtle px-3 py-1 mb-4'
    : 'badge bg-secondary-subtle text-secondary border px-3 py-1 mb-4';

  viewModalInstance.show();
}

// Delete Record (Backend REST API or LocalStorage)
async function deleteStudent(id) {
  const student = students.find(
    s => String(s.id) === String(id)
  );

  if (!student) return;

  if (!confirm(
    `Are you sure you want to delete student "${student.fullName}" (${student.rollNo})?`
  )) {
    return;
  }

  if (isBackendConnected) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/students/${encodeURIComponent(id)}`,
        {
          method: 'DELETE'
        }
      );

      if (!response.ok) {
        const message = await getBackendError(response);
        alert(message);
        return;
      }

      students = students.filter(
        s => String(s.id) !== String(id)
      );

      saveToLocalStorage();
      renderStudentTable();
      updateDashboardMetrics();
      updateCharts();

      showToast(
        `Record for ${student.fullName} deleted from Backend Server!`
      );

      return;

    } catch (err) {
      console.error('Backend delete failed:', err);

      alert(
        'The backend request failed. Please check your server and refresh the page before trying again. The record was not deleted locally.'
      );

      return;
    }
  }

  // LocalStorage fallback
  students = students.filter(
    s => String(s.id) !== String(id)
  );

  saveToLocalStorage();
  renderStudentTable();
  updateDashboardMetrics();
  updateCharts();

  showToast(`Record for ${student.fullName} deleted locally.`);
}

// Escape CSV values and prevent formula injection
function csvSafeValue(value) {
  let text = String(value ?? '');

  if (/^[=+\-@\t\r]/.test(text)) {
    text = "'" + text;
  }

  return `"${text.replace(/"/g, '""')}"`;
}

// Export to CSV
function exportToCSV() {
  if (students.length === 0) {
    alert('No student data available to export.');
    return;
  }

  const rows = [];

  rows.push([
    'Roll Number',
    'Full Name',
    'Email',
    'Phone',
    'Department',
    'Semester',
    'CGPA',
    'Attendance %',
    'Status'
  ]);

  students.forEach(s => {
    rows.push([
      s.rollNo,
      s.fullName,
      s.email,
      getStudentPhone(s),
      s.department,
      s.semester,
      s.cgpa,
      s.attendance,
      s.status
    ]);
  });

  const csvContent = rows
    .map(row => row.map(csvSafeValue).join(','))
    .join('\r\n');

  const blob = new Blob(
    ['\uFEFF' + csvContent],
    { type: 'text/csv;charset=utf-8;' }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download =
    `AICTE_Student_Records_${new Date().toISOString().slice(0, 10)}.csv`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);

  showToast('Exported students to CSV successfully!');
}

// Export to JSON
function exportToJSON() {
  const dataStr =
    'data:text/json;charset=utf-8,' +
    encodeURIComponent(JSON.stringify(students, null, 2));

  const link = document.createElement('a');

  link.setAttribute('href', dataStr);
  link.setAttribute(
    'download',
    `students_data_${new Date().toISOString().slice(0, 10)}.json`
  );

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast('Exported data to JSON!');
}

// Print Table
function printTable() {
  window.print();
}

// Toast Notification
function showToast(message) {
  const toastEl = document.getElementById('liveToast');
  const messageEl = document.getElementById('toastMessage');

  messageEl.innerHTML =
    '<i class="bi bi-check-circle-fill text-success me-2"></i>';

  messageEl.appendChild(
    document.createTextNode(String(message))
  );

  const toast = new bootstrap.Toast(toastEl, {
    delay: 3500
  });

  toast.show();
}

// Clock Widget
function updateClock() {
  const badge = document.getElementById('currentTimeBadge');

  if (badge) {
    const now = new Date();

    badge.innerHTML =
      `<i class="bi bi-clock me-1"></i> ${now.toLocaleDateString('en-IN', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })} | ${now.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit'
      })}`;
  }
}