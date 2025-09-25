import "./style.css";

const app = document.getElementById("app");

app.innerHTML = `<h1>Modern JavaScript: Advance</h1>`;

/*
// member inilization , static member and private property

//Array.isArray(); // static mmber . utility property

//CLassName.method(); // static memeber , no need to create object

//[].filter(); // you need toc reate object

class MyCLass {
  // member inilization
  static member = "test";
  instancemeber = "test2";

  constructor() {}

  static staticMethod() {
    console.log("i am static method");
  }

  instanceMethod() {
    console.log("I am instance method");
  }
}

const myClassObj = new MyCLass(); // const myClassObj  is a instance

console.log(myClassObj);
console.dir(MyCLass);

myClassObj.instanceMethod(); // [].filter()
MyCLass.staticMethod(); // Array.isArray() / Object.create(), {}.

// utility classes , static classes

// class Math  ==  function Math(){}
class Math {   
  static pi = 3.14;
  static add(a, b) {
    return a + b;
  }

  static subtract(a, b) {
    return a - b;
  }
}

console.log(Math.add(10, 20));

// via function way

function MyCLass2(instancemeber) {
  this.instancemeber = instancemeber;
}

MyCLass2.instancemeber = "i am insytnace mennver";
MyCLass2.staticMethod = function () {
  console.log("i am static method");
};

MyCLass2.prototype.instanceMethod = function () {
  console.log("I am instance method");
};

*/
// private property

/*
class Cart {
  #items; // this is private propertye
  _items; // saying this property intentaion for private use
  name = "avinash"; // this is public property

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

const cart = new Cart();
const hotdog = { id: "🌭", name: "Posh Dog", price: 399 };

cart.add(hotdog);
console.log(cart);

// items should be accesible wthin the class
cart.#items = "sasasasa";
*/

// setters and getters means you are going to use method as a property

// get --> something will be returned
// set --> something will be set

/*
class Person {
  constructor(name) {
    this._name = name; // _name property is the private property
  }

  setName(name) {
    this._name = name;
  }

  getName() {
    return this._name;
  }

  set theName(name) {
    this._name = name;
  }

  get returnTheName() {
    return this._name;
  }
}

var avinash = new Person("avinash kumar");
console.log(avinash);
avinash.setName("kumar ranjan");
console.log(avinash);
console.log(avinash.getName());

var sarang = new Person("sarang jain");
console.log(sarang);

// seeting the name via setter set  // seeting the property
sarang.theName = "sarang kumar  jain";
console.log(sarang);

// getting the property via getter get
console.log(sarang.returnTheName);
*/

/*
class Cart {
  #items;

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

const cart = new Cart();
const hotdog = { id: "🌭", name: "Posh Dog", price: 399 };

cart.add(hotdog);
console.log(cart);

*/

// above example using setter and getter

class Cart {
  #items;

  constructor(items = []) {
    // this.#items = Object.freeze(items);
    this.value = items; // seter because you used equalto
  }

  set value(items) {
    this.#items = Object.freeze(items);
  }

  get value() {
    return Object.freeze(this.#items);
  }

  add(item) {
    this.value = [...this.value, item];

    //[...this.value, item];  reading the value means getter
    //this.value (setter) = [...this.value, item]; ...this.value (getter)
  }

  remove(id) {
    this.value = this.value.filter((item) => item.id != id);

    //this.value = //  setter
    //this.value.filter()  // getter
  }
}

const cart = new Cart();
const hotdog = { id: "🌭", name: "Posh Dog", price: 399 };

const hotdogBurger = { id: "🍔", name: "Posh Dog burger", price: 500 };

cart.add(hotdog);
cart.add(hotdogBurger);
console.log(cart);
