const apiKey = "b38ece1eeaeb1154881f91cdac8cd2be";
const apiUrl = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=`;

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search  button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city){
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (!city) {
    alert("Please enter a city name");
    return;
    }


    if(response.status == 404){
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    }else {
    var data = await response.json();

    // console.log(data);

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
   document.querySelector(".wind").innerHTML = (data.wind.speed * 3.6).toFixed(2) + " km/hr";


    if(data.weather[0].main == "Clouds"){
        weatherIcon.src = "./clouds.png";
    }else if (data.weather[0].main == "Clear"){
        weatherIcon.src = "./clear.png";
    }else if(data.weather[0].main == "Rain"){
        weatherIcon.src = "./rain.png";
    }else if(data.weather[0].main == "Drizzle"){
        weatherIcon.src = "./drizzle.png";
    }else if(data.weather[0].main == "Mist"){
        weatherIcon.src = "./mist.png";
    }

    document.querySelector(".weather").style.display = "block"; 
    }

}

searchBtn.addEventListener("click" , () => {
    checkWeather(searchBox.value);
});

searchBox.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);
    }
});