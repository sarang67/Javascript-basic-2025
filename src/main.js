import "./style.css";

const app = document.getElementById("app");

app.innerHTML = `<h1>Modern JavaScript: Advanced Javascript</h1>`;

/*
// 1) procedural programming

const cart = [];

const addCart = (item) => {
  cart.push(item);
};

const removeCart = (id) => {
  const index = cart.findIndex((item) => item.id === id);
  cart.splice(index, 1);
};

let hotDog = { id: "🌭", name: "hot dog", price: 399 };

addCart(hotDog);
console.log(cart);

removeCart("🌭");
console.log(cart);

*/

/*
// Object Literal , Encapsulation

const cart = {
  items: [],

  add(item) {
    this.items.push(item);
  },

  remove(id) {
    const index = this.items.findIndex((item) => item.id === id);
    this.items.splice(index, 1);
  },
};

let hotDog = { id: "🌭", name: "hot dog", price: 399 };
cart.add(hotDog);
//cart.remove("🌭");
console.log(cart);
*/

// Object literal and Factory Function (Abstraction and reusabilty)

// Factory function
// const createCart = (items = []) => {
//   return {
//     items, //items: items,
//     add(item) {
//       this.items.push(item);
//     },
//     remove(id) {
//       const index = this.items.findIndex((item) => item.id === id);
//       this.items.splice(index, 1);
//     },
//   };
// };
// const cart1 = createCart([{ id: "🌭", name: "hot dog", price: 399 }]);

// const miniCart = createCart([
//   { id: "🌭", name: "hot dog", price: 399 },
//   { id: "🌭", name: "hot dog", price: 399 },
//   { id: "🌭", name: "hot dog", price: 399 },
// ]);

// const bigCart = createCart(
//   { id: "🌭", name: "hot dog", price: 399 },
//   { id: "🌭", name: "hot dog", price: 399 },
//   { id: "🌭", name: "hot dog", price: 399 },
//   { id: "🌭", name: "hot dog", price: 399 },
//   { id: "🌭", name: "hot dog", price: 399 },
//   { id: "🌭", name: "hot dog", price: 399 }
// );

// console.log(cart1);
// console.log(miniCart);
// console.log(bigCart);

// //Factory function  problem

// const createCart = (items = []) => {
//   return {
//     items, //items: items, ---> []

//     add(item) {
//       this.items.push(item); //---> [{}]
//     },

//     remove(id) {
//       const index = this.items.findIndex((item) => item.id === id);
//       this.items.splice(index, 1); // []
//     },
//   };
// };

// // valid way to mody your data
// // const hotDog = { id: "🌭", name: "hot dog", price: 399 };
// // const cart1 = createCart();
// // console.log(cart1);  // { items : [] }
// // cart1.add(hotDog);  // { items : [{...}]}
// // console.log(cart1);
// // cart1.remove("🌭"); // { items : [] }
// // console.log(cart1);

// // ypu can update items outside of this object
// const hotDog = { id: "🌭", name: "hot dog", price: 399 };
// const cart1 = createCart([]); // { items : []}
// console.log(cart1);

// // problem
// cart1.items.push(hotDog); // { items : [{...}]}
// cart1.items.splice(0, 1);  // { items : [] }
// console.log(cart1);

// Object.freeze & Object.seal

// const person = {
//   name: "sarang",
//   age: 37,
// };

// Object.freeze(person);

// //person.name = "sarang jain";
// //person.test = 45;
// //delete person.name;
// console.log(person);

// console.log(Object.isFrozen(person));

// const frinds = ["ramesh", "suresh"];
// Object.freeze(frinds);

// console.log(Object.isFrozen(frinds));
// //frinds[0] = "ramesh kumar";
// //frinds.push("abhishek");
// //frinds.ppo();
// console.log(frinds);

// // Object.seal

// const person2 = {
//   name: "sarang",
//   age: 37,
// };

// Object.seal(person2);
// person2.name = "sarang jain";

// console.log(person2);
// //delete person2.name;
// //person2.test = "some value";

// frozen state of the factory faction

const createCart = (items = []) => {
  return {
    items: Object.freeze(items), // [{}]

    add(item) {
      //this.items.push(item); //---> [{}]
      const state = [...this.items, item];
      this.items = Object.freeze(state);
    },

    remove(id) {
      //const index = this.items.findIndex((item) => item.id === id);
      //this.items.splice(index, 1);
      // mor better to way to delete element via filter method
      const state = this.items.filter((item) => item.id !== id);
      this.items = Object.freeze(state);
    },
  };
};

const cart1 = createCart([{ id: "🌭", name: "hot dog", price: 399 }]);

console.log(cart1);
cart1.add({ id: "🍔", name: "hot dog burger", price: 299 });
console.log(cart1);
cart1.remove("🌭");
console.log(cart1);

// // ypu can update items outside of this object
// const hotDog = { id: "🌭", name: "hot dog", price: 399 };
// const cart1 = createCart([]);
// console.log(cart1);

// // problem
// cart1.items.push(hotDog); // { items : [{...}]}
// cart1.items.splice(0, 1); // { items : [] }
// console.log(cart1);

// inheritance in javscript
