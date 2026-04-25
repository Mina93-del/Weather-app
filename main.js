const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const apikey = "7bdef52d95cd67616db54d81cde676f8";
const imag = document.querySelector(".weather-content img");

async function checkweat(city) {
    const response = await fetch(apiurl + city + `&appid=${apikey}`);
    if (response.status == 404) {
        document.querySelector(".city").innerHTML = `city not found`;
        imag.src = `./img/error.png`;
        document.querySelector(".temp").innerHTML = `:/`;
        document.querySelector(".humidity").innerHTML = `:(`;
        document.querySelector(".wind").innerHTML = `-_-`;

    }
    else {
        var data = await response.json();
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = `${Math.round(data.main.temp)}°c`;
        document.querySelector(".humidity").innerHTML = `${data.main.humidity}%`;
        document.querySelector(".wind").innerHTML = `${data.wind.speed}Km/h`;

        if (data.weather[0].main == "Clouds") { imag.src = `./img/clouds.png`; }
        else if (data.weather[0].main == "Clear") { imag.src = `./img/clear.png`; }
        else if (data.weather[0].main == "Rain") { imag.src = `./img/rain.png`; }
        else if (data.weather[0].main == "Drizzle") { imag.src = `./img/drizzle.png`; }
        else if (data.weather[0].main == "Mist") { imag.src = `./img/mist.png`; }
    }

}
const box = document.querySelector(".search input");
const butt = document.querySelector(".search button");
butt.addEventListener(`click`, () => {
    checkweat(box.value);
})

