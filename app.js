
const aiTools = [
  {
    name: "ChatGPT", icon: "GPT", category: "chat",
    company: "OpenAI", year: "2022",
    type: "CHAT AI", price: "Free + Paid",
    description: "Savollarga javob berish, matn yozish, tahlil va dasturlashda yordam beruvchi AI.",
    features: ["Matn yaratish va tahrirlash", "Savol-javob va tushuntirish", "Dasturlashga yordam", "Rasm va fayllarni tahlil qilish"],
    strengths: "Ko‘p vazifali yordamchi",
    limitation: "Ba’zan noto‘g‘ri javob berishi mumkin",
    website: "https://chatgpt.com",
    tags: ["Chat", "Writing", "Coding"]
  },
  {
    name: "Google Gemini", icon: "G", category: "chat",
    company: "Google", year: "2023",
    type: "MULTIMODAL AI", price: "Free + Paid",
    description: "Matn, tasvir va boshqa turdagi ma’lumotlar bilan ishlashga mo‘ljallangan AI.",
    features: ["Matnni tushunish", "Rasmni tahlil qilish", "G‘oyalar yaratish", "Google xizmatlari bilan integratsiya"],
    strengths: "Multimodal imkoniyatlar",
    limitation: "Imkoniyatlar tarif va hududga bog‘liq",
    website: "https://gemini.google.com",
    tags: ["Chat", "Research", "Multimodal"]
  },
  {
    name: "Claude", icon: "C", category: "chat",
    company: "Anthropic", year: "2023",
    type: "CHAT AI", price: "Free + Paid",
    description: "Matn tahlili, murakkab savollar va katta hajmdagi hujjatlar bilan ishlashga mo‘ljallangan yordamchi.",
    features: ["Katta matnlarni tahlil qilish", "Matn yozish", "Kod bilan ishlash", "Mantiqiy masalalar"],
    strengths: "Matn va hujjat tahlili",
    limitation: "Foydalanish limitlari mavjud",
    website: "https://claude.ai",
    tags: ["Writing", "Analysis", "Coding"]
  },
  {
    name: "Microsoft Copilot", icon: "M", category: "chat",
    company: "Microsoft", year: "2023",
    type: "AI ASSISTANT", price: "Free + Paid",
    description: "Microsoft ekotizimi bilan bog‘langan sun’iy intellekt yordamchisi.",
    features: ["Savollarga javob", "Matn yaratish", "Microsoft vositalari bilan ishlash", "Rasm yaratish imkoniyatlari"],
    strengths: "Microsoft xizmatlari bilan integratsiya",
    limitation: "Ayrim funksiyalar obuna talab qiladi",
    website: "https://copilot.microsoft.com",
    tags: ["Assistant", "Productivity", "Chat"]
  },
  {
    name: "Perplexity", icon: "P", category: "chat",
    company: "Perplexity AI", year: "2022",
    type: "RESEARCH AI", price: "Free + Paid",
    description: "Internetdagi manbalarni izlash va manbalar asosida javob berishga yo‘naltirilgan AI.",
    features: ["Internetdan qidirish", "Manbali javoblar", "Mavzu tadqiqoti", "Savollarni tahlil qilish"],
    strengths: "Manbalar bilan izlash",
    limitation: "Manbalarni mustaqil tekshirish kerak",
    website: "https://www.perplexity.ai",
    tags: ["Research", "Search", "Study"]
  },
  {
    name: "Midjourney", icon: "MJ", category: "image",
    company: "Midjourney", year: "2022",
    type: "IMAGE AI", price: "Paid",
    description: "Matnli tavsiflar asosida badiiy va kreativ tasvirlar yaratish vositasi.",
    features: ["Matndan rasm yaratish", "Badiiy uslublar", "Tasvir variantlari", "Vizual g‘oyalar"],
    strengths: "Badiiy tasvir yaratish",
    limitation: "Pullik rejalar mavjud",
    website: "https://www.midjourney.com",
    tags: ["Art", "Design", "Images"]
  },
  {
    name: "DALL·E", icon: "D", category: "image",
    company: "OpenAI", year: "2021",
    type: "IMAGE AI", price: "Access varies",
    description: "Matnli tavsifdan yangi tasvirlar yaratishga mo‘ljallangan AI modeli.",
    features: ["Matndan rasm yaratish", "Tasvirni tahrirlash", "Ijodiy konseptlar", "Vizual g‘oyalar"],
    strengths: "Matn asosida tasvir yaratish",
    limitation: "Foydalanish imkoniyati xizmatga bog‘liq",
    website: "https://openai.com",
    tags: ["Images", "Creative", "Design"]
  },
  {
    name: "Adobe Firefly", icon: "F", category: "image",
    company: "Adobe", year: "2023",
    type: "CREATIVE AI", price: "Free + Paid",
    description: "Dizayn va kreativ loyihalar uchun AI yordamida vizual materiallar yaratish vositasi.",
    features: ["Matndan tasvir yaratish", "Generative Fill", "Matn effektlari", "Dizayn vositalari"],
    strengths: "Adobe dizayn ekotizimi",
    limitation: "Generativ kreditlar cheklangan bo‘lishi mumkin",
    website: "https://firefly.adobe.com",
    tags: ["Design", "Images", "Creative"]
  },
  {
    name: "Leonardo AI", icon: "L", category: "image",
    company: "Leonardo", year: "2022",
    type: "IMAGE AI", price: "Free + Paid",
    description: "Raqamli san’at, konsept-art va kreativ tasvirlar yaratish platformasi.",
    features: ["AI tasvirlar", "Konsept dizayn", "Tasvir variantlari", "Vizual tahrirlash"],
    strengths: "Kreativ vizual vositalar",
    limitation: "Bepul foydalanish limitlari bor",
    website: "https://leonardo.ai",
    tags: ["Art", "Images", "Design"]
  },
  {
    name: "Sora", icon: "S", category: "video",
    company: "OpenAI", year: "2024",
    type: "VIDEO AI", price: "Access varies",
    description: "Matn va tasvir asosida video yaratishga mo‘ljallangan generativ AI.",
    features: ["Matndan video yaratish", "Vizual sahnalar", "Video konseptlari", "Kreativ hikoyalar"],
    strengths: "Generativ video",
    limitation: "Foydalanish imkoniyati va limitlari tarifga bog‘liq",
    website: "https://sora.com",
    tags: ["Video", "Creative", "Generation"]
  },
  {
    name: "Runway", icon: "R", category: "video",
    company: "Runway", year: "2018",
    type: "VIDEO AI", price: "Free + Paid",
    description: "AI yordamida video yaratish va vizual materiallarni tahrirlash platformasi.",
    features: ["Video generatsiyasi", "Video tahrirlash", "Vizual effektlar", "Kreativ vositalar"],
    strengths: "Video ishlab chiqarish vositalari",
    limitation: "Kredit va tarif cheklovlari bor",
    website: "https://runwayml.com",
    tags: ["Video", "Editing", "Effects"]
  },
  {
    name: "Pika", icon: "Pi", category: "video",
    company: "Pika", year: "2023",
    type: "VIDEO AI", price: "Free + Paid",
    description: "Kreativ videolar yaratish va vizual sahnalarni o‘zgartirish uchun AI platformasi.",
    features: ["Matndan video", "Tasvirdan video", "Kreativ effektlar", "Video o‘zgartirish"],
    strengths: "Kreativ video effektlar",
    limitation: "Reja va kredit cheklovlari mavjud",
    website: "https://pika.art",
    tags: ["Video", "Effects", "Creative"]
  },
  {
    name: "GitHub Copilot", icon: "GH", category: "coding",
    company: "GitHub", year: "2021",
    type: "CODING AI", price: "Free + Paid",
    description: "Dasturchilarga kod yozish, tushunish va tahrirlashda yordam beruvchi AI vositasi.",
    features: ["Kod takliflari", "Kod tushuntirish", "Xatolarni tahlil qilish", "Test yozishga yordam"],
    strengths: "Dasturlash muharrirlari bilan integratsiya",
    limitation: "Taklif qilingan kodni tekshirish kerak",
    website: "https://github.com/features/copilot",
    tags: ["Code", "JavaScript", "Development"]
  },
  {
    name: "Cursor", icon: "Cu", category: "coding",
    company: "Anysphere", year: "2023",
    type: "CODING AI", price: "Free + Paid",
    description: "AI imkoniyatlari bilan boyitilgan kod muharriri.",
    features: ["Kod yozish", "Loyiha bo‘ylab tahlil", "Kod o‘zgartirish", "Xatolarni izlash"],
    strengths: "AI bilan kod muharriri",
    limitation: "Foydalanish limitlari mavjud",
    website: "https://cursor.com",
    tags: ["Code", "Editor", "Development"]
  },
  {
    name: "ElevenLabs", icon: "11", category: "audio",
    company: "ElevenLabs", year: "2022",
    type: "VOICE AI", price: "Free + Paid",
    description: "Matnni ovozga aylantirish va sun’iy ovoz yaratish texnologiyalari.",
    features: ["Matndan nutq", "Ovoz sintezi", "Ko‘p tilli ovoz", "Audio vositalari"],
    strengths: "Tabiiy ovoz sintezi",
    limitation: "Bepul foydalanish limiti mavjud",
    website: "https://elevenlabs.io",
    tags: ["Voice", "Audio", "Speech"]
  }
];

