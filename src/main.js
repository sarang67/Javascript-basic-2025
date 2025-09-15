import "./style.css";

const app = document.getElementById("app");

// app.innerHTML = `<h1>Modern JavaScript: DOM</h1>`;

/*
// loopigng dom element

app.innerHTML = `<h1>Modern JavaScript: DOM</h1>
     <ul id="ulElement">
        <li class="li-list">Ssaurabh</li>
        <li class="li-list">Sachin</li>
        <li class="li-list">Rahul</li>
        <li class="li-list">Dinesh</li>
     </ul>
`;

const ulList = document.querySelectorAll(" #ulElement li");
console.log(ulList);

console.log("------------------");

for (let i = 0; i < ulList.length; i++) {
  console.log(ulList[i]);
}

console.log("------------------");

for (let element of ulList) {
  console.log(element);
}

console.log("--------forEach----------");

ulList.forEach((value) => {
  console.log(value);
});

console.log("--------ARray forEach----------");
[...ulList].forEach((value) => {
  console.log(value);
});

console.log("--------ARray from ,forEach----------");

Array.from(ulList)
  .map((element) => element)
  .forEach((value) => {
    console.log(value);
  });
*/

/*
// finding the elemnt

app.innerHTML = `<h1>Modern JavaScript: DOM</h1>
      <ul id="ulElement">
        <li class="li-list">Ssaurabh</li>
        <li class="li-list">Sachin</li>
        <li class="li-list">Rahul</li>
        <li class="li-list">Dinesh</li>
     </ul>
`;

const ulList = document.querySelector("#ulElement");

// children
console.dir(ulList);

console.log(ulList.children); // HTml element
console.log(ulList.childNodes); // nodes

// first children / last children
console.log(ulList.firstChild);
console.log(ulList.firstElementChild);

// last child
console.log(ulList.lastChild);
console.log(ulList.lastElementChild);

console.log(ulList.closest("#app"));
*/

/*
// finding the siblingngs elemnt

app.innerHTML = `<h1>Modern JavaScript: DOM</h1>
      <ul id="ulElement">
        <li class="li-list">saurabh</li>
        <li class="li-list" id="sachin">Sachin</li>
        <li class="li-list">Rahul</li>
        <li class="li-list">Dinesh</li>
     </ul>`;

const firstListItem = document.querySelector("#ulElement li");
console.log(firstListItem);

// next sibling
console.log(firstListItem.nextSibling); // node level
console.log(firstListItem.nextElementSibling); // html element level

// next previous
console.log(firstListItem.previousSibling); // node level
console.log(firstListItem.previousElementSibling); // html element level

console.log(document.querySelector("#sachin").previousElementSibling);
*/

// Attributes , styles & Classes

/*
// elemet properties  v/s html attributes
app.innerHTML = `<h1 >Modern JavaScript: DOM</h1>
  
  <input  type="text" value = "10"/>
 
`;

const input = document.querySelector("input");

console.dir(input);
console.log(input.type);

//input.value = 50;

input.setAttribute("value", "100");
*/

/*

// setting and getting attributes

app.innerHTML = `<h1 >Modern JavaScript: DOM</h1>
  
   <button type="button" aria-label= "click me if you want to close this model">
      Close ME !!
   </button>
 
`;

const btn = document.querySelector("button");
console.dir(btn);

// setting custom attribute
btn.setAttribute("my-data", "this is test data");
btn.setAttribute("aria-label", "please close this model");

// getting custome attributes

console.log(btn.type);
console.log(btn.ariaLabel);
console.log(btn.getAttribute("aria-label"));

// acces the whole atrributes object of any dom element
console.log(btn.attributes);
console.log(btn.attributes["aria-label"]);
*/

//// setting and getting  the inli style

app.innerHTML = `<h1 >Modern JavaScript: DOM</h1>
  
    <input type="text" style ="color: red; font-size="20px" "/>
 
`;

const input = document.querySelector("input");
console.dir(input);

console.log(input.style);
//input.style.fontSize = "25px";
input.style["font-size"] = "25px";
input.style.border = " 1px solid red";
input.style.padding = "20px";

// get the style
console.log(input.style.padding);
console.log(input.style.border);

// getting whole css inlie text
console.log(input.style.cssText);

// setting whole css inline text
input.style.cssText = " color:red; border:1px solid gray ";
