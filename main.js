/* ==================================
   FIRST SCREEN — LIGHT TRANSITION
================================== */

const roomSection = document.querySelector(".room-scroll");
const lightImage = document.querySelector(".light-image");
const heroContent = document.querySelector(".hero-content");
const scrollHint = document.querySelector(".scroll-hint");

let roomTicking = false;

function updateRoom() {
  const rect = roomSection.getBoundingClientRect();
  const distance = roomSection.offsetHeight - window.innerHeight;
  const progress = Math.max(0, Math.min(1, -rect.top / distance));
  const smooth = progress * progress * (3 - 2 * progress);

  lightImage.style.opacity = smooth;

  // Подсказка плавно исчезает за первые 100 px прокрутки.
  if (scrollHint) {
    const hintProgress = Math.max(0, Math.min(1, -rect.top / 100));
    scrollHint.style.opacity = 0.65 * (1 - hintProgress);
  }

  if (progress >= 0.75) {
    heroContent.classList.add("active");
  } else {
    heroContent.classList.remove("active");
  }

  roomTicking = false;
}

function requestRoomUpdate() {
  if (!roomTicking) {
    requestAnimationFrame(updateRoom);
    roomTicking = true;
  }
}

window.addEventListener("scroll", requestRoomUpdate, {
  passive: true,
});

window.addEventListener("resize", requestRoomUpdate);
updateRoom();

/* ==================================
   BURGER MENU
================================== */

const header = document.querySelector(".header");
const burger = document.querySelector(".burger");
const navLinks = document.querySelectorAll(".header-nav a");

function closeMenu() {
  if (!header || !burger) return;

  header.classList.remove("menu-open");
  burger.setAttribute("aria-expanded", "false");
  burger.setAttribute("aria-label", "Открыть меню");

  document.body.classList.remove("menu-locked");
}

if (header && burger) {
  burger.addEventListener("click", () => {
    const isOpen = header.classList.toggle("menu-open");

    burger.setAttribute("aria-expanded", isOpen);
    burger.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");

    document.body.classList.toggle("menu-locked", isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) closeMenu();
  });
}

/* ==================================
   SECOND SCREEN — TEXT AND GRID
================================== */

const aboutSection = document.querySelector(".about-section");

if (aboutSection) {
  const aboutObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          aboutSection.classList.add("is-visible");
          aboutObserver.unobserve(aboutSection);
        }
      });
    },
    { threshold: 0.15 },
  );

  aboutObserver.observe(aboutSection);
}

/* ==================================
   SECOND SCREEN IMAGE → THIRD SCREEN
================================== */

const aboutImage = document.querySelector(".about-image");

let zoomTicking = false;

function updateAboutZoom() {
  if (!aboutSection || !aboutImage) return;

  const rect = aboutSection.getBoundingClientRect();
  const distance = aboutSection.offsetHeight - window.innerHeight;

  const progress = Math.max(0, Math.min(1, -rect.top / distance));

  const start = 0.05;
  const end = 0.78;

  const value = Math.max(0, Math.min(1, (progress - start) / (end - start)));

  const smooth = value * value * (3 - 2 * value);

  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;
  const mobile = screenWidth <= 768;

  const startWidth = mobile ? 190 : 250;
  const startHeight = mobile ? 145 : 200;

  const startLeft = screenWidth * (mobile ? 0.06 : 0.1);
  const startTop = screenHeight * (mobile ? 0.72 : 0.71);

  const width = startWidth + (screenWidth - startWidth) * smooth;

  const height = startHeight + (screenHeight - startHeight) * smooth;

  const left = startLeft * (1 - smooth);
  const top = startTop * (1 - smooth);

  aboutImage.style.width = `${width}px`;
  aboutImage.style.height = `${height}px`;
  aboutImage.style.left = `${left}px`;
  aboutImage.style.top = `${top}px`;

  aboutImage.style.borderRadius = `${7 * (1 - smooth)}px`;

  aboutSection.style.setProperty("--zoom-darkness", smooth * 0.35);

  if (progress >= 0.78) {
    aboutSection.classList.add("zoom-active");
  } else {
    aboutSection.classList.remove("zoom-active");
  }

  zoomTicking = false;
}