const translations = {
  uz: {
    home: "Bosh sahifa", catalog: "AI katalogi", categories: "Kategoriyalar", compare: "Taqqoslash",
    heroText: "Sun’iy intellekt olamiga xush kelibsiz. Eng kuchli AI texnologiyalari, ularning imkoniyatlari va kelajagini bir joyda kashf eting.",
    explore: "AI olamini kashf etish ↗", learn: "Batafsil ma’lumot",
    categoryTitle: "AI kategoriyalari", categoryText: "Har xil vazifalar uchun yaratilgan sun’iy intellekt yo‘nalishlari.",
    all: "Barchasi", catalogTitle: "AI olamini o‘rganing",
    catalogText: "O‘zingizga kerakli sun’iy intellektni toping va uning imkoniyatlarini o‘rganing.",
    compareTitle: "AI'larni taqqoslang",
    compareText: "Ikki sun’iy intellektni tanlang va ularning xususiyatlarini yonma-yon ko‘ring.",
    techTitle: "Kelajak bugundan boshlanadi.",
    techText: "Sun’iy intellekt ta’lim, tibbiyot, muhandislik, ijod va boshqa ko‘plab sohalarda yangi imkoniyatlar yaratmoqda.",
    discover: "AI'larni o‘rganish ↗", footer: "Sun’iy intellekt olamini kashf eting.",
    features: "Asosiy xususiyatlari"
  },
  ru: {
    home: "Главная", catalog: "Каталог ИИ", categories: "Категории", compare: "Сравнение",
    heroText: "Добро пожаловать в мир искусственного интеллекта. Изучайте технологии ИИ, их возможности и будущее в одном месте.",
    explore: "Исследовать мир ИИ ↗", learn: "Подробнее",
    categoryTitle: "Категории ИИ", categoryText: "Направления искусственного интеллекта для разных задач.",
    all: "Все", catalogTitle: "Исследуйте мир ИИ",
    catalogText: "Найдите нужный искусственный интеллект и изучите его возможности.",
    compareTitle: "Сравнение ИИ",
    compareText: "Выберите два инструмента и сравните их характеристики.",
    techTitle: "Будущее начинается сегодня.",
    techText: "ИИ открывает новые возможности в образовании, медицине, инженерии, творчестве и других сферах.",
    discover: "Изучить ИИ ↗", footer: "Откройте мир искусственного интеллекта.",
    features: "Основные возможности"
  },
  en: {
    home: "Home", catalog: "AI Catalog", categories: "Categories", compare: "Compare",
    heroText: "Welcome to the world of artificial intelligence. Explore powerful AI technologies, their capabilities and future in one place.",
    explore: "Explore AI Universe ↗", learn: "Learn more",
    categoryTitle: "AI Categories", categoryText: "Artificial intelligence tools designed for different tasks.",
    all: "All", catalogTitle: "Explore the AI Universe",
    catalogText: "Find the right artificial intelligence tool and explore its capabilities.",
    compareTitle: "Compare AI Tools",
    compareText: "Choose two AI tools and compare their characteristics side by side.",
    techTitle: "The future starts today.",
    techText: "Artificial intelligence is creating new opportunities in education, medicine, engineering, creativity and many other fields.",
    discover: "Explore AI ↗", footer: "Discover the world of artificial intelligence.",
    features: "Main Features"
  }
};

