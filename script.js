const switcher = document.getElementById("langSwitch");
let language = "en";
function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.body.dir = next === "fa" ? "rtl" : "ltr";
  document.querySelectorAll("[data-en][data-fa]").forEach((el) => {
    el.innerHTML = el.dataset[next];
  });
  switcher.textContent = next === "en" ? "FA" : "EN";
  switcher.setAttribute("aria-label", next === "en" ? "Switch to Persian" : "Switch to English");
}
switcher.addEventListener("click", () => setLanguage(language === "en" ? "fa" : "en"));
