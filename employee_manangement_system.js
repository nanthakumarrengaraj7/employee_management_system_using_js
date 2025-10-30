//Employee constructor function
function Employee(id, name, deparment, salary) {
    this.id = id;
    this.name = name;
    this.deparment = deparment;
    this.salary = salary;
}

//create a simple employee database:(object)
const employeeDB = {}

// function to add employee to the database:
function addEmployee(id, name, deparment, salary) {
    const employee = new Employee(id, name, deparment, salary);
    employeeDB[id] = employee;
    console.log("Employee with id " + id + " added");
}

//funtion to get all employees:
function getAllEmployees() {
    const employees = Object.values(employeeDB);
    console.log("List of all Employees:");
    employees.forEach((employee) => {
        console.log(`Name:${employee.name}, Dapartment:${employee.deparment}, Salary:${employee.salary}`);
    })
}

//function to get employee details by ID (Object.entries):
function getEmployeeDetailsById(id) {
    if (employeeDB[id]) {
        console.log(`Employee Id ${id} Details:`)
        return Object.entries(employeeDB[id]);
    }
    return `Employee with Id ${id} is not found!`;
}

//function to update employee details:
function updateEmployeeDetails(id, updateDetails) {
    if (employeeDB[id]) {
        Object.assign(employeeDB[id], updateDetails);
    } else {
        console.log(`Employee with Id ${id} is not found!`);
    }
}

//function to freeze employee data:
function freezeEmployeeData(id) {
    if (employeeDB[id]) {
        Object.freeze(employeeDB[id]);
        console.log("Employee data freezed!");
    } else {
        console.log(`Employee with id ${id} is not found!`)
    }
}

//function to seal employee details:
function sealEmployeeData(id) {
    if (employeeDB[id]) {
        Object.seal(employeeDB[id]);
        console.log("Employee id Sealed!");
    } else {
        console.log(`Employee with id ${id} is not found!`)
    }
}

//Usage funtions:
addEmployee(1, "siva", "Development", "80000");
addEmployee(2, "anbu", "Supporting", "50000");
addEmployee(3, "mano", "Technical", "30000");
addEmployee(4, "nanthu", "HR", "10000");

console.log("\n");

//view employees:
getAllEmployees();

console.log("\n");

//get Employee id with details:
console.log(getEmployeeDetailsById(2));

console.log("\n");

//update employee Details:
console.log("Update Employee Details!");
updateEmployeeDetails(2, { salary: 60000 });
getAllEmployees();
console.log("Employee data updated!")

console.log("\n");

//freeze the employee data:
console.log("Employee data freezing:");
freezeEmployeeData(2);

//attempt to modify frozen data:
employeeDB[2].name = "kali"; //this will not work
console.log("after freezing!");
getAllEmployees();

console.log("\n");

//seal the employee data:
console.log("Sealing Employee data:")
sealEmployeeData(4);

//change the employee data after sealing:
employeeDB[4].name = "pavi";
console.log("After sealing:");
getAllEmployees();