function requestAboutZoom() {
  if (!zoomTicking) {
    requestAnimationFrame(updateAboutZoom);
    zoomTicking = true;
  }
}

window.addEventListener("scroll", requestAboutZoom, {
  passive: true,
});

window.addEventListener("resize", requestAboutZoom);
updateAboutZoom();

/* ==================================
   BENEFITS — FLAT STACK ANIMATION
================================== */

const benefitCards = document.querySelectorAll(".benefit-card");

let benefitsTicking = false;

function updateBenefits() {
  benefitCards.forEach((card, index) => {
    if (index === benefitCards.length - 1) return;

    const nextCard = benefitCards[index + 1];
    const rect = nextCard.getBoundingClientRect();

    const progress = Math.max(
      0,
      Math.min(
        1,
        (window.innerHeight * 0.9 - rect.top) / (window.innerHeight * 0.8),
      ),
    );

    const scale = 1 - progress * 0.045;
    const brightness = 1 - progress * 0.22;

    card.style.transform = `scale(${scale})`;
    card.style.filter = `brightness(${brightness})`;
  });

  benefitsTicking = false;
}

function requestBenefitsUpdate() {
  if (!benefitsTicking) {
    requestAnimationFrame(updateBenefits);
    benefitsTicking = true;
  }
}

window.addEventListener("scroll", requestBenefitsUpdate, {
  passive: true,
});

window.addEventListener("resize", requestBenefitsUpdate);
updateBenefits();

/* ==================================
   GALLERY TITLE REVEAL
================================== */

const gallerySection = document.querySelector(".gallery-section");

if (gallerySection) {
  const galleryObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          gallerySection.classList.add("title-visible");
          galleryObserver.unobserve(gallerySection);
        }
      });
    },
    { threshold: 0.25 },
  );

  galleryObserver.observe(gallerySection);
}

/* ==================================
   HEADER — AUTO COLOR SWITCH
================================== */

const roomElement = document.querySelector(".room-scroll");
const aboutElement = document.querySelector(".about-section");

function updateHeaderColor() {
  if (!roomElement || !aboutElement) return;

  const scrollPosition = window.scrollY;

  const roomBottom = roomElement.offsetTop + roomElement.offsetHeight;

  const aboutTop = aboutElement.offsetTop;

  const aboutDistance = aboutElement.offsetHeight - window.innerHeight;

  const aboutProgress = Math.max(
    0,
    Math.min(1, (scrollPosition - aboutTop) / aboutDistance),
  );

  const onPhoto =
    scrollPosition < roomBottom ||
    (scrollPosition >= aboutTop && aboutProgress >= 0.78 && aboutProgress < 1);

  document.body.classList.toggle("header-dark", !onPhoto);
}

window.addEventListener("scroll", updateHeaderColor, {
  passive: true,
});

window.addEventListener("resize", updateHeaderColor);
updateHeaderColor();

/* ==================================
   OPALIA — PROCESS SCROLL ANIMATION
================================== */

const processSection = document.querySelector(".process-section");
const processRoute = document.querySelector(".process-route");
const processPath = document.querySelector(".route-line");

const processHeading = document.querySelector(".process-heading");
const processDescription = document.querySelector(".process-description");

const processSteps = document.querySelectorAll(".process-step");

const processStages = [
  {
    heading: "Загрузите фото окна",
    description:
      "Сфотографируйте окно при дневном освещении. Так вы сможете увидеть будущую композицию в своём интерьере.",
  },
  {
    heading: "Положите рамку вокруг стекла",
    description:
      "Отметьте границы стекла, чтобы точно определить область для размещения витражной наклейки.",
  },
  {
    heading: "Выберите узор",
    description:
      "Загрузите собственный эскиз или выберите готовый рисунок из коллекции Opalia.",
  },
  {
    heading: "Проверьте результат на своём окне",
    description:
      "Посмотрите, как выбранный узор будет выглядеть на стекле и при необходимости измените его расположение.",
  },
  {
    heading: "Распечатайте файл или закажите доставку",
    description:
      "Получите готовый макет для печати самостоятельно или оформите заказ с доставкой готовой наклейки.",
  },
];

