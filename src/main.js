import "./style.css";

const app = document.getElementById("app");

app.innerHTML = `<h1>Modern JavaScript: Advance</h1>`;

/*
// prototype and prototype chain
// __proto__ ([[prototype]]) and prototype

// every object has [[prototype]] property we can acces via __proto__
// this keep the refrnce of another object
// when we start searching in the object , object first serach inside it then go to its prototype and again their prototpe till last .....
// every object's las parents is Object()

let myobj = {}; // let myobj = new Object()

let myArray = []; // let myArray = new Array()

let myFunction = function () {}; // let myFunction  = new Function()

console.log(myobj);
console.log(myArray);
console.dir(myFunction);

console.log("---------------------------");
// prototype chain

let obj_1 = {
  prop1: "I am property 1",
};

let obj_2 = {
  prop2: "I am property 2",
};

let obj_3 = {
  prop3: "I am property 3",
};

obj_1.__proto__ = obj_2; // obj_1[[prototype]]
obj_1.__proto__.__proto__ = obj_3; // obj_1[[prototype]][[prototype]] // obj_2[[prototype]]

console.log(obj_1);
console.log(obj_2);
console.log(obj_3);

console.log("---------------------------");
console.log(obj_1.prop1);
console.log(obj_1.prop2);
console.log(obj_1.prop3);
console.log(obj_1.prop4);

console.log({}.constructor); // access the parent
console.log({}.__proto__); // [[prototype]];

console.dir([].constructor); // access the parent
console.log([].__proto__); // [[prototype]];
*/

// new and function constructor
/*
function Employee(firstName, lastName) {
  this.firstName = firstName;
  this.lastName = lastName;

  //   this.getFirstName = function () {
  //     return this.firstName;
  //   };

  //   this.fullName = function () {
  //     return `Employee first name is ${this.firstName}
  //                  and his last name is ${this.lastName}`;
  //   };
}

console.dir(Employee);

Employee.prototype.getFirstName = function () {
  return this.firstName;
};

Employee.prototype.fullName = function () {
  return `Employee first name is ${this.firstName}
                   and his last name is ${this.lastName}`;
};

// emp1[[prototype]] = Employee.prototype is set by the javascript
//emp1.__proto__ = Employee.prototype;
const emp1 = new Employee("avinash", "kumar");

// console.log(emp1.getFirstName());
// console.log(emp1.fullName());

const emp2 = new Employee("rames", "kumar");

const emp3 = new Employee("sarang", "jain");

console.log("emp1---> ", emp1);
console.log(emp2);
console.log(emp3);

// const emp2 = {
//   firstName: "sarang ",
//   lastName: "jain",
// };

// const emp3 = {
//   firstName: "ramesh ",
//   lastName: "kumar",
// };
*/
console.log("-------------------");

/*
// classs : they are the blueprint

class Employee2 {
  constructor(firstName, lastName) {
    this.firstName = firstName;
    this.lastName = lastName;
  }

  getFirstName() {
    return this.firstName;
  }

  fullName() {
    return `Employee first name is ${this.firstName}
                   and his last name is ${this.lastName}`;
  }
}

const emp4 = new Employee2("Manish", "singh");
const emp5 = new Employee2("prgya", "thaku");

console.log(emp4);
console.log(emp5);

console.log(emp4.fullName());
// console.log(typeof Employee);
// console.log(typeof Employee2);
*/

const createCart = (items = []) => {
  return {
    items: Object.freeze(items),

    add(item) {
      const state = [...this.items, item];
      this.items = Object.freeze(state);
    },

    remove(id) {
      const state = this.items.filter((item) => item.id !== id);
      this.items = Object.freeze(state);
    },
  };
};

const cart = createCart([{ id: "🌭", name: "posh dog", price: 399 }]);

let hotDog = { id: "🌭", name: "posh dog", price: 399 };
cart.add(hotDog);

console.log(cart);

console.log("=========================");

class Cart {
  constructor(items = []) {
    this.items = Object.freeze(items);
  }

  add(item) {
    const state = [...this.items, item];
    this.items = Object.freeze(state);
  }

  remove(id) {
    const state = this.items.filter((item) => item.id !== id);
    this.items = Object.freeze(state);
  }
}

const cart2 = new Cart([{ id: "🌭", name: "posh dog", price: 399 }]);

let hotDog2 = { id: "🍔", name: "posh burger", price: 399 };

cart2.add(hotDog2);

console.log("cart2--->", cart2);

// ----------------------------

function Cart4(items) {
  this.items = Object.freeze(items);
}

Cart4.prototype.add = function (item) {
  const state = [...this.items, item];
  this.items = Object.freeze(state);
};

Cart4.prototype.remove = function (id) {
  const state = this.items.filter((item) => item.id !== id);
  this.items = Object.freeze(state);
};

const cartObj = new Cart4([{ id: "🌭", name: "posh dog", price: 399 }]);

// cartObj.__proto__ = Cart4.prototype
