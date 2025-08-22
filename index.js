const apiKey = "73dd5c4b5e384b2dacb50454252108"; 
const searchBtn = document.querySelector("button");
const input = document.getElementById("location-input");
const weatherInfo = document.querySelector(".weather-info span");
const weatherTitle = document.querySelector(".weather-info h3");

const hoursContainer = document.querySelector(".hours");
const weeklyContainer = document.querySelectorAll(".forecast > div:not(.heading)");

searchBtn.addEventListener("click", async () => {
  const city = input.value;
  weatherTitle.textContent = `Weather in ${city}`;

  const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=7&aqi=no`);
  const data = await response.json();
  if (data.error) {
    weatherInfo.textContent = "City not found";
  } else {
    weatherInfo.textContent = `${data.current.condition.text}, ${data.current.temp_c}°C`;
 
    const todayHours = data.forecast.forecastday[0].hour;
    hoursContainer.innerHTML = "";
    todayHours.forEach(hour => {
      hoursContainer.innerHTML += `
        <div class="hour">
          <img src="${hour.condition.icon}" alt="icon">
          <h3>${hour.time.split(' ')[1]}</h3>
          <p>${hour.temp_c}°C</p>
        </div>
      `;
    });
  
    data.forecast.forecastday.forEach((dayData, i) => {
        const dayDiv = weeklyContainer[i];
        const dayName = new Date(dayData.date).toLocaleDateString("en-US", { weekday: "long" });
        dayDiv.querySelector(".day").textContent = dayName;
        dayDiv.querySelector(".condition").textContent = dayData.day.condition.text;
        dayDiv.querySelector(".high").textContent = `${dayData.day.maxtemp_c}°C`;
        dayDiv.querySelector(".low").textContent = `${dayData.day.mintemp_c}°C`;
    });
  }
  input.value = "";
});
