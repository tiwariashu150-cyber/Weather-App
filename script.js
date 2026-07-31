const cityInput = document.getElementById("city");
const searchButton = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");
const errorMessage = document.getElementById("errorMessage");


// Run the function when Search button is clicked
searchButton.addEventListener("click", getWeather);


// Also search when user presses Enter
cityInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {
        getWeather();
    }

});



async function getWeather() {


    const city = cityInput.value.trim();



    if (city === "") {

        errorMessage.textContent = "Please enter a city name.";

        return;
    }



    errorMessage.textContent = "Loading...";


    try {


        const locationResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );



        const locationData = await locationResponse.json();



        if (!locationData.results) {

            errorMessage.textContent = "City not found.";

            return;
        }


        const location = locationData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;


        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`
        );

        const weatherData = await weatherResponse.json();


        const currentWeather = weatherData.current;



        cityName.textContent = location.name;



        temperature.textContent =
            `${currentWeather.temperature_2m}°C`;



        humidity.textContent =
            `${currentWeather.relative_humidity_2m}%`;


        wind.textContent =
            `${currentWeather.wind_speed_10m} km/h`;


        const weatherInfo =
            getWeatherCondition(currentWeather.weather_code);


        condition.textContent = weatherInfo.text;



        weatherIcon.src = weatherInfo.icon;

        weatherIcon.alt = weatherInfo.text;



        errorMessage.textContent = "";

    }

    catch (error) {

        console.error(error);

        errorMessage.textContent =
            "Unable to get weather data. Please try again.";

    }

}



function getWeatherCondition(code) {

    if (code === 0) {

        return {
            text: "Clear Sky",
            icon: "https://openweathermap.org/img/wn/01d@2x.png"
        };

    }


    if (code === 1 || code === 2) {

        return {
            text: "Partly Cloudy",
            icon: "https://openweathermap.org/img/wn/02d@2x.png"
        };

    }


    if (code === 3) {

        return {
            text: "Cloudy",
            icon: "https://openweathermap.org/img/wn/03d@2x.png"
        };

    }


    if (code >= 51 && code <= 67) {

        return {
            text: "Rainy",
            icon: "https://openweathermap.org/img/wn/10d@2x.png"
        };

    }


    if (code >= 71 && code <= 77) {

        return {
            text: "Snowy",
            icon: "https://openweathermap.org/img/wn/13d@2x.png"
        };

    }


    if (code >= 80 && code <= 82) {

        return {
            text: "Rain Showers",
            icon: "https://openweathermap.org/img/wn/09d@2x.png"
        };

    }


    if (code >= 95) {

        return {
            text: "Thunderstorm",
            icon: "https://openweathermap.org/img/wn/11d@2x.png"
        };

    }


    return {
        text: "Unknown Weather",
        icon: ""
    };

}