const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");

if (burger && mobileMenu) {
  burger.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
  });

  mobileMenu.querySelectorAll("a, button").forEach((link) => {
    link.addEventListener("click", () => mobileMenu.classList.remove("open"));
  });
}

const track = document.getElementById("reviewsTrack");
if (track) {
  track.innerHTML += track.innerHTML;
}

/* ---------- Hero card variants ---------- */
const heroVariants = {
  1: {
    tee: true,
    tag: "",
    title: "Пилочный маникюр",
    text: "мягко · деликатно · бережно",
    cta: "Записаться",
    service: "Пилочный маникюр",
    shop: false,
  },
  2: {
    tee: false,
    tag: "Волосы",
    title: "Стрижка + уход Davines",
    text: "Форма и состояние волос в одном визите.",
    cta: "Записаться на сет",
    service: "Стрижка + уход Davines",
    shop: false,
  },
  3: {
    tee: false,
    tag: "Перед вечером",
    title: "Сет: макияж и укладка",
    text: "Собранный выход за один визит.",
    cta: "Забронировать сет",
    service: "Сет: макияж и укладка",
    shop: false,
  },
};

const heroCard = document.getElementById("heroCard");

function applyHeroVariant(id) {
  const data = heroVariants[id];
  if (!data || !heroCard) return;

  const lockup = heroCard.querySelector('[data-field="lockup"]');
  const tag = heroCard.querySelector('[data-field="tag"]');
  const title = heroCard.querySelector('[data-field="title"]');
  const text = heroCard.querySelector('[data-field="text"]');
  const cta = heroCard.querySelector('[data-field="cta"]');

  if (lockup) lockup.hidden = !data.tee;
  if (tag) {
    tag.hidden = !data.tag;
    tag.textContent = data.tag || "";
  }

  title.textContent = data.title;
  text.textContent = data.text;
  cta.textContent = data.cta;
  cta.dataset.service = data.service || "";

  heroCard.classList.toggle("hero-card--tee", Boolean(data.tee));

  if (data.shop) {
    cta.removeAttribute("data-open-booking");
    cta.setAttribute("data-go-shop", "");
  } else {
    cta.removeAttribute("data-go-shop");
    cta.setAttribute("data-open-booking", "");
  }

  document.querySelectorAll("[data-variant]").forEach((chip) => {
    chip.classList.toggle("is-active", chip.dataset.variant === String(id));
  });
}

document.querySelectorAll("[data-variant]").forEach((chip) => {
  chip.addEventListener("click", () => applyHeroVariant(chip.dataset.variant));
});

/* ---------- Services layout A–D ---------- */
function applyServicesLayout(id) {
  const section = document.getElementById("servicesEntry");
  if (!section) return;
  section.dataset.layout = id;

  section.querySelectorAll("[data-layout-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.layoutPanel !== id;
  });

  document.querySelectorAll("[data-services-layout]").forEach((chip) => {
    chip.classList.toggle("is-active", chip.dataset.servicesLayout === id);
  });
}

document.querySelectorAll("[data-services-layout]").forEach((chip) => {
  chip.addEventListener("click", () => applyServicesLayout(chip.dataset.servicesLayout));
});

/* ---------- Booking sheet: услуга → салон ---------- */
const backdrop = document.getElementById("bookingBackdrop");
const sheet = document.getElementById("bookingSheet");
const bookingTitle = document.getElementById("bookingTitle");
const chosenServiceEl = document.getElementById("chosenService");
const bookingSummary = document.getElementById("bookingSummary");

let chosenService = "Пилочный маникюр";

function setStep(step) {
  sheet.querySelectorAll(".booking-panel").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.panel === String(step));
  });
  sheet.querySelectorAll("[data-step-indicator]").forEach((el) => {
    el.classList.toggle("is-active", el.dataset.stepIndicator === String(step));
  });

  if (step === 1) bookingTitle.textContent = "Выберите услугу";
  if (step === 2) bookingTitle.textContent = "Выберите салон";
  if (step === 3) bookingTitle.textContent = "Почти готово";
}

function openBooking(service) {
  if (service) {
    chosenService = service;
    chosenServiceEl.textContent = service;
  }
  backdrop.hidden = false;
  sheet.hidden = false;
  document.body.style.overflow = "hidden";
  setStep(service ? 2 : 1);
  if (service) chosenServiceEl.textContent = service;
}

function closeBooking() {
  backdrop.hidden = true;
  sheet.hidden = true;
  document.body.style.overflow = "";
  setStep(1);
}

document.addEventListener("click", (e) => {
  const bookBtn = e.target.closest("[data-open-booking]");
  if (bookBtn) {
    e.preventDefault();
    openBooking(bookBtn.dataset.service || "");
    return;
  }

  const shopBtn = e.target.closest("[data-go-shop]");
  if (shopBtn) {
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  }
});

document.getElementById("bookingClose")?.addEventListener("click", closeBooking);
backdrop?.addEventListener("click", closeBooking);
document.getElementById("bookingFinish")?.addEventListener("click", closeBooking);

document.querySelectorAll("[data-pick-service]").forEach((btn) => {
  btn.addEventListener("click", () => {
    chosenService = btn.dataset.pickService;
    chosenServiceEl.textContent = chosenService;
    setStep(2);
  });
});

document.querySelectorAll("[data-pick-salon]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const salon = btn.dataset.pickSalon;
    bookingSummary.textContent = `${chosenService} · ${salon}`;
    setStep(3);
  });
});

document.querySelectorAll("[data-booking-back]").forEach((btn) => {
  btn.addEventListener("click", () => setStep(1));
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && sheet && !sheet.hidden) closeBooking();
});
