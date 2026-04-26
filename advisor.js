// ============================================================
//  KrishiMitra – Gemini AI Advisor Integration
// ============================================================

const SYSTEM_PROMPT = `You are KrishiMitra, an expert agriculture advisor for Indian farmers. 
You provide practical, easy-to-understand advice on:
- Crop selection and sowing schedules
- Soil health and fertilizer recommendations
- Pest and disease identification and control
- Irrigation techniques and schedules
- Weather-based farming decisions
- Government schemes for farmers (PM-Kisan, etc.)

Always respond in a friendly, simple manner. Use bullet points for clarity. 
Keep responses concise (max 200 words). Add 1-2 relevant emojis.
If asked in Hindi/Hinglish, respond in that language.`;

function appendMessage(role, text) {
  const container = document.getElementById("chatMessages");
  const div = document.createElement("div");
  div.className = `chat-msg ${role}`;

  const avatar = role === "bot" ? "🌾" : "👨‍🌾";
  div.innerHTML = `
    <span class="avatar">${avatar}</span>
    <div class="bubble">${text}</div>
  `;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function appendTyping() {
  const container = document.getElementById("chatMessages");
  const div = document.createElement("div");
  div.className = "chat-msg bot";
  div.id = "typingIndicator";
  div.innerHTML = `
    <span class="avatar">🌾</span>
    <div class="bubble" style="opacity:0.6; font-style:italic;">KrishiMitra is thinking...</div>
  `;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function removeTyping() {
  const el = document.getElementById("typingIndicator");
  if (el) el.remove();
}

async function askAI() {
  const input = document.getElementById("userQuery");
  const query = input.value.trim();
  if (!query) return;

  appendMessage("user", query);
  input.value = "";

  if (CONFIG.GEMINI_API_KEY === "YOUR_GEMINI_API_KEY") {
    appendTyping();
    await delay(1200);
    removeTyping();
    appendMessage("bot", getDemoResponse(query));
    return;
  }

  appendTyping();

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${CONFIG.GEMINI_MODEL}:generateContent?key=${CONFIG.GEMINI_API_KEY}`;
    const body = {
      contents: [
        {
          parts: [
            { text: SYSTEM_PROMPT + "\n\nFarmer's question: " + query }
          ]
        }
      ],
      generationConfig: { maxOutputTokens: 512, temperature: 0.7 }
    };

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });

    if (!res.ok) throw new Error("API error: " + res.status);
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    removeTyping();
    appendMessage("bot", text || "Sorry, I couldn't get a response. Please try again.");
  } catch (err) {
    removeTyping();
    appendMessage("bot", `❌ Error: ${err.message}. Check your API key in <code>js/config.js</code>.`);
  }
}

function quickAsk(text) {
  document.getElementById("userQuery").value = text;
  askAI();
}

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

// Demo responses for when API key is not set
function getDemoResponse(query) {
  const q = query.toLowerCase();
  if (q.includes("aphid") || q.includes("pest")) {
    return "🐛 <strong>Aphid Control Tips:</strong><br>• Spray neem oil (5ml/litre) + dish soap every 7 days<br>• Release ladybird beetles as natural predators<br>• Install yellow sticky traps<br>• Avoid excess nitrogen fertilizer (attracts aphids)<br><br>Add your Gemini API key in <code>js/config.js</code> for full AI-powered answers!";
  }
  if (q.includes("wheat") || q.includes("irrigation")) {
    return "💧 <strong>Wheat Irrigation Schedule:</strong><br>• CRI Stage – 21 DAS (most critical)<br>• Tillering – 40–45 DAS<br>• Jointing – 60–65 DAS<br>• Flowering – 80–85 DAS<br>• Grain Filling – 100–105 DAS<br><br>Total: 4–6 irrigations for best yield. Add your Gemini API key for AI answers!";
  }
  if (q.includes("soil") || q.includes("paddy")) {
    return "🌱 <strong>Paddy Soil Preparation:</strong><br>• Plow 2–3 times to puddled condition<br>• Apply 5 tons FYM/hectare<br>• Maintain 5 cm standing water at transplanting<br>• Soil pH should be 5.5–6.5 for best paddy growth<br><br>Add your Gemini API key in <code>js/config.js</code> for full AI-powered answers!";
  }
  return "🌾 <strong>Demo Mode Active!</strong><br>To get real AI-powered farming advice, add your free Gemini API key in <code>js/config.js</code>.<br><br>Get your free key at: <em>aistudio.google.com/app/apikey</em>";
}

// Allow Enter key
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("userQuery");
  if (input) {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") askAI();
    });
  }
});
