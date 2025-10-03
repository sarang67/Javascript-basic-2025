import "./style.css";

const countriesContainer = document.querySelector(".countries");
const btn = document.querySelector(".btn-country");

const renderCountry = function (data, className = "") {
  const html = `
          <article class="country ${className}" >
          <img class="country__img" src="${data.flag}" />
          <div class="country__data">
            <h3 class="country__name">${data.name}</h3>
            <h4 class="country__region">${data.region}</h4>
            <p class="country__row"><span>👫</span>${data.population}</p>
            <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
            <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
          </div>
        </article>`;

  countriesContainer.insertAdjacentHTML("beforeend", html);
  //countriesContainer.style.opacity = 1;
};

const renderError = function (msg) {
  countriesContainer.insertAdjacentText("beforeend", msg);
  // countriesContainer.style.opacity = 1;
};

/*

const getCountryAndNeighbour = function (country) {
  const request = new XMLHttpRequest();
  request.open("get", `https://restcountries.com/v2/name/${country}`);
  request.send();

  request.addEventListener("load", function () {
    const [data] = JSON.parse(this.responseText);
    console.log(data);

    // Render country 1
    renderCountry(data);

    // get neighbour country 2
    const [neighbour] = data.borders;

    const request2 = new XMLHttpRequest();
    request2.open("get", `https://restcountries.com/v2/alpha/${neighbour}`);
    request2.send();

    request2.addEventListener("load", function () {
      const data2 = JSON.parse(this.responseText);
      console.log(data2);

      renderCountry(data2, "neighbour");
    });
  });
};
// res.dpsomethimng();
getCountryAndNeighbour("usa");

setTimeout(() => {
  console.log("1 seconed passed");
  setTimeout(() => {
    console.log("2 seconed passed");
    setTimeout(() => {
      console.log("3 seconed passed");
      setTimeout(() => {
        console.log("4 seconed passed");
        setTimeout(() => {
          console.log("5 seconed passed");
        }, 1000);
      }, 1000);
    }, 1000);
  }, 1000);
}, 1000);

*/

/*
const getCountryAndNeighbour = function (country) {
  // request // promise <Response> new Response()
  const request = fetch(`https://restcountries.com/v2/name/${country}`);

  console.log(request);

  request
    .then((response) => {
      console.log(response);
      return response.json();
    })
    .then((datas) => {
      console.log(datas);
      const [data] = datas;
      renderCountry(data);
    });
};

getCountryAndNeighbour("usa");
getCountryAndNeighbour("germany");
getCountryAndNeighbour("australia");
*/

const getCountryAndNeighbour = function (country) {
  // request // promise <Response> new Response()
  const request = fetch(`https://restcountries.com/v2/name/${country}`);

  console.log(request);

  request
    .then((response) => {
      //console.log(response);
      if (!response.ok) {
        throw new Error(
          `Something went wrong 😔😔 and status is ${response.status}`
        );
      }
      return response.json(); // promise
    })
    .then((datas) => {
      //console.log(datas);
      const [data] = datas;
      // first country render
      renderCountry(data);

      // render its border country
      //console.log(data.borders[0]);
      //const neighbour = data?.borders?;
      const neighbour = data?.borders?.[0];
      if (!neighbour) {
        throw new Error(
          `Sorry country not found , because ${country} does not have any border `
        );
      }

      const req2 = fetch(`https://restcountries.com/v2/alpha/${neighbour}`);
      //console.log(req2);
      return req2;
    })
    .then((response) => {
      if (!response.ok) {
        throw new Error(
          `Something went wrong 😔😔 and status is ${response.status}`
        );
      }
      //console.log(response);
      return response.json();
    })
    .then((data) => {
      //console.log(data);
      renderCountry(data, "neighbour");
    })
    .catch((errData) => {
      console.log(errData);
      // renderError(" something went wrong 😔😔 , we will get back soon !!!");
      renderError(errData.message);
    })
    .finally(() => {
      // cleanup task or common task
      //console.log("I will always run");
      countriesContainer.style.opacity = 1;
    });
};

//getCountryAndNeighbour("usa");
// getCountryAndNeighbour("germany");
// getCountryAndNeighbour("australia");

//console.log(btn);

btn.addEventListener("click", () => {
  getCountryAndNeighbour("australia");
});

// 2018
// async await syntax