const grid = document.getElementById("aiGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const emptyMessage = document.getElementById("emptyMessage");
const modal = document.getElementById("aiModal");
let activeCategory = "all";
let currentLanguage = "uz";

function renderCards() {
  const term = searchInput.value.toLowerCase().trim();

  let filtered = aiTools.filter(ai => {
    const matchesCategory = activeCategory === "all" || ai.category === activeCategory;
    const searchable = [ai.name, ai.company, ai.type, ai.description, ...ai.tags].join(" ").toLowerCase();
    return matchesCategory && searchable.includes(term);
  });

  if (sortSelect.value === "az") filtered.sort((a, b) => a.name.localeCompare(b.name));
  if (sortSelect.value === "za") filtered.sort((a, b) => b.name.localeCompare(a.name));

  grid.innerHTML = filtered.map(ai => `
    <article class="ai-card" data-name="${ai.name}">
      <div class="ai-card-top">
        <div class="ai-icon">${ai.icon}</div>
        <span class="ai-type">${ai.type}</span>
      </div>
      <h3>${ai.name}</h3>
      <p>${ai.description}</p>
      <div class="ai-tags">${ai.tags.slice(0, 3).map(tag => `<span>${tag}</span>`).join("")}</div>
      <div class="ai-card-bottom">
        <span>${ai.company} · ${ai.year}</span>
        <strong>VIEW DETAILS ↗</strong>
      </div>
    </article>
  `).join("");

  emptyMessage.hidden = filtered.length > 0;

  grid.querySelectorAll(".ai-card").forEach(card => {
    card.addEventListener("click", () => {
      const ai = aiTools.find(item => item.name === card.dataset.name);
      showDetails(ai);
    });
  });
}

function showDetails(ai) {
  document.getElementById("modalIcon").textContent = ai.icon;
  document.getElementById("modalCategory").textContent = ai.type;
  document.getElementById("modalName").textContent = ai.name;
  document.getElementById("modalDescription").textContent = ai.description;

  document.getElementById("modalStats").innerHTML = `
    <div class="modal-stat"><span>ISHCHIQARUVCHI</span><strong>${ai.company}</strong></div>
    <div class="modal-stat"><span>YARATILGAN YIL</span><strong>${ai.year}</strong></div>
    <div class="modal-stat"><span>FOYDALANISH</span><strong>${ai.price}</strong></div>
    <div class="modal-stat"><span>KUCHLI TOMONI</span><strong>${ai.strengths}</strong></div>
    <div class="modal-stat"><span>CHEKLOVI</span><strong>${ai.limitation}</strong></div>
    <div class="modal-stat"><span>KATEGORIYA</span><strong>${ai.type}</strong></div>
  `;

  document.getElementById("modalFeatures").innerHTML =
    ai.features.map(feature => `<li>${feature}</li>`).join("");

  document.getElementById("modalLink").href = ai.website;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

document.getElementById("closeModal").addEventListener("click", closeModal);
modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

document.querySelectorAll(".category-card").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".category-card.active")?.classList.remove("active");
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderCards();
  });
});

