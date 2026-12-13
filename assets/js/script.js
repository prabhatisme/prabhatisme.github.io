'use strict';

// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }

// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });

// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {
  const target = selectedValue.trim().toLowerCase();
  for (let i = 0; i < filterItems.length; i++) {
    const cats = (filterItems[i].dataset.category || "")
      .split("|")
      .map(function (c) { return c.trim().toLowerCase(); });
    if (target === "all" || cats.includes(target)) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }
  }
}

const applyFilterSelection = function (labelText) {
  const target = labelText.trim().toLowerCase();
  filterFunc(target);
  selectValue.innerText = labelText;
  for (let i = 0; i < filterBtn.length; i++) {
    if (filterBtn[i].innerText.trim().toLowerCase() === target) {
      filterBtn[i].classList.add("active");
      lastClickedBtn = filterBtn[i];
    } else {
      filterBtn[i].classList.remove("active");
    }
  }
}

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {
    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);
  });
}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {
  filterBtn[i].addEventListener("click", function () {
    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;
  });
}

// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }
  });
}

// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

const activatePage = function (targetPage) {
  navigationLinks.forEach(function (link) {
    if (link.innerHTML.trim().toLowerCase() === targetPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
  pages.forEach(function (page) {
    if (page.dataset.page === targetPage) {
      page.classList.add("active");
    } else {
      page.classList.remove("active");
    }
  });
}

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    const clickedText = this.innerHTML.trim().toLowerCase();
    activatePage(clickedText);
    window.scrollTo(0, 0);
  });
}

// Role-targeted portfolio presets (?role=wp | solutions | ai)
const ROLE_PRESETS = {
  wp: {
    docTitle: "Prabhat Bhagel | Senior WordPress & Headless CMS Engineer",
    badge: "WordPress & CMS Engineer",
    p1: "I'm a Senior WordPress & Headless CMS Engineer based in Gurugram with 5+ years of production experience across vSplash Techlabs, Proffus, and UG Studio.",
    p2: "I have built, scaled, and maintained 200+ responsive WordPress and WooCommerce sites with custom themes, custom plugins, Gutenberg, Elementor, Divi, Bricks, Faust.js, and WPGraphQL.",
    cta: "Email me about WordPress & Headless CMS roles",
    filter: "WordPress & CMS"
  },
  solutions: {
    docTitle: "Prabhat Bhagel | Solutions & Systems Integration Engineer",
    badge: "Solutions & Integration Eng",
    p1: "I'm a Solutions & Systems Integration Engineer based in Gurugram with 5+ years of experience onboarding enterprise web platforms and delivering technical tickets within strict SLAs.",
    p2: "I integrate REST and GraphQL APIs, webhooks, payment gateways, and CMS architectures across 200+ client environments using PHP, Node.js, TypeScript, and SQL.",
    cta: "Email me about Solutions, Implementation, or Integration roles",
    filter: "APIs & Integration"
  },
  ai: {
    docTitle: "Prabhat Bhagel | AI Workflow & Automation Engineer",
    badge: "AI & Automation Engineer",
    p1: "I'm an AI Workflow & Systems Automation Engineer based in Gurugram with 5+ years of production web, REST and GraphQL API, and webhook integration experience.",
    p2: "I build reliable LLM and workflow automation pipelines using Python, n8n, OpenRouter, OpenAI APIs, MCP tooling, Supabase, and automated scraping.",
    cta: "Email me about AI Workflow & Automation roles",
    filter: "AI & Automation"
  }
};

(function initRolePreset() {
  const params = new URLSearchParams(window.location.search);
  const role = (params.get("role") || "").trim().toLowerCase();
  const preset = ROLE_PRESETS[role];
  if (preset) {
    document.title = preset.docTitle;
    const badgeEl = document.querySelector("[data-role-title]");
    const p1El = document.querySelector("[data-about-p1]");
    const p2El = document.querySelector("[data-about-p2]");
    const ctaEl = document.querySelector("[data-about-cta]");
    if (badgeEl) badgeEl.textContent = preset.badge;
    if (p1El) p1El.textContent = preset.p1;
    if (p2El) p2El.textContent = preset.p2;
    if (ctaEl) ctaEl.textContent = preset.cta;
    if (preset.filter) applyFilterSelection(preset.filter);
  }
  const page = (params.get("page") || "").trim().toLowerCase();
  if (page && ["about", "portfolio", "contact"].includes(page)) {
    activatePage(page);
  }
})();