if (processSection && processRoute && processPath) {
  const pathLength = processPath.getTotalLength();

  processPath.style.strokeDasharray = pathLength;
  processPath.style.strokeDashoffset = pathLength;

  let currentStage = -1;
  let processTicking = false;
  let textTimer = null;

  const stepPositions = [0.08, 0.26, 0.45, 0.66, 0.87];

  function updateProcess() {
    const rect = processSection.getBoundingClientRect();

    const distance = processSection.offsetHeight - window.innerHeight;

    const progress = Math.max(0, Math.min(1, -rect.top / distance));

    // MOVE ROUTE

    const routeHeight = processRoute.offsetHeight;

    const routeMove = progress * (routeHeight - window.innerHeight);

    processRoute.style.transform = `translateY(-${routeMove}px)`;

    // DRAW LINE

    const drawProgress = Math.min(1, progress * 1.25);

    processPath.style.strokeDashoffset = pathLength * (1 - drawProgress);

    // SHOW AND PULSE LABELS

    processSteps.forEach((step, index) => {
      const target = stepPositions[index];
      const point = processPath.getPointAtLength(pathLength * target);

      const matrix = processPath.getScreenCTM();

      if (matrix) {
        const screenPoint = new DOMPoint(point.x, point.y).matrixTransform(
          matrix,
        );

        const routeRect = processRoute.getBoundingClientRect();

        step.style.left = `${screenPoint.x - routeRect.left}px`;
        step.style.top = `${screenPoint.y - routeRect.top}px`;
      }

      const visible = drawProgress >= target - 0.035;

      step.classList.toggle("visible", visible);
      step.classList.toggle("reached", drawProgress >= target);

      const distanceToStep = Math.abs(drawProgress - target);

      const pulse = Math.max(0, 1 - distanceToStep / 0.045);

      const scale = 1 + pulse * 0.09;

      step.style.transform = `translate(-50%, -50%) scale(${scale})`;
    });

    // CHANGE LEFT TEXT

    const stageIndex = Math.min(4, Math.floor(progress * 5));

    if (stageIndex !== currentStage) {
      currentStage = stageIndex;

      clearTimeout(textTimer);

      if (processHeading) processHeading.style.opacity = "0";
      if (processDescription) processDescription.style.opacity = "0";

      textTimer = setTimeout(() => {
        if (processHeading) {
          processHeading.textContent = processStages[stageIndex].heading;
          processHeading.style.opacity = "1";
        }

        if (processDescription) {
          processDescription.textContent =
            processStages[stageIndex].description;
          processDescription.style.opacity = "1";
        }
      }, 250);
    }

    processTicking = false;
  }

  function requestProcessUpdate() {
    if (!processTicking) {
      requestAnimationFrame(updateProcess);
      processTicking = true;
    }
  }

  window.addEventListener("scroll", requestProcessUpdate, {
    passive: true,
  });

  window.addEventListener("resize", requestProcessUpdate);

  updateProcess();
}

/* ==================================
   REVIEWS — CARD STACK
================================== */

const reviewCards = [...document.querySelectorAll(".review-card")];

const reviewCounter = document.querySelector(".reviews-counter");

const reviewNext = document.querySelector(".review-next");

const reviewPrev = document.querySelector(".review-prev");

let activeReview = 0;