searchInput.addEventListener("input", renderCards);
sortSelect.addEventListener("change", renderCards);

const compareOne = document.getElementById("compareOne");
const compareTwo = document.getElementById("compareTwo");

function fillCompareOptions() {
  const options = aiTools.map(ai => `<option value="${ai.name}">${ai.name}</option>`).join("");
  compareOne.innerHTML = options;
  compareTwo.innerHTML = options;
  compareOne.value = "ChatGPT";
  compareTwo.value = "Google Gemini";
}

document.getElementById("compareBtn").addEventListener("click", () => {
  const first = aiTools.find(ai => ai.name === compareOne.value);
  const second = aiTools.find(ai => ai.name === compareTwo.value);
  const result = document.getElementById("compareResult");

  if (first.name === second.name) {
    result.innerHTML = "<p>Iltimos, ikkita har xil AI tanlang.</p>";
    return;
  }

  const rows = [
    ["Kompaniya", first.company, second.company],
    ["Yaratilgan yili", first.year, second.year],
    ["Kategoriya", first.type, second.type],
    ["Narx turi", first.price, second.price],
    ["Kuchli tomoni", first.strengths, second.strengths],
    ["Cheklovlari", first.limitation, second.limitation]
  ];

  result.innerHTML = `
    <table class="compare-table">
      <thead><tr><th>Xususiyat</th><th>${first.name}</th><th>${second.name}</th></tr></thead>
      <tbody>${rows.map(row => `
        <tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td></tr>
      `).join("")}</tbody>
    </table>
  `;
});

document.getElementById("language").addEventListener("change", event => {
  currentLanguage = event.target.value;
  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    element.textContent = translations[currentLanguage][key] || element.textContent;
  });

  searchInput.placeholder = {
    uz: "Sun’iy intellektni qidirish...",
    ru: "Поиск искусственного интеллекта...",
    en: "Search artificial intelligence..."
  }[currentLanguage];
});

const themeBtn = document.getElementById("themeBtn");

function applyTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
  themeBtn.textContent = theme === "light" ? "☾" : "☀";
  localStorage.setItem("aiWorldTheme", theme);
}

themeBtn.addEventListener("click", () => {
  applyTheme(document.body.classList.contains("light") ? "dark" : "light");
});

applyTheme(localStorage.getItem("aiWorldTheme") || "dark");

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});

document.querySelectorAll("#nav a").forEach(link => {
  link.addEventListener("click", () => document.getElementById("nav").classList.remove("open"));
});

fillCompareOptions();
renderCards();
