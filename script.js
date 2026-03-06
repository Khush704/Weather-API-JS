let apiKey = "e8da817f5a4489006c86d20a08f48929";
let button = document.getElementById("get-weather");

button.addEventListener("click", getWeather);

async function getWeather() {

    let city = document.getElementById("city").value;

    let url = "https://api.openweathermap.org/data/2.5/weather?q="
        + city +
        "&units=metric&appid=" + apiKey;

    let response = await fetch(url);
    let data = await response.json();
    console.log(data);

    document.getElementById("city-name").innerText = data.name;

    document.getElementById("temperature").innerText =
        data.main.temp + "°C";

    document.getElementById("description").innerText =
        "Weather: " + data.weather[0].description;

}