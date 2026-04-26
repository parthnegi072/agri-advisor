// ============================================================
//  KrishiMitra – Dynamic Farming Tips
// ============================================================

const TIPS = [
  // Crop & Soil
  {
    id: 1, category: "crop", emoji: "🌾",
    title: "Rotate Your Crops Annually",
    body: "Crop rotation prevents soil nutrient depletion and breaks pest cycles. Alternate between nitrogen-fixing legumes and heavy feeders like wheat or maize.",
  },
  {
    id: 2, category: "crop", emoji: "🧪",
    title: "Test Soil pH Before Sowing",
    body: "Most crops thrive at pH 6.0–7.5. Use a soil test kit before planting. Add lime to raise pH or sulfur to lower it for optimal nutrient uptake.",
  },
  {
    id: 3, category: "crop", emoji: "🌱",
    title: "Use Organic Compost",
    body: "Mix farm compost at 5 tons/hectare before sowing. It improves soil structure, water retention, and provides slow-release nutrients to plants.",
  },
  {
    id: 4, category: "crop", emoji: "🌿",
    title: "Green Manuring Technique",
    body: "Grow dhaincha or sunhemp before the main crop and plow them back. This adds 80–100 kg nitrogen/hectare naturally, reducing fertilizer costs.",
  },
  {
    id: 5, category: "crop", emoji: "🫘",
    title: "Inter-Cropping Legumes",
    body: "Grow moong or arhar between rows of maize or sugarcane. Legumes fix atmospheric nitrogen, benefiting the main crop and giving an extra yield.",
  },

  // Pest Control
  {
    id: 6, category: "pest", emoji: "🐛",
    title: "Neem Oil Spray for Aphids",
    body: "Mix 5 ml neem oil + 1 ml dish soap in 1 litre water. Spray in the morning or evening every 7 days to control aphids, mites, and whiteflies without chemicals.",
  },
  {
    id: 7, category: "pest", emoji: "🪲",
    title: "Yellow Sticky Traps",
    body: "Hang yellow sticky traps at canopy level — 5 traps per acre. They attract and trap thrips, whiteflies, and fungus gnats effectively without pesticides.",
  },
  {
    id: 8, category: "pest", emoji: "🦟",
    title: "Pheromone Traps for Bollworm",
    body: "Install pheromone traps at 5/acre to monitor and mass-trap bollworm moths in cotton and tomato. Replace lures every 3–4 weeks for best results.",
  },
  {
    id: 9, category: "pest", emoji: "🍄",
    title: "Prevent Fungal Blight",
    body: "Avoid overhead irrigation in humid weather. Space plants adequately and spray Mancozeb 0.25% at the first sign of leaf spots to prevent blight spread.",
  },
  {
    id: 10, category: "pest", emoji: "🌾",
    title: "Stem Borer Management",
    body: "Apply Carbofuran granules at 1 kg a.i./hectare in the whorl stage of crops like paddy and maize to protect against stem borer infestation.",
  },

  // Weather
  {
    id: 11, category: "weather", emoji: "🌧️",
    title: "Pre-Monsoon Field Preparation",
    body: "Before the monsoon arrives, plow the field 15–20 cm deep and make ridges and furrows across the slope to conserve rainwater and reduce runoff.",
  },
  {
    id: 12, category: "weather", emoji: "☀️",
    title: "Summer Mulching",
    body: "Apply 5–8 cm of straw or plastic mulch around plants in summer. It reduces soil temperature by 5–8°C, conserves moisture, and suppresses weeds.",
  },
  {
    id: 13, category: "weather", emoji: "❄️",
    title: "Frost Protection for Crops",
    body: "During winter frost alerts, irrigate fields the evening before (wet soil holds warmth). Use smoke screens or polythene covers to protect sensitive crops.",
  },
  {
    id: 14, category: "weather", emoji: "💨",
    title: "Wind Break Planting",
    body: "Plant rows of eucalyptus or poplar trees on the windward side of your farm. Windbreaks reduce wind speed by 60–70%, protecting crops from lodging.",
  },

  // Irrigation
  {
    id: 15, category: "irrigation", emoji: "💧",
    title: "Drip Irrigation Saves 50% Water",
    body: "Switch from flood irrigation to drip systems. They deliver water directly to the root zone, saving 40–60% water while increasing yield by 20–30%.",
  },
  {
    id: 16, category: "irrigation", emoji: "🕖",
    title: "Irrigate in Early Morning",
    body: "Water your fields between 5–8 AM. Evaporation loss is minimal, plants absorb water better, and wet foliage dries quickly reducing fungal disease risk.",
  },
  {
    id: 17, category: "irrigation", emoji: "📏",
    title: "Check Soil Moisture Properly",
    body: "Squeeze a handful of soil — if it forms a ball and crumbles when poked, moisture is ideal. Water only when needed to avoid waterlogging and root rot.",
  },
  {
    id: 18, category: "irrigation", emoji: "🌾",
    title: "Critical Irrigation Stages for Wheat",
    body: "Wheat requires irrigation at Crown Root Initiation (21 DAS), Tillering (45 DAS), Jointing (65 DAS), and Grain Filling (90 DAS) stages for best yield.",
  },
];

function renderTips(filter = "all") {
  const grid = document.getElementById("tipsGrid");
  const filtered = filter === "all" ? TIPS : TIPS.filter(t => t.category === filter);

  grid.innerHTML = "";

  filtered.forEach((tip, i) => {
    const card = document.createElement("div");
    card.className = `tip-card ${tip.category}`;
    card.style.animationDelay = `${i * 0.07}s`;
    card.innerHTML = `
      <div class="tip-emoji">${tip.emoji}</div>
      <div class="tip-title">${tip.title}</div>
      <div class="tip-body">${tip.body}</div>
      <span class="tip-tag">${tip.category}</span>
    `;
    grid.appendChild(card);
  });
}

function filterTips(category, btn) {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  btn.classList.add("active");
  renderTips(category);
}
