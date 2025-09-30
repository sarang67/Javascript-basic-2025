import "./style.css";
import "./style.css";

/*
// our furst ajax call with XMLHTTP object , parllel api call

const countriesConteiner = document.querySelector(".countries");
console.log(countriesConteiner);

function getCountry(country) {
  //1) create xmlhttp request instance

  const request = new XMLHttpRequest();
  console.log(request);

  request.open("get", `https://restcountries.com/v2/name/${country}`);

  // asynchronus behaviour
  request.send();

  console.log("1");

  request.addEventListener("load", function () {
    // handling asynchronus behaviour handling via callback function
    console.log("2");
    console.log(this.responseText);
    console.log(JSON.parse(this.responseText));
    const [data] = JSON.parse(this.responseText);
    console.log(data);
    let html = `
        <article class="country">
              <img class="country__img" src="${data.flag}" />
              <div class="country__data">
                <h3 class="country__name">${data.name}</h3>
                <h4 class="country__region">${data.region}</h4>
                <p class="country__row"><span>👫</span>${data.population}</p>
                <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
                <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
              </div>
          </article>
    `;

    console.log(html);
    countriesConteiner.insertAdjacentHTML("beforeend", html);
    countriesConteiner.style.opacity = 1;
  });
}

getCountry("usa");
getCountry("germany");
getCountry("canada");

*/

/*

// sequential api call, and problem of teh callback hell

const countriesConteiner = document.querySelector(".countries");

const renderCountry = function (data, className) {
  let html = `
        <article class="country ${className}">
              <img class="country__img" src="${data.flag}" />
              <div class="country__data">
                <h3 class="country__name">${data.name}</h3>
                <h4 class="country__region">${data.region}</h4>
                <p class="country__row"><span>👫</span>${data.population}</p>
                <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
                <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
              </div>
          </article>
    `;

  console.log(html);
  countriesConteiner.insertAdjacentHTML("beforeend", html);
  countriesConteiner.style.opacity = 1;
};

const getCountryAndNeighbour = function (country) {
  const reuest = new XMLHttpRequest();
  console.log(reuest);
  reuest.open("get", `https://restcountries.com/v2/name/${country}`);
  reuest.send();

  reuest.addEventListener("load", function () {
    console.log(this.responseText);
    console.log(JSON.parse(this.responseText));
    const [data] = JSON.parse(this.responseText);

    // render country 1
    renderCountry(data);

    // render neighbour country 1
    const [neighbour] = data.borders;
    console.log(neighbour);

    if (!neighbour) {
      return;
    }

    const reuest2 = new XMLHttpRequest();
    reuest2.open("get", `https://restcountries.com/v2/alpha/${neighbour}`);
    reuest2.send();

    reuest2.addEventListener("load", function () {
      console.log(reuest2.responseText);
      console.log(JSON.parse(reuest2.responseText));
      const data = JSON.parse(reuest2.responseText);
      renderCountry(data, "neighbour");
    });
  });
};

getCountryAndNeighbour("usa");

setTimeout(() => {
  console.log("result 1 after 1 min ");
  setTimeout(() => {
    console.log("result 2 after 2 min ");
    setTimeout(() => {
      console.log("result 3 after 3 min ");
      setTimeout(() => {
        console.log("result 4 after 4 min ");
        setTimeout(() => {
          console.log("result 5 after 5 min ");
        }, 1000);
      }, 1000);
    }, 1000);
  }, 1000);
}, 1000);


*/

// promise and fetch api

//const request = fetch(`https://restcountries.com/v2/name/usa`);
//console.log(request);

//const countriesConteiner = document.querySelector(".countries");

const renderCountry = function (data, className) {
  let html = `
        <article class="country ${className}">
              <img class="country__img" src="${data.flag}" />
              <div class="country__data">
                <h3 class="country__name">${data.name}</h3>
                <h4 class="country__region">${data.region}</h4>
                <p class="country__row"><span>👫</span>${data.population}</p>
                <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
                <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
              </div>
          </article>
    `;

  console.log(html);
  countriesConteiner.insertAdjacentHTML("beforeend", html);
  countriesConteiner.style.opacity = 1;
};

const getCountry = function (country) {
  const request = fetch(`https://restcountries.com/v2/name/${country}`);

  console.log(request); // promise kind of object

  request
    .then((data) => {
      console.log(data); // Response
      // console.log(data.json()); // again give you  a promise
      return data.json();
    })
    .then((data) => {
      console.log(data);
    });
};

getCountry("usa");