function updateReviews() {
  const total = reviewCards.length;

  if (!total) return;

  reviewCards.forEach((card, index) => {
    const position = (index - activeReview + total) % total;

    card.classList.toggle("active", position === 0);

    if (position === 0) {
      card.style.zIndex = 4;
      card.style.transform = "translate(0, 0) rotate(0deg) scale(1)";
      card.style.opacity = "1";
      card.style.pointerEvents = "auto";
      card.dataset.position = "0";
    }

    if (position === 1) {
      card.style.zIndex = 3;
      card.style.transform = "translate(10px, -10px) rotate(1deg) scale(0.98)";
      card.style.opacity = "1";
      card.style.pointerEvents = "auto";
      card.dataset.position = "1";
    }

    if (position === 2) {
      card.style.zIndex = 2;
      card.style.transform = "translate(20px, -20px) rotate(-1deg) scale(0.96)";
      card.style.opacity = "1";
      card.style.pointerEvents = "auto";
      card.dataset.position = "2";
    }

    if (position === 3) {
      card.style.zIndex = 1;
      card.style.transform =
        "translate(30px, -30px) rotate(1.3deg) scale(0.94)";
      card.style.opacity = "1";
      card.style.pointerEvents = "auto";
      card.dataset.position = "3";
    }
  });

  if (reviewCounter) {
    reviewCounter.textContent = `${String(activeReview + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  }
}

function nextReview() {
  if (!reviewCards.length) return;

  activeReview = (activeReview + 1) % reviewCards.length;
  updateReviews();
}

function previousReview() {
  if (!reviewCards.length) return;

  activeReview = (activeReview - 1 + reviewCards.length) % reviewCards.length;

  updateReviews();
}

// CLICK ON CARDS

reviewCards.forEach((card, index) => {
  card.addEventListener("click", () => {
    if (index === activeReview) {
      nextReview();
    } else {
      activeReview = index;
      updateReviews();
    }
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activeReview = index;
      updateReviews();
    }
  });
});

// ARROWS

if (reviewNext) {
  reviewNext.addEventListener("click", nextReview);
}

if (reviewPrev) {
  reviewPrev.addEventListener("click", previousReview);
}

updateReviews();

/* ==================================
   FAQ — ACCORDION
================================== */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const button = item.querySelector(".faq-question");

  if (!button) return;

  button.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    // CLOSE ALL QUESTIONS

    faqItems.forEach((otherItem) => {
      otherItem.classList.remove("open");

      const otherButton = otherItem.querySelector(".faq-question");

      if (otherButton) {
        otherButton.setAttribute("aria-expanded", "false");
      }
    });

    // OPEN SELECTED QUESTION

    if (!isOpen) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

/* =================================
   RUSSIAN TYPOGRAPHY — NO DANGLING WORDS
================================= */

function fixRussianTypography() {
  const words =
    /(?<![\p{L}\p{N}-])(в|во|к|ко|с|со|у|о|об|обо|от|до|из|за|на|по|под|над|при|без|для|про|через|между|около|после|перед|ради|среди|и|а|но|или|либо|да|не|ни|бы|б|же|ж|ли)[ \t\r\n]+(?=[«„“(\p{L}\p{N}])/giu;

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);

  let node;

  while ((node = walker.nextNode())) {
    if (
      node.parentElement?.closest(
        "script, style, textarea, input, code, pre, noscript, svg, [contenteditable]",
      )
    )
      continue;

    const text = node.nodeValue.replace(words, "$1\u00A0");

    if (text !== node.nodeValue) {
      node.nodeValue = text;
    }
  }
}

function initTypography() {
  fixRussianTypography();

  const observer = new MutationObserver(() => {
    fixRussianTypography();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initTypography);
} else {
  initTypography();
}

/* =================================
   POPUP
================================= */

const opaliaPopup = document.getElementById("opalia-popup");

document
  .querySelectorAll(".cta, .zoom-button, .gallery-button")
  .forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();

      if (!opaliaPopup.open) {
        opaliaPopup.showModal();
        document.body.classList.add("popup-locked");
      }
    });
  });

opaliaPopup.addEventListener("click", (event) => {
  if (event.target !== opaliaPopup) return;

  const rect = opaliaPopup.getBoundingClientRect();

  const outside =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom;

  if (outside) {
    opaliaPopup.close();
  }
});

opaliaPopup.addEventListener("close", () => {
  document.body.classList.remove("popup-locked");
});
