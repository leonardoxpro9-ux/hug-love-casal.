/* =====================================
   HUG LOVE CASAL
   APP ENGINE — VERSÃO 1.1
===================================== */

"use strict";

const HugLove = (() => {

  const THEME_KEY = "hug-love-theme";
  const PROFILE_KEY = "hug-love-profile";
  const HEARTS_KEY = "hug-love-hearts";

  const themes = [
    {
      name: "Roxo romântico",
      primary: "#d77bbd",
      secondary: "#9b75d5",
      accent: "#f3b6dd"
    },
    {
      name: "Rosa elegante",
      primary: "#ec83a9",
      secondary: "#bb648d",
      accent: "#ffc1d8"
    },
    {
      name: "Lavanda",
      primary: "#b69aee",
      secondary: "#866bc8",
      accent: "#d9c8ff"
    },
    {
      name: "Vinho sofisticado",
      primary: "#d17b91",
      secondary: "#914b70",
      accent: "#f0b5c7"
    }
  ];

  const monthsZodiac = [
    { month: "Janeiro", sign: "Capricórnio / Aquário", symbol: "♑", dates: "Jan (22/12–19/01 Cap. · 20/01–18/02 Aqu.)", tip: "Foco, parceria e planos firmes para o ano." },
    { month: "Fevereiro", sign: "Aquário / Peixes", symbol: "♒", dates: "Fev (20/01–18/02 Aqu. · 19/02–20/03 Pei.)", tip: "Criatividade, cumplicidade e leveza." },
    { month: "Março", sign: "Peixes / Áries", symbol: "♓", dates: "Mar (19/02–20/03 Pei. · 21/03–19/04 Ári.)", tip: "Sensibilidade, intuição e novos começos." },
    { month: "Abril", sign: "Áries / Touro", symbol: "♈", dates: "Abr (21/03–19/04 Ári. · 20/04–20/05 Tou.)", tip: "Energia, atitude e carinho no dia a dia." },
    { month: "Maio", sign: "Touro / Gêmeos", symbol: "♉", dates: "Mai (20/04–20/05 Tou. · 21/05–20/06 Gêm.)", tip: "Estabilidade, bons momentos e afeto." },
    { month: "Junho", sign: "Gêmeos / Câncer", symbol: "♊", dates: "Jun (21/05–20/06 Gêm. · 21/06–22/07 Cân.)", tip: "Conversas boas, humor e conexão." },
    { month: "Julho", sign: "Câncer / Leão", symbol: "♋", dates: "Jul (21/06–22/07 Cân. · 23/07–22/08 Leã.)", tip: "Cuidado, presença e brilho compartilhado." },
    { month: "Agosto", sign: "Leão / Virgem", symbol: "♌", dates: "Ago (23/07–22/08 Leã. · 23/08–22/09 Vir.)", tip: "Intensidade, orgulho bom e admiração mútua." },
    { month: "Setembro", sign: "Virgem / Libra", symbol: "♍", dates: "Set (23/08–22/09 Vir. · 23/09–22/10 Lib.)", tip: "Detalhes que fazem diferença e harmonia." },
    { month: "Outubro", sign: "Libra / Escorpião", symbol: "♎", dates: "Out (23/09–22/10 Lib. · 23/10–21/11 Esc.)", tip: "Equilíbrio, romantismo e profundidade." },
    { month: "Novembro", sign: "Escorpião / Sagitário", symbol: "♏", dates: "Nov (23/10–21/11 Esc. · 22/11–21/12 Sag.)", tip: "Entrega, lealdade e vontade de explorar." },
    { month: "Dezembro", sign: "Sagitário / Capricórnio", symbol: "♐", dates: "Dez (22/11–21/12 Sag. · 22/12–19/01 Cap.)", tip: "Aventura, gratidão e metas para o próximo ciclo." }
  ];

  let currentTheme = 0;
  let heartCount = 0;
  let profileState = {
    name: "Nosso Perfil",
    crown: "🎀",
    crownName: "Coroa Rosa / Fofa",
    ring: "ring-glow",
    ringName: "Aro Brilhante"
  };

  const getElement = (id) => document.getElementById(id);

  function applyTheme(index) {
    if (!Number.isInteger(index) || index < 0 || index >= themes.length) {
      return;
    }

    const theme = themes[index];
    const root = document.documentElement;

    root.style.setProperty("--primary", theme.primary);
    root.style.setProperty("--secondary", theme.secondary);
    root.style.setProperty("--accent", theme.accent);

    currentTheme = index;

    const button = getElement("themeToggle");
    if (button) {
      button.textContent = "🎨 " + theme.name;
      button.setAttribute("aria-pressed", "true");
    }

    try {
      localStorage.setItem(THEME_KEY, String(index));
    } catch (error) {
      console.warn("Não foi possível salvar o tema.", error);
    }
  }

  function loadTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved !== null) {
        const index = Number(saved);
        if (Number.isInteger(index) && index >= 0 && index < themes.length) {
          applyTheme(index);
          return;
        }
      }
    } catch (error) {
      console.warn("Não foi possível carregar o tema.", error);
    }
    applyTheme(0);
  }

  function changeTheme() {
    const next = (currentTheme + 1) % themes.length;
    applyTheme(next);
    showMessage("Tema alterado para " + themes[next].name);
  }

  function createToast() {
    if (getElement("hugToast")) return;

    const toast = document.createElement("div");
    toast.id = "hugToast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");

    Object.assign(toast.style, {
      position: "fixed",
      bottom: "82px",
      left: "50%",
      transform: "translateX(-50%)",
      padding: "12px 18px",
      borderRadius: "14px",
      background: "#30213b",
      color: "#ffffff",
      border: "1px solid #69416f",
      boxShadow: "0 8px 25px rgba(0,0,0,.35)",
      fontSize: "13px",
      zIndex: "9999",
      maxWidth: "90%",
      textAlign: "center",
      opacity: "0",
      transition: "opacity .25s ease",
      pointerEvents: "none"
    });

    document.body.appendChild(toast);
  }

  function showMessage(message) {
    createToast();
    const toast = getElement("hugToast");
    toast.textContent = message;
    toast.style.opacity = "1";

    if (showMessage.timeout) {
      clearTimeout(showMessage.timeout);
    }

    showMessage.timeout = setTimeout(() => {
      toast.style.opacity = "0";
    }, 2600);
  }

  /* NAVEGAÇÃO ENTRE ABAS */
  function openTab(tabId) {
    const panels = document.querySelectorAll(".tab-panel");
    const navButtons = document.querySelectorAll(".nav-btn");

    panels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === tabId);
    });

    navButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindNavigation() {
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => openTab(btn.dataset.tab));
    });

    document.querySelectorAll("[data-open-tab]").forEach((el) => {
      el.addEventListener("click", () => openTab(el.dataset.openTab));
    });
  }

  /* CHAT, CORAÇÃO E EMOJIS */
  function appendMessage(author, text) {
    const feed = getElement("chatMessages");
    if (!feed) return;

    const item = document.createElement("div");
    item.className = "msg-item";

    const strong = document.createElement("strong");
    strong.textContent = author;

    const p = document.createElement("p");
    p.textContent = text;

    item.appendChild(strong);
    item.appendChild(p);
    feed.appendChild(item);
    feed.scrollTop = feed.scrollHeight;
  }

  function updateHeartUI() {
    const counter = getElement("heartCounter");
    if (counter) {
      counter.textContent = `${heartCount} ${heartCount === 1 ? "coração enviado" : "corações enviados"}`;
    }
  }

  function bindChatAndHearts() {
    try {
      const savedHearts = Number(localStorage.getItem(HEARTS_KEY) || "0");
      if (Number.isFinite(savedHearts) && savedHearts >= 0) {
        heartCount = savedHearts;
      }
    } catch (_) {}
    updateHeartUI();

    const heartBtn = getElement("sendHeartBtn");
    if (heartBtn) {
      heartBtn.addEventListener("click", () => {
        heartCount += 1;
        updateHeartUI();
        heartBtn.classList.remove("pulse");
        void heartBtn.offsetWidth;
        heartBtn.classList.add("pulse");

        if (navigator.vibrate) {
          navigator.vibrate([45, 30, 60]);
        }

        try {
          localStorage.setItem(HEARTS_KEY, String(heartCount));
        } catch (_) {}

        appendMessage(profileState.name, "❤️ Enviou um coração especial!");
        showMessage("❤️ Coração enviado!");
      });
    }

    const chatInput = getElement("chatInput");
    document.querySelectorAll(".emoji-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const emoji = btn.dataset.emoji || "✨";
        if (chatInput) {
          chatInput.value += emoji;
          chatInput.focus();
        }
      });
    });

    const chatForm = getElement("chatForm");
    if (chatForm && chatInput) {
      chatForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text

