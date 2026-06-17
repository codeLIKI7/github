const form = document.getElementById('employeeForm');
const tableBody = document.getElementById('tableBody');
const emptyRow = document.getElementById('emptyRow');
const empCount = document.getElementById('empCount');
const searchInput = document.getElementById('searchInput');

let employees = JSON.parse(localStorage.getItem('employees') || '[]');

function renderTable(data) {
  tableBody.innerHTML = '';
  if (data.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="7" class="empty-msg">No employees found.</td></tr>';
    return;
  }
  data.forEach((emp, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${emp.empId}</td>
      <td>${emp.name}</td>
      <td>${emp.email}</td>
      <td>${emp.department}</td>
      <td>${emp.role}</td>
      <td>₹${Number(emp.salary).toLocaleString('en-IN')}</td>
      <td><button class="delete-btn" data-index="${index}">Delete</button></td>
    `;
    tableBody.appendChild(row);
  });
  empCount.textContent = data.length;
}

function saveAndRender() {
  localStorage.setItem('employees', JSON.stringify(employees));
  empCount.textContent = employees.length;
  renderTable(employees);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const newEmp = {
    empId: document.getElementById('empId').value.trim(),
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    department: document.getElementById('department').value,
    role: document.getElementById('role').value.trim(),
    salary: document.getElementById('salary').value.trim(),
  };
  employees.push(newEmp);
  saveAndRender();
  form.reset();
});

tableBody.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const index = e.target.dataset.index;
    employees.splice(index, 1);
    saveAndRender();
  }
});

searchInput.addEventListener('input', () => {
  const q = searchInput.value.toLowerCase();
  const filtered = employees.filter(emp =>
    emp.name.toLowerCase().includes(q) ||
    emp.empId.toLowerCase().includes(q) ||
    emp.department.toLowerCase().includes(q)
  );
  renderTable(filtered);
});

saveAndRender();
