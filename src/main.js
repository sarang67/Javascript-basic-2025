import "./style.css";

const app = document.getElementById("app");

app.innerHTML = `<h1>Modern JavaScript: DOM</h1>`;

// Submit form  data.
/*
app.innerHTML = `<h1>Modern JavaScript: DOM</h1>
   <form  name="order">
     <div>
       <label>
       Your Name
          <input type="text" name="fullName" />
       </label>
     </div>

     <div>
        <label>
          Which Pizza wold you like to purchase ?
          <select name="pizza">
             <option value=''>Select Pizza </option>
             <option value='Peproni'>Peproni Pizza </option>
             <option value='Cheesy'>Cheesy Pizza </option>
             <option value='Melty'>Melty Pizza </option>
          </select> 
        </label>
     </div>

     <input type="submit" />
   </form>
`;

const form = document.forms.order;
let formData;

form.addEventListener("submit", handleSubmit);
form.addEventListener("formdata", handleFormdata);

function handleSubmit(event) {
  event.preventDefault();
  console.log(event.target);

  formData = new FormData(form); // from --> event.target
  console.log(formData);

  console.log([...formData]);

  console.log(formData.values());
  console.log(formData.entries());

  console.log([...formData.values()]);
  console.log([...formData.entries()]);

  for (const entry of formData.entries()) {
    console.log(entry);
  }

  for (const value of formData.values()) {
    console.log(value);
  }

  formData.append("size", "medium");

  console.log([...formData]);
}

function handleFormdata(event) {
  console.log("=============================");
  console.log(event);
  console.log(event.target);
  console.log(event.formData);
  console.log([...event.formData]);

  console.log(event.formData.values());
  console.log(event.formData.entries());

  console.log([...event.formData.values()]);
  console.log([...event.formData.entries()]);

  event.formData.append("test", "value");
  console.log("=============================");
}

*/

/*
// transform the formData

app.innerHTML = `<h1>Modern JavaScript: DOM</h1>
   <form  name="order">
     <div>
       <label>
       Your Name
          <input type="text" name="fullName" />
       </label>
     </div>

     <div>
        <label>
          Which Pizza wold you like to purchase ?
          <select name="pizza">
             <option value=''>Select Pizza </option>
             <option value='Peproni'>Peproni Pizza </option>
             <option value='Cheesy'>Cheesy Pizza </option>
             <option value='Melty'>Melty Pizza </option>
          </select> 
        </label>
     </div>

    <div>
          What Size ?
          <label>
           <input type="radio" name="size" value ="small" /> Small
          </label>

        <label>
           <input type="radio" name="size" value ="medium" checked/> Medium
          </label>

        <label>
           <input type="radio" name="size" value ="Large" /> Large
          </label>
     </div>
     <div>
        Quantity ?
        <input type="number" name="quantity"/>
     <div>
     <input type="submit" />
   </form>
`;

const form = document.forms.order;
let formData;

form.addEventListener("submit", handleSubmit);

function handleSubmit(event) {
  event.preventDefault();
  console.log(event.target);

  formData = new FormData(form); // from --> event.target
  console.log(formData);

  console.log([...formData]);

  // query string

  let asSTring = new URLSearchParams(formData);
  // it wont give the value it will show empty object
  console.log(asSTring);
  asSTring = asSTring.toString();
  console.log(asSTring);

  // json format

  console.log(formData);
  console.log(Object.fromEntries(formData.entries()));
  // convert to json

  let asSTringJson = JSON.stringify(Object.fromEntries(formData.entries()));
  console.log(asSTringJson);
}

*/

// send data to server

app.innerHTML = `<h1>Modern JavaScript: DOM</h1>
   <form  name="order">
     <div>
       <label>
       Your Name
          <input type="text" name="fullName" />
       </label>
     </div>

     <div>
        <label>
          Which Pizza wold you like to purchase ?
          <select name="pizza">
             <option value=''>Select Pizza </option>
             <option value='Peproni'>Peproni Pizza </option>
             <option value='Cheesy'>Cheesy Pizza </option>
             <option value='Melty'>Melty Pizza </option>
          </select> 
        </label>
     </div>

    <div>
          What Size ?
          <label>
           <input type="radio" name="size" value ="small" /> Small
          </label>

        <label>
           <input type="radio" name="size" value ="medium" checked/> Medium
          </label>

        <label>
           <input type="radio" name="size" value ="Large" /> Large
          </label>
     </div>
     <div>
        Quantity ?
        <input type="number" name="quantity"/>
     <div>
     <input type="submit" />
   </form>
`;

const form = document.forms.order;
let formData;

form.addEventListener("submit", handleSubmit);

function handleSubmit(event) {
  event.preventDefault();
  console.log(event.target);

  formData = new FormData(form); // from --> event.target
  console.log(formData);

  console.log([...formData]);

  // query string

  let asSTring = new URLSearchParams(formData);
  // it wont give the value it will show empty object
  console.log(asSTring);
  asSTring = asSTring.toString();
  console.log(asSTring);

  // json format

  console.log(formData);
  console.log(Object.fromEntries(formData.entries()));
  // convert to json

  let asSTringJson = JSON.stringify(Object.fromEntries(formData.entries()));
  console.log(asSTringJson);

  // sending query string with fetch api

  fetch("/fakeapi", {
    method: "post",
    body: asSTring,
    headers: {
      "content-type": "application/z-www-form-urlencoded",
      "x-own-header": "test value",
    },
  });

  // sending json string with fetch api

  fetch("/fakeapi", {
    method: "post",
    body: asSTringJson,
    headers: {
      "content-type": "application/json",
      "x-own-header": "test value",
    },
  });
}
