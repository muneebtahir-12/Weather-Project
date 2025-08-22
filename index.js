const apiKey = "73dd5c4b5e384b2dacb50454252108"; 
const searchBtn = document.querySelector("button");
const input = document.getElementById("location-input");
const weatherInfo = document.querySelector(".weather-info span");
const weatherTitle = document.querySelector(".weather-info h3");

const hoursContainer = document.querySelector(".hours");
const weeklyContainer = document.querySelectorAll(".forecast > div:not(.heading)");

let index = 0;

function showSlides(slides) {
  if (!slides.length) return;
  slides.forEach(slide => slide.classList.remove('active'));
  for (let i = 0; i < 3; i++) {
    let current = (index + i) % slides.length;
    slides[current].classList.add('active');
  }
}

searchBtn.addEventListener("click", async () => {
  const city = input.value;
  weatherTitle.textContent = `Weather in ${city}`;

  const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=7&aqi=no`);
  const data = await response.json();
  if (data.error) {
    weatherInfo.textContent = "City not found";
    hoursContainer.innerHTML = "";
    index = 0;
  } else {
    weatherInfo.textContent = `${data.current.condition.text}, ${data.current.temp_c}°C`;

    // Hourly forecast for today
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

    // Weekly forecast for next 7 days
    data.forecast.forecastday.forEach((dayData, i) => {
      const dayDiv = weeklyContainer[i];
      const dayName = new Date(dayData.date).toLocaleDateString("en-US", { weekday: "long" });
      dayDiv.querySelector(".day").textContent = dayName;
      dayDiv.querySelector(".condition").textContent = dayData.day.condition.text;
      dayDiv.querySelector(".high").textContent = `${dayData.day.maxtemp_c}°C`;
      dayDiv.querySelector(".low").textContent = `${dayData.day.mintemp_c}°C`;
    });

    // first 3 slides
    index = 0;
    const slides = document.querySelectorAll('.hour');
    showSlides(slides);

    // Update next/prev
    let next = document.querySelector('.next');
    let prev = document.querySelector('.prev');
    next.onclick = () => {
      index = (index + 3) % slides.length;
      showSlides(slides);
    };
    prev.onclick = () => {
      index = (index - 3 + slides.length) % slides.length;
      showSlides(slides);
    };
  }
  input.value = "";
});

//first load (if any)
window.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.hour');
  showSlides(slides);

  let next = document.querySelector('.next');
  let prev = document.querySelector('.prev');
  next.onclick = () => {
    index = (index + 3) % slides.length;
    showSlides(slides);
  };
  prev.onclick = () => {
    index = (index - 3 + slides.length) % slides.length;
    showSlides(slides);
  };
});