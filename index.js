const http = require("http");
const config = require("./config");

const city = process.argv[2];
if (!city) {
  console.log("Укажите город.");
  process.exit(1);
}

if (!config.weatherApiKey) {
  console.log("Ошибка: WEATHER_API_KEY не задан.");
  process.exit(1);
}

const url = `http://api.weatherstack.com/current?access_key=${config.weatherApiKey}&query=${city}`;

const request = http.get(url, (response) => {
  request.on("error", (error) => {
    console.log("Ошибка запроса:", error.message);
  });
  let data = "";

  response.on("data", (chunk) => {
    data += chunk;
  });

  response.on("end", () => {
    const weather = JSON.parse(data);

    if (weather.error) {
      console.log("Ошибка API:", weather.error.info);
      return;
    }

    console.log(`Погода в городе ${weather.location.name}`);
    console.log(`Температура: ${weather.current.temperature}°C`);
    console.log(`Ощущается как: ${weather.current.feelslike}°C`);
    console.log(`Влажность: ${weather.current.humidity}%`);
    console.log(`Ветер: ${weather.current.wind_speed} км/ч`);
    console.log(`Направление ветра: ${weather.current.wind_dir}`);
  });
});
