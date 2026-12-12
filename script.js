
/* =========================================
   ARTIN MOUSAVI — PORTFOLIO
   Language Controller — Version 3.0
========================================= */

const switcher = document.getElementById("langSwitch");

const translations = {
  en: {
    title: "Artin Mousavi — Civil Engineering Portfolio",
    description:
      "Artin Mousavi — Civil Engineering student portfolio focused on structural engineering, academic research and technical design."
  },

  fa: {
    title: "آرتین موسوی — پرتفولیوی مهندسی عمران",
    description:
      "وب‌سایت شخصی آرتین موسوی، دانشجوی مهندسی عمران؛ معرفی فعالیت‌های دانشگاهی، مهندسی سازه، پژوهش و طراحی فنی."
  }
};

let language = "en";

/* LANGUAGE SETTINGS */

function setLanguage(next) {

  if (!["en", "fa"].includes(next)) {
    return;
  }

  language = next;

  const isPersian = next === "fa";

  /* Document direction */

  document.documentElement.lang = next;
  document.documentElement.dir = isPersian ? "rtl" : "ltr";

  document.body.dir = isPersian ? "rtl" : "ltr";

  /* Translate page content */

  document.querySelectorAll("[data-en][data-fa]").forEach((el) => {

    el.innerHTML = el.dataset[next];

  });

  /* Update page title */

  document.title = translations[next].title;

  /* Update SEO description */

  const description = document.querySelector(
    'meta[name="description"]'
  );

  if (description) {
    description.content = translations[next].description;
  }

  /* Update Open Graph information */

  const ogTitle = document.querySelector(
    'meta[property="og:title"]'
  );

  const ogDescription = document.querySelector(
    'meta[property="og:description"]'
  );

  if (ogTitle) {
    ogTitle.content = translations[next].title;
  }

  if (ogDescription) {
    ogDescription.content = translations[next].description;
  }

  /* Update language button */

  if (switcher) {

    switcher.textContent = isPersian ? "EN" : "FA";

    switcher.setAttribute(
      "aria-label",
      isPersian ? "Switch to English" : "Switch to Persian"
    );

    switcher.setAttribute(
      "aria-pressed",
      String(isPersian)
    );

  }

  /* Save language preference */

  try {

    localStorage.setItem(
      "artin-portfolio-language",
      next
    );

  } catch (error) {

    // Language switching remains available
    // even if local storage is unavailable.

  }

}

/* LANGUAGE SWITCH BUTTON */

if (switcher) {

  switcher.addEventListener("click", () => {

    const nextLanguage = language === "en" ? "fa" : "en";

    setLanguage(nextLanguage);

  });

}

/* RESTORE SAVED LANGUAGE */

let savedLanguage = "en";

try {

  const storedLanguage = localStorage.getItem(
    "artin-portfolio-language"
  );

  if (storedLanguage === "fa" || storedLanguage === "en") {
    savedLanguage = storedLanguage;
  }

} catch (error) {

  savedLanguage = "en";

}

/* INITIALIZE WEBSITE */

setLanguage(savedLanguage);
