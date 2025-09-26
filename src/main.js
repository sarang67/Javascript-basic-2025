import "./style.css";

const app = document.getElementById("app");

app.innerHTML = `<h1>Modern JavaScript: Advance</h1>`;

// Object.create();

/*
let animal = {
  eats: true,
  walk() {
    console.log("Animal can walk");
  },
};

//var obj = {};
//obj.__proto__ = animal;

let dog = Object.create(animal);

console.log(dog);
console.log(animal);

console.log(dog.eats);
console.log(dog.walk());
*/

// class inheritance and extends keyword

class Cart {
  #items;

  constructor(items = []) {
    this.value = items;
  }

  set value(items) {
    this.#items = Object.freeze(items);
  }

  get value() {
    return Object.freeze(this.#items);
  }

  get count() {
    return this.value.length;
  }

  add(item) {
    this.value = [...this.value, item];
  }

  remove(id) {
    this.value = this.value.filter((item) => item.id !== id);
  }
}

// Product is a parent calss
class Product {
  id;
  name;
  price;

  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }

  get displayName() {
    return `produc is id : ${this.id} and Name is ${this.name}`;
  }

  testMethodProduct() {}

  /*
    method(){
      extra ---> either [] or string, acrrodinlgly do the operation
    }
  */
}

// Food is a child class and inheriting the Product class
// // Deal with burger food
class Food extends Product {
  extras;
  constructor(id, name, price, extras) {
    super(id, name, price); // manually called patent class to inilize its parent member
    this.extras = extras;
  }

  testMethodFood() {}
}

// Deal with drinks
class Drink extends Product {
  extras;
  constructor(id, name, price, extras) {
    super(id, name, price);
    this.extras = extras;
  }

  testMethodDrink() {}
}

/*
  new Cart() 
  instance --> {#item [{} , {}, {}] , get , set , add(item: type) , remove(id:string)}
*/

const cart = new Cart(); // class counstructo automatically gets called

//let hotDog = { id: "🌭", name: "posh dog", price: 399 };
//let hotBurger = { id: "🍔", name: "hot burger", price: 299 };

// let hotDog = new Product("🌭", "posh dog", 399, ["onion , pickels"]);
// let hotBurger = new Product("🍔", "hot burger", 299, ["sauce", "mionees"]);

let hotDog = new Food("🌭", "posh dog", 399, ["onion , pickels"]);
let hotBurger = new Food("🍔", "hot burger", 299, ["sauce", "mionees"]);

let cola = new Drink("🍾", "big cola", 200, "medium size");
let orangeDrink = new Drink("🍷", "orange drink", 150, "big size");
let lemon = new Drink("🍹", "lemon juice", 100, "small size");

console.log(hotDog);
console.log(hotBurger);

// adding produc to cart
console.log(cola);
console.log(orangeDrink);

cart.add(hotDog);
cart.add(hotBurger);

cart.add(cola);
cart.add(orangeDrink);
cart.add(lemon);

console.log(cart);

console.log(hotDog instanceof Food);
console.log(hotDog instanceof Product);
