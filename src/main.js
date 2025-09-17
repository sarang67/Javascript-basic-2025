import "./style.css";

const app = document.getElementById("app");

//app.innerHTML = `<h1>Modern JavaScript: DOM</h1>`;

/*
// event-bubbling-capturing-propagation

app.innerHTML = `<h1>Modern JavaScript: DOM</h1>

   <div class="one" style="border:1px solid red; padding:20px">
        <div class="two" style="border:1px solid green; padding:20px;">
              <button class="three">Click me</button>
        </div>
   </div>
`;

const one = document.querySelector(".one");
const two = document.querySelector(".two");
const three = document.querySelector(".three");

function handleCLick(event) {
  console.log(event.target); //  target
  //event.stopPropagation();
  //event.stopImmediatePropagation();
  //console.log(event.currentTarget); // parent from where event listner is happening for the target
  //console.dir(event.currentTarget);
}

// function handleCLick2(event) {
//   console.log(event.target); //  target
//   console.log(event.currentTarget); // parent from where event listner is happening for the target
//   //console.dir(event.currentTarget);
// }

// // i am ececuting my event lsitener  in capturing phase
// one.addEventListener("click", handleCLick, { capture: true });
// two.addEventListener("click", handleCLick, true);
// three.addEventListener("click", handleCLick, true);

// i am ececuting my event lsitener  in bubbling phase

one.addEventListener("click", handleCLick);
two.addEventListener("click", handleCLick);
three.addEventListener("click", handleCLick);

three.addEventListener("click", () => {
  console.log("btn clicked");
});
*/

/*
// prevent default()
//

app.innerHTML = `
      <h1>Modern JavaScript: DOM</h1>
      <form>
         <label>
           Sign up email
           <input type="email"  id="email"/>
         </label>
         <br/>
        <label>
           i agree with the terms and condition
           <input type="checkbox"  id="terms"/>
         </label>
            <br/>
        <button type="submit">Submit </button>
    </form>

    <a href="www.google.com" target="_blank">google.com</a>
`;

const form = document.querySelector("form");
const email = document.querySelector("#email");
const terms = document.querySelector("#terms");

console.dir(form);

form.addEventListener("submit", handleSubmit);

function handleSubmit(event) {
  if (!(email.value && terms.checked)) {
    event.preventDefault();
    console.log(event.defaultPrevented); // trur
    return;
  }
  console.log(event.defaultPrevented); // false
  console.log("form submitted");
}

// terms.addEventListener("click", (event) => {
//   event.preventDefault();
// });

document
  .querySelector("a")
  .addEventListener("click", (event) => event.preventDefault());
*/

/*
// Event Delegation and dynamic events

app.innerHTML = `<h1>Modern JavaScript: DOM</h1>
   <button> Add Vidio </button>
    <ul id="list">
        <li> Vidio 1</li>
        <li> Vidio 2</li>
        <li> Vidio 3</li>
        <li> Vidio 4</li>
    </ul>
`;

const btn = document.querySelector("button");
const list = document.querySelector("#list");

//onst listItem = document.querySelectorAll("li");
// console.log(listItem);
// const items = [...listItem];

list.addEventListener("click", (event) => {
  console.log(event.target.nodeName);
  if (event.target.nodeName === "LI") {
    console.log(event.target.innerText);
  }
});

// items.forEach((item) => {
//   console.log(item);
//   item.addEventListener("click", handleCLick);
// });

// function handleCLick(event) {
//   console.log(event.target.innerText);
// }

// const li = document.createElement("li");
// li.innerText = "Vidio 5";
// list.append(li);
// li.addEventListener("click", handleCLick);

btn.addEventListener("click", () => {
  const listItem = document.querySelectorAll("li");
  //console.log(listItem);
  const li = document.createElement("li");
  li.innerText = `Vidio ${listItem.length + 1}`;
  list.append(li);
  // li.addEventListener("click", handleCLick);
});
*/

// key board event
app.innerHTML = `<h1>Modern JavaScript: DOM</h1>

    <div style="height : 1000px; border:1px solid red">
`;

document.addEventListener("keydown", (event) => {
  //console.log(event.key, event.code);
});

document.addEventListener("keyup", (event) => {
  console.log(event.key, event.code);
});

document.addEventListener("keydown", (event) => {
  switch (event.key) {
    case "a": {
      console.log("I am a key a");
      break;
    }

    case "Shift": {
      console.log("Shift pressed");
      break;
    }

    case "ArrowUp": {
      console.log("ArrowUp pressed");
      event.preventDefault();
      break;
    }

    case "ArrowDown": {
      event.preventDefault();
      console.log("ArrowUp pressed");
      break;
    }
  }
});
