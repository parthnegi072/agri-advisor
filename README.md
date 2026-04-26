# 🌾 KrishiMitra – Agriculture Advisory Portal

> **Web Technology Mini Project | 6th Semester**  
> Application Domain: **Agriculture Advisory**  
> Primary Focus: **Dynamic Tips** | Secondary Focus: **API Usage**

---

## 📸 Overview

**KrishiMitra** (meaning "Farmer's Friend") is a dynamic web-based agriculture advisory application that provides:

- 🌤️ **Live Weather Data** via OpenWeatherMap API
- 🤖 **AI Crop Advisor** via Google Gemini API
- 🌾 **Dynamic Farming Tips** (Crop, Pest, Weather, Irrigation)
- 📱 **Responsive Design** for mobile and desktop

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Structure & Semantic Markup |
| CSS3 | Styling, Animations, Flexbox/Grid |
| Vanilla JavaScript | DOM Manipulation, Fetch API |
| OpenWeatherMap API | Live weather data |
| Google Gemini API | AI-powered crop advisory |
| Google Fonts | Playfair Display + DM Sans |

---

## 📁 Project Structure

```
agri-advisor/
├── index.html              # Main HTML page
├── css/
│   └── style.css           # All styles
├── js/
│   ├── config.js           # 🔑 API Keys (edit this!)
│   ├── tips.js             # Dynamic tips data & filter logic
│   ├── weather.js          # OpenWeatherMap API integration
│   ├── advisor.js          # Google Gemini AI integration
│   └── main.js             # App init & navigation
├── assets/
│   └── favicon.svg         # App icon
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/agri-advisor.git
cd agri-advisor
```

### 2. Get Free API Keys

#### 🌤️ OpenWeatherMap (Weather Data)
1. Go to [openweathermap.org/api](https://openweathermap.org/api)
2. Sign up for a free account
3. Copy your API key from the dashboard

#### 🤖 Google Gemini (AI Advisor)
1. Go to [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key" — it's free!

### 3. Add Your API Keys

Open `js/config.js` and replace the placeholder values:

```javascript
const CONFIG = {
  OPENWEATHER_API_KEY: "paste_your_openweather_key_here",
  GEMINI_API_KEY:      "paste_your_gemini_key_here",
  GEMINI_MODEL:        "gemini-1.5-flash",
};
```

### 4. Run the Project

Simply open `index.html` in your browser — no build step needed!

```bash
# Or use VS Code Live Server (recommended)
# Right-click index.html → "Open with Live Server"
```

---

## ✨ Features

### 🌾 Dynamic Farming Tips
- 18+ categorized tips covering: Crop & Soil, Pest Control, Weather, Irrigation
- One-click filtering by category
- Cards with smooth animations

### 🌤️ Live Weather Advisory
- Real-time weather for any city
- Shows: Temperature, Humidity, Wind Speed, Sunrise/Sunset
- **Context-aware farming tip** based on current weather

### 🤖 AI Crop Advisor (Gemini)
- Conversational AI tuned for Indian agriculture
- Quick-prompt buttons for common queries
- Supports Hindi/Hinglish queries
- Works in demo mode without an API key

---

## 📋 Web Technology Concepts Covered

| Concept | Where Used |
|---|---|
| Semantic HTML5 | `<nav>`, `<section>`, `<footer>` |
| CSS Grid & Flexbox | Tips grid, weather card, chat UI |
| CSS Custom Properties | Theming via `--variables` |
| CSS Animations | Floating cards, tip card fadeUp |
| Fetch API | Weather & Gemini API calls |
| Async/Await | All API calls |
| DOM Manipulation | Tips filtering, chat messages |
| Event Listeners | Tabs, search, chat input |
| Responsive Design | Media queries, mobile nav |
| External REST APIs | OpenWeatherMap + Gemini |

---

## 📌 Demo Mode

The app works **without API keys** in demo mode:
- Weather shows sample data for any entered city
- AI Advisor returns pre-written farming tips

---

## 🔒 Security Note

> **Never commit real API keys to GitHub!**  
> This project uses `js/config.js` for API keys. For production, use environment variables or a backend proxy.

Add `config.js` to `.gitignore` if sharing publicly:
```
js/config.js
```

---

## 👨‍💻 Author

**[Your Name]**  
B.Tech CSE | 6th Semester  
Roll No: [Your Roll No]  
Subject: Web Technology  

---

## 📄 License

This project is for educational purposes.

---

*Built with 🌱 for farmers, by students*
