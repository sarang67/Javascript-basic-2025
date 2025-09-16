import "./style.css";

const app = document.getElementById("app");

//app.innerHTML = `<h1>Modern JavaScript: DOM</h1>`;

// setting and getting classed

/*

app.innerHTML = `
   <h1>Modern JavaScript: DOM</h1>
   <button type="button" class="one two">
      Click Me
   </button>
    
`;

const button = document.querySelector("button");
console.dir(button);
console.dir(button.classList);
console.dir(button.className);

// old way to set the class

button.className += " three";

// getclass
console.dir(button.className);

// new way
console.log("---------------");

//get the class
console.dir(button.classList.value);

// // adding a  new class
// button.classList.add("four");

// button.classList.remove("one");


// console.dir(button.classList);

// button.classList.toggle("six");

// setTimeout(() => {
//   button.classList.toggle("six");
//   console.log("--->", button.classList);
// }, 5000);

button.classList.add("test");
button.classList.remove("ten");
*/

/*
// Event and Event listner
app.innerHTML = `<h1>Modern JavaScript: DOM</h1>
   <button>Click Me</button>
   <input type = "text" >
`;
const btn = document.querySelector("button");
console.dir(btn);

// this is not the prefer way to use and capture event
/*
btn.onclick = function () {
  console.log("I am clicked");
};

btn.ondblclick = function test() {
  console.log("I am clicked again");
};

btn.oncopy = function () {
  console.log("I am copied");
};

btn.onmouseenter = function () {
  console.log(" mouse came to me");
};

btn.onmouseleave = function () {
  console.log(" mouse gone from me");
};
*/

/*

// recommened and preferred way
btn.addEventListener("click", handleCLick);
//btn.addEventListener("click", handleCLick2);

function handleCLick(event) {
  console.log("---> ", this); // where events is attached it will point out that place
  console.log(event);
  console.log(event.target);
  console.log(event.type);
  console.log("I am clicked");
}

// recommened way
//console.log("===>", this);
btn.addEventListener("click", (event) => {
  console.log("----------");
  console.log("####", this); // instead of this you have to use --> event.target
  console.log(event);
  console.log(event.target);
  console.log(event.type);
  console.log("I am clikced from arrow function");
});

const input = document.querySelector("input");
console.dir(input);

input.addEventListener("change", (event) => {
  console.log(event.target.value);
});

input.addEventListener("input", (event) => {
  console.log(event.target.value);
});
*/

/*
// remove event handler

app.innerHTML = `
   <h1>Modern JavaScript: DOM</h1>
   <button type="button" class="one two">
      Click Me
   </button>
`;

const btn = document.querySelector("button");

btn.addEventListener("click", handleCLick);
btn.addEventListener("click", handleCLick2);

function handleCLick2() {
  console.log("--->");
  console.log("this will work on click");
}

function handleCLick() {
  console.log("this will work on click");
}

btn.removeEventListener("click", handleCLick);

setTimeout(() => {
  // btn.removeEventListener("click", handleCLick);
}, 5000);

btn.addEventListener(
  "click",
  () => {
    console.log("this shoudl clik only once, from arrow");
  },
  { once: true }
);

btn.addEventListener("click", handleCLick3, { once: true });

function handleCLick3() {
  console.log("this will work on click3");
}

btn.addEventListener("click", handleCLick4);

function handleCLick4() {
  console.log("this will work on click4");
  btn.removeEventListener("click", handleCLick4);
}

*/

