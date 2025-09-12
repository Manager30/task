

const apiKey = "4dc1c758fd850280dbbe6911d0e16221";
// const apiURL = "https://openweathermap.org/data/2.5/weather?q=berlin&appid=863242cfb2b1d357e6093d9a4df19a4b&units=metric";
const apiURL = "https://openweathermap.org/data/2.5/weather?units=metric&q="

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const response = await fetch(apiURL +city + `&appid=${apiKey}`)

    if (response.status == 404) {

    }


    var data = await response.json();
    
    console.log(data);
    
    document.querySelector(".city").innerHTML = data.name
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp)  + "°C"
    document.querySelector(".humidity").innerHTML = data.main.humididty + "%"
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h"
    document.querySelector(".humidity").innerHTML = data.wind;


    if (data.weather[0].main == "Clouds") {
        weatherIcon.src = ""
    }
    else if  (data.weather[0].main == "Clear") {
        weatherIcon.src = ""
    }
    else if (data.weather[0].main == "Rain") {
        weatherIcon.src = ""
    }
    else if (data.weather[0].main == "Drizzle") {
        weatherIcon.src = ""
    }
    else if (data.weather[0].main == "Mist") {
        weatherIcon.src = ""
    }

    document.querySelector(".weather").style.display = "block"


}

searchBox.addEventListener('click', () => {
    checkWeather(searchBox.value);
    console.log('working');
})


// checkWeather(city)