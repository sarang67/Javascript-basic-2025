import "./style.css";

const app = document.getElementById("app");

//app.innerHTML = `<h1>Modern JavaScript: DOM</h1>`;

//  Form and its element

/*
app.innerHTML = `<h1>Modern JavaScript: DOM</h1>
   <form name="order">
      <label>
         <input type = "text" name="fullname"/>
      </label>
            <label>
         <input type = "text" name="email"/>
      </label>
      <input type="submit">
   </form>
`;

//console.log(document);
//console.dir(document.forms);

const orderForm = document.forms.order;
console.dir(orderForm.elements);
//const fullname = orderForm.elements.fullname;
//const email = orderForm.elements.email;

const { fullname, email } = orderForm.elements;
console.log(fullname, email);

// event form
orderForm.addEventListener("submit", handleForm);

function handleForm(event) {
  event.preventDefault();
  console.log(event);
}
*/

/*
// input element
app.innerHTML = `<h1>Modern JavaScript: DOM</h1>
   <form name="example">
      <label>
         <input type="text" name="myInput" value="Hello Input"/>
      </label>
   </form>
`;

const form = document.forms.example;
const myInput = form.elements.myInput;

console.log(form, myInput);

// useful properties
// set
myInput.value = "this is test";
//myInput.readOnly = true;
//myInput.disabled = true;

// get
console.log(myInput.value);
console.log(myInput.type);

// event

myInput.addEventListener("input", (event) => {
  console.log("Input evernt", event.target.value);
});

myInput.addEventListener("change", (event) => {
  console.log("Input change", event.target.value);
});

myInput.addEventListener("focus", (event) => {
  console.log("focus evernt", event.target.value);
});

myInput.addEventListener("blur", (event) => {
  console.log("blur evernt", event.target.value);
});

//methods

myInput.focus();

setTimeout(() => {
  myInput.blur();
}, 2500);

// copy , paste , cut event  assignment
*/

/*
// radio button
app.innerHTML = `<h1>Modern JavaScript: DOM</h1>
   <form name="example">
   <div id="container">
        <label>
            Red
            <input type="radio" value="red" name="color" checked />
        </label>

        <label>
            green
            <input type="radio" value="green" name="color" />
        </label>

        <label>
            blue
            <input type="radio" value="blue" name="color" />
        </label>
    </div>
   </form>`;

const form = document.forms.example;
const radios = [...form.elements.color];

const container = document.querySelector("#container");
console.log(radios);

// properties which are useful

radios.forEach((radio) => {
  console.log(radio);
  console.log(radio.value);
  console.log(radio.checked);
});

// set the properties
radios[1].checked = true;
//radios[1].disabled = true;
// find method

const selectedRadio = radios.find((radio) => radio.checked);
console.log(selectedRadio.value);

// events  // avoid this
// radios.forEach((radio) => {
//   radio.addEventListener("change", handlechange);
// });

container.addEventListener("change", handleRadio);

function handleRadio(event) {
  console.log("radio changed");
  console.log(event.target.value);
  console.log(form.elements.color.value);
}

console.log(form.elements);

// methods
radios[2].focus();
radios[0].select();
*/

/*
// checkbox
app.innerHTML = `<h1>Modern JavaScript: DOM</h1>
   <form name="example">
   <div id="container">
        <input type="checkbox" name="marketing" value="yes"  checked />

    </div>
   </form>`;

const form = document.forms.example;
console.log(form.elements);
const marketing = form.elements.marketing;

// property
//marketing.checked = true;  // set

// get
console.log(marketing.checked);
console.log(marketing.value);
//marketing.disabled = true;

// event

marketing.addEventListener("change", () => {
  console.log(marketing.checked);
  console.log(marketing.value);
});

//method
//marketing.select();
marketing.focus();

// user multiple checkbox --> 1) javascrpt , react , angular , vue
*/

// select elemnt
app.innerHTML = `<h1>Modern JavaScript: DOM</h1>
   <form name="example">
   <div id="container">
        <select name="framework">
           <option value=''>Please select Framewrok!! </option>
           <option value="angular" selected>angular</option>
           <option value="react">React</option>
           <option value="vue">Vue</option>
        </select>
    </div>
   </form>`;

let form = document.forms.example;
let select = form.elements.framework;

// propery
console.log(select.value); // get
select.value = "vue"; // set

// select index
const id = 2;
console.log(select.selectedIndex); // get via selectedIndex
select.selectedIndex = id; // set via selectedIndex

console.log(select.options);

console.log(select.options.selectedIndex);
select.options.selectedIndex = 1;

// event
select.addEventListener("change", () => {
  console.log("------------");
  console.log(select.value);
  console.log(select.selectedIndex);
  console.log(select.options.selectedIndex);
});

// mthods to add options
const option = document.createElement("option");
option.innerText = "Javascript";
option.value = "javascript";
//select.append(option);
select.add(option, 2);
console.log(select);
