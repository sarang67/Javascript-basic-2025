import "./style.css";

const app = document.getElementById("app");

app.innerHTML = `<h1>Modern JavaScript: DOM</h1>`;

// class inheritance using class and extends keyword

function Employee(firstName, lastName) {
  this.firstName = firstName;
  this.lastName = lastName;
}

Employee.prototype.getFullName = function () {
  console.log(`${this.firstName} ${this.lastName}`);
};

let emp1 = new Employee("avinash", "sharma");
console.log(emp1);

console.log("-------------------");

function EmployeeSalary(firstName, lastName, salary) {
  Employee.call(this, firstName, lastName); // super(firstName, lastName)
  this.salary = salary;
}

// JS
// emp.__proto__ = EmployeeSalary.prototype

// YOU WILL DO THIS
EmployeeSalary.prototype = Object.create(Employee.prototype);
EmployeeSalary.prototype.constructor = EmployeeSalary;

EmployeeSalary.prototype.getSalary = function () {
  console.log(`Employee salary is ${this.salary}`);
};

debugger;
let emp2 = new EmployeeSalary("ramesh", "verma", "5000");
console.log(emp2);

// by class

class Employee1 {
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  getFullName() {
    console.log(`${this.firstName} ${this.lastName}`);
  }
}

class EmployeeSalary2 extends Employee1 {
  constructor(firstName, lastName, salary) {
    super(firstName, lastName);
  }

  getSalary() {
    console.log(`Employee salary is ${this.salary}`);
  }
}

const emp3 = new EmployeeSalary2("suresh", "mane", 8000);
console.log(emp3);
