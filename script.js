document.addEventListener("DOMContentLoaded", function () {
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const toggleSchedule = document.getElementById("toggleSchedule");
  const scheduleBox = document.getElementById("scheduleBox");
  const accordionTriggers = document.querySelectorAll(".accordion-trigger");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      navMenu.classList.toggle("show");

      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", !expanded);
    });
  }

  if (toggleSchedule && scheduleBox) {
    toggleSchedule.addEventListener("click", function () {
      if (scheduleBox.style.display === "block") {
        scheduleBox.style.display = "none";
      } else {
        scheduleBox.style.display = "block";
      }
    });
  }

  accordionTriggers.forEach((trigger) => {
    trigger.addEventListener("click", function () {
      const panel = this.parentElement.nextElementSibling;

      document.querySelectorAll(".accordion-panel").forEach((item) => {
        if (item !== panel) {
          item.style.display = "none";
        }
      });

      if (panel.style.display === "block") {
        panel.style.display = "none";
      } else {
        panel.style.display = "block";
      }
    });
  });
});