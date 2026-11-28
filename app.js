
/* =====================================
   HUG LOVE CASAL
   APP ENGINE — VERSÃO 1.0
===================================== */

"use strict";

const HugLove = (() => {

  const STORAGE_KEY = "hug-love-theme";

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

  let currentTheme = 0;

  const getElement = (id) =>
    document.getElementById(id);

  function applyTheme(index) {
    if (!Number.isInteger(index) ||
        index < 0 ||
        index >= themes.length) {
      return;
    }

    const theme = themes[index];
    const root = document.documentElement;

    root.style.setProperty(
      "--primary",
      theme.primary
    );

    root.style.setProperty(
      "--secondary",
      theme.secondary
    );

    root.style.setProperty(
      "--accent",
      theme.accent
    );

    currentTheme = index;

    const button = getElement("themeToggle");

    if (button) {
      button.textContent = "🎨 " + theme.name;
      button.setAttribute("aria-pressed", "true");
    }

    try {
      localStorage.setItem(
        STORAGE_KEY,
        String(index)
      );
    } catch (error) {
      console.warn(
        "Não foi possível salvar o tema.",
        error
      );
    }
  }

  function loadTheme() {
    try {
      const saved = localStorage.getItem(
        STORAGE_KEY
      );

      if (saved !== null) {
        const index = Number(saved);

        if (
          Number.isInteger(index) &&
          index >= 0 &&
          index < themes.length
        ) {
          applyTheme(index);
          return;
        }
      }
    } catch (error) {
      console.warn(
        "Não foi possível carregar o tema.",
        error
      );
    }

    applyTheme(0);
  }

  function changeTheme() {
    const next =
      (currentTheme + 1) % themes.length;

    applyTheme(next);
  }

  function createToast() {
    if (getElement("hugToast")) return;

    const toast = document.createElement("div");

    toast.id = "hugToast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");

    Object.assign(toast.style, {
      position: "fixed",
      bottom: "25px",
      left: "50%",
      transform: "translateX(-50%)",
      padding: "13px 20px",
      borderRadius: "14px",
      background: "#30213b",
      color: "#ffffff",
      border: "1px solid #69416f",
      boxShadow: "0 8px 25px rgba(0,0,0,.3)",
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
    }, 2800);
  }

  function initialize() {
    loadTheme();
    createToast();

    const themeButton = getElement("themeToggle");

    if (themeButton) {
      themeButton.addEventListener(
        "click",
        changeTheme
      );
    }

    console.info(
      "HUG LOVE iniciado com sucesso."
    );

    console.info(
      "Sistema visual pronto para expansão."
    );
  }

  return {
    initialize,
    changeTheme,
    applyTheme,
    showMessage
  };

})();

/* INICIALIZAÇÃO */

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    HugLove.initialize,
    { once: true }
  );
} else {
  HugLove.initialize();
}

/* REGISTRO DO SERVICE WORKER */

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then((registration) => {
        console.info(
          "HUG LOVE: suporte offline registrado.",
          registration.scope
        );
      })
      .catch((error) => {
        console.error(
          "Falha ao registrar suporte offline:",
          error
        );
      });
  });
}
