// Employee Management System

let employees = [
  {
    id: 1,
    name: "Pravallika",
    role: "Frontend Developer",
    salary: 50000
  },
  {
    id: 2,
    name: "Mounika",
    role: "HR Manager",
    salary: 45000
  },
  {
    id: 3,
    name: "Bhavani",
    role: "Finance Analyst",
    salary: 40000
  }
];

// Function to add employee
function addEmployee(id, name, role, salary) {
  let employee = {
    id: id,
    name: name,
    role: role,
    salary: salary
  };

  employees.push(employee);
  console.log("Employee added successfully!");
}

// Function to remove employee
function removeEmployee(id) {
  employees = employees.filter(function(employee) {
    return employee.id !== id;
  });

  console.log("Employee removed successfully!");
}

// Function to display employees
function displayEmployee() {
  console.log("Employee List:");
  console.log("-------------------------");

  for (let i = 0; i < employees.length; i++) {
    console.log("ID: " + employees[i].id);
    console.log("Name: " + employees[i].name);
    console.log("Role: " + employees[i].role);
    console.log("Salary: ₹" + employees[i].salary);
    console.log("-------------------------");
  }
}

// Display original employees
displayEmployee();

// Add new employee
addEmployee(4, "John", "Backend Developer", 55000);

// Display after adding
displayEmployee();

// Remove employee
removeEmployee(2);

// Display after removing
displayEmployee();