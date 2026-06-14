const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navPanel = document.querySelector(".nav-panel");
const themeToggle = document.querySelector("[data-theme-toggle]");
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const portfolioCards = Array.from(document.querySelectorAll(".portfolio-card"));
const revealElements = Array.from(document.querySelectorAll(".reveal"));
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox__image");
const lightboxTitle = document.querySelector(".lightbox__caption strong");
const lightboxDescription = document.querySelector(".lightbox__caption p");
const form = document.querySelector(".contact-form");
const feedback = document.querySelector(".form-feedback");
const testimonialCards = Array.from(
  document.querySelectorAll("[data-testimonial]"),
);
const prevTestimonial = document.querySelector("[data-testimonial-prev]");
const nextTestimonial = document.querySelector("[data-testimonial-next]");
const year = document.querySelector("#year");
const body = document.body;
const contactEmail = "elizabethboateng4545@gmail.com";

let activeTestimonialIndex = 0;
let testimonialTimer;

const setHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 16);
};

const applyTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("lizzy-theme", theme);
};

const getPreferredTheme = () =>
  localStorage.getItem("lizzy-theme") ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light");

const toggleTheme = () => {
  const currentTheme =
    document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(currentTheme === "light" ? "dark" : "light");
};

const openMenu = () => {
  navPanel.classList.add("is-open");
  navToggle.setAttribute("aria-expanded", "true");
  body.classList.add("menu-open");
};

const closeMenu = () => {
  navPanel.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  body.classList.remove("menu-open");
};

const restartTestimonialTimer = () => {
  clearInterval(testimonialTimer);
  testimonialTimer = setInterval(
    () => setTestimonial(activeTestimonialIndex + 1),
    6500,
  );
};

const setTestimonial = (index) => {
  activeTestimonialIndex =
    (index + testimonialCards.length) % testimonialCards.length;
  testimonialCards.forEach((card, cardIndex) => {
    card.classList.toggle("is-active", cardIndex === activeTestimonialIndex);
  });
  restartTestimonialTimer();
};

const openLightbox = (card) => {
  lightboxImage.src = card.dataset.image;
  lightboxTitle.textContent = card.dataset.title;
  lightboxDescription.textContent = card.dataset.description;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  body.classList.add("menu-open");
};

const closeLightbox = () => {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  body.classList.remove("menu-open");
};

const validateEmail = (value) => /^\S+@\S+\.\S+$/.test(value);

const buildMailtoLink = ({ name, email, message }) => {
  const subject = encodeURIComponent(`Flyer design request from ${name}`);
  const bodyText = [`Name: ${name}`, `Email: ${email}`, "", message].join(
    "\r\n",
  );

  return `mailto:${contactEmail}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
};

const observer = new IntersectionObserver(
  (entries, io) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
);

revealElements.forEach((element) => observer.observe(element));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) =>
      item.classList.toggle("is-active", item === button),
    );

    portfolioCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

portfolioCards.forEach((card) => {
  card.addEventListener("click", () => openLightbox(card));
});

lightbox.addEventListener("click", (event) => {
  if (event.target.matches("[data-lightbox-close]")) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
    closeMenu();
  }
});

navToggle.addEventListener("click", () => {
  if (navPanel.classList.contains("is-open")) {
    closeMenu();
  } else {
    openMenu();
  }
});

navPanel.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => closeMenu());
});

themeToggle.addEventListener("click", toggleTheme);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();

  if (!name || !email || !message) {
    feedback.textContent = "Please fill in all required fields.";
    feedback.className = "form-feedback is-error";
    return;
  }

  if (!validateEmail(email)) {
    feedback.textContent = "Please enter a valid email address.";
    feedback.className = "form-feedback is-error";
    return;
  }

  feedback.textContent = "Opening your email app with the request details.";
  feedback.className = "form-feedback is-success";
  window.location.href = buildMailtoLink({ name, email, message });
});

prevTestimonial.addEventListener("click", () =>
  setTestimonial(activeTestimonialIndex - 1),
);
nextTestimonial.addEventListener("click", () =>
  setTestimonial(activeTestimonialIndex + 1),
);

window.addEventListener("scroll", setHeaderState, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 900) {
    closeMenu();
  }
});

setHeaderState();
applyTheme(getPreferredTheme());
setTestimonial(0);
year.textContent = new Date().getFullYear();
