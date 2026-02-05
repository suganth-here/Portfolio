'use strict';

/* ================= UTILITY ================= */
const toggleActive = (el) => el && el.classList.toggle("active");

/* ================= SIDEBAR ================= */
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener("click", () => toggleActive(sidebar));
}

/* ================= CONTACT FORM ================= */
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

if (form && formBtn) {
  formInputs.forEach(input => {
    input.addEventListener("input", () => {
      form.checkValidity()
        ? formBtn.removeAttribute("disabled")
        : formBtn.setAttribute("disabled", "");
    });
  });
}

/* ================= PAGE NAVIGATION ================= */
const navLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    const target = link.innerText.trim().toLowerCase();

    pages.forEach(page => {
      page.classList.toggle("active", page.dataset.page === target);
    });

    navLinks.forEach(btn => btn.classList.remove("active"));
    link.classList.add("active");

    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
