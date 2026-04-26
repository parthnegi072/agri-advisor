// ============================================================
//  KrishiMitra – OpenWeatherMap Integration
// ============================================================

const WEATHER_ICON_MAP = {
  "01d": "☀️", "01n": "🌙",
  "02d": "⛅", "02n": "⛅",
  "03d": "☁️", "03n": "☁️",
  "04d": "☁️", "04n": "☁️",
  "09d": "🌧️", "09n": "🌧️",
  "10d": "🌦️", "10n": "🌧️",
  "11d": "⛈️", "11n": "⛈️",
  "13d": "❄️", "13n": "❄️",
  "50d": "🌫️", "50n": "🌫️",
};

function getWeatherBasedTip(data) {
  const temp = data.main.temp;
  const condition = data.weather[0].main.toLowerCase();
  const humidity = data.main.humidity;

  if (condition.includes("rain")) {
    return "🌧️ <strong>Farming Tip:</strong> Avoid spraying pesticides or fertilizers today — rain will wash them away. Check drainage in your fields to prevent waterlogging.";
  } else if (condition.includes("thunderstorm")) {
    return "⛈️ <strong>Farming Tip:</strong> Do not work in open fields during a thunderstorm. Secure farm equipment and check crop support structures after the storm passes.";
  } else if (condition.includes("snow")) {
    return "❄️ <strong>Farming Tip:</strong> Cover sensitive crops and seedbeds with polythene sheets. Irrigate fields the night before to insulate roots from freezing temperatures.";
  } else if (temp > 38) {
    return "🌡️ <strong>Farming Tip:</strong> Extreme heat alert! Irrigate crops in the early morning or late evening. Apply mulch to reduce soil surface temperature and moisture loss.";
  } else if (temp < 10) {
    return "🥶 <strong>Farming Tip:</strong> Cold stress risk for tropical crops. Light irrigation in the evening retains soil heat overnight. Avoid nitrogen top-dressing in frost conditions.";
  } else if (humidity > 80) {
    return "💦 <strong>Farming Tip:</strong> High humidity — ideal conditions for fungal diseases. Monitor crops for blight, rust, and powdery mildew. Ensure good air circulation.";
  } else if (condition.includes("clear") && temp >= 22 && temp <= 32) {
    return "✅ <strong>Farming Tip:</strong> Perfect farming weather! Ideal for field operations — sowing, spraying, or harvesting. Make the most of this clear day.";
  } else {
    return "🌾 <strong>Farming Tip:</strong> Monitor your crops and check soil moisture today. Adjust irrigation based on crop stage and current weather conditions.";
  }
}

async function fetchWeather() {
  const city = document.getElementById("cityInput").value.trim();
  if (!city) { alert("Please enter a city name."); return; }

  if (CONFIG.OPENWEATHER_API_KEY === "YOUR_OPENWEATHER_API_KEY") {
    showDemoWeather(city);
    return;
  }

  const resultEl = document.getElementById("weatherResult");
  const tipEl = document.getElementById("weatherTip");
  resultEl.innerHTML = `<div class="w-main"><div class="loader"></div> Fetching weather for ${city}...</div>`;
  resultEl.classList.remove("hidden");
  tipEl.classList.add("hidden");

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${CONFIG.OPENWEATHER_API_KEY}&units=metric`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("City not found. Please check the name.");
    const data = await res.json();
    renderWeather(data);
  } catch (err) {
    resultEl.innerHTML = `<div class="w-main">❌ ${err.message}</div>`;
  }
}

function renderWeather(data) {
  const resultEl = document.getElementById("weatherResult");
  const tipEl = document.getElementById("weatherTip");
  const icon = WEATHER_ICON_MAP[data.weather[0].icon] || "🌤️";
  const sunrise = new Date(data.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const sunset = new Date(data.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  resultEl.innerHTML = `
    <div class="w-main">
      <div class="w-icon">${icon}</div>
      <div>
        <div class="w-temp">${Math.round(data.main.temp)}°C</div>
        <div class="w-city">${data.name}, ${data.sys.country}</div>
        <div class="w-desc">${data.weather[0].description}</div>
      </div>
    </div>
    <div class="w-detail">
      <div class="w-detail-label">Feels Like</div>
      <div class="w-detail-value">${Math.round(data.main.feels_like)}°C</div>
    </div>
    <div class="w-detail">
      <div class="w-detail-label">Humidity</div>
      <div class="w-detail-value">${data.main.humidity}%</div>
    </div>
    <div class="w-detail">
      <div class="w-detail-label">Wind Speed</div>
      <div class="w-detail-value">${(data.wind.speed * 3.6).toFixed(1)} km/h</div>
    </div>
    <div class="w-detail">
      <div class="w-detail-label">Pressure</div>
      <div class="w-detail-value">${data.main.pressure} hPa</div>
    </div>
    <div class="w-detail">
      <div class="w-detail-label">Sunrise</div>
      <div class="w-detail-value">${sunrise}</div>
    </div>
    <div class="w-detail">
      <div class="w-detail-label">Sunset</div>
      <div class="w-detail-value">${sunset}</div>
    </div>
  `;
  resultEl.classList.remove("hidden");
  tipEl.innerHTML = getWeatherBasedTip(data);
  tipEl.classList.remove("hidden");
}

function showDemoWeather(city) {
  const resultEl = document.getElementById("weatherResult");
  const tipEl = document.getElementById("weatherTip");

  const demoData = {
    name: city || "Your City",
    sys: { country: "IN", sunrise: Date.now() / 1000 - 21600, sunset: Date.now() / 1000 + 21600 },
    weather: [{ description: "partly cloudy", icon: "02d", main: "Clouds" }],
    main: { temp: 28, feels_like: 30, humidity: 65, pressure: 1012 },
    wind: { speed: 4.2 }
  };

  renderWeather(demoData);

  tipEl.innerHTML = "⚠️ <strong>Demo Mode:</strong> Add your OpenWeatherMap API key in <code>js/config.js</code> to see live weather. " + getWeatherBasedTip(demoData);
  tipEl.classList.remove("hidden");
}

// Allow Enter key in input
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("cityInput");
  if (input) {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") fetchWeather();
    });
  }
});
