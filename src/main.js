import "./style.css";

// our furst ajax call with XMLHTTP object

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
  });

  console.log("3");
}

getCountry("pakistan");
