const API_KEY="17cf0940f4d74446a42211639251309";
let Card = document.getElementById("Card");
let card2=document.getElementById("Card2");
let card3=document.getElementById("Card3");
let btnsearch = document.getElementById("btnsearch");
let inputcity = document.getElementById("inputcity");
let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
let today = new Date();
let dayName = days[today.getDay()];


async function Getweather(city = "cairo") {
  let data = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${city}&days=3&aqi=no`
  );
  let res = await data.json();
  display(res);
}


function display(data) {
console.log(data.forecast.forecastday.length);
const tommoro=data.forecast.forecastday[1];
const after=data.forecast.forecastday[2];
  Card.innerHTML = `
   <div class="container shadow-lg">
    <div class="card-header text-center ">
      <h5>${dayName}</h5>
    </div>
    <div class="card-body text-center">
      <h4><p class="text-primary fw-semibold fs-1">The Location :</p>${data.location.name}</h4>
      <h1><p class=" fw-bold ">The Temp :</p>${data.current.temp_c}<sub>o</sub>C</h1>
      <img src="${data.current.condition.icon}" alt="">
      <h5><p class="text-muted fw-bold ">The Condition :</p>${data.current.condition.text}</h5>
    </div>
   </div>
  `;
  card2.innerHTML=
  ` <div class="container shadow-lg">
      <div class="card-header text-center">
        <h5>Tomorrow</h5>
      </div>
      <div class="card-body text-center">
       
        <h4><p class="text-primary fw-semibold fs-1">The Location :</p>${data.location.name}</h4>

        
        <h1><p class=" fw-bold ">The Temp :</p>${tommoro.day.avgtemp_c}<sub>o</sub>C</h1>

        <img src="${tommoro.day.condition.icon}" alt="">
        <h5 class="text-muted"><p class="text-muted fw-bold ">The Condition :</p>${tommoro.day.condition.text}</h5>
      </div>
    </div>
  `;
  card3.innerHTML=`
  <div class="container shadow-lg">
      <div class="card-header text-center">
        <h5>After</h5>
      </div>
      <div class="card-body text-center">
       
        <h4><p class="text-primary fw-semibold fs-1">The Location :</p>${data.location.name}</h4>

        
        <h1><p class=" fw-bold ">The Temp :</p>${after.day.avgtemp_c}<sub>o</sub>C</h1>

        <img src="${after.day.condition.icon}" alt="">
        <h5 class="text-muted"><p class="text-muted fw-bold ">The Condition :</p>${after.day.condition.text}</h5>
      </div>
    </div>
  `
}


btnsearch.addEventListener("click", function () {
  let city = inputcity.value;
  Getweather(city);
});
