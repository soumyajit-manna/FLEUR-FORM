const introLoader = document.querySelector("#intro-loader");
if (introLoader) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    introLoader.remove();
  } else {
    const petalLayer = introLoader.querySelector(".intro-petals");
    const petalColors = ["#d9b6a2", "#b7aa8a", "#d7c6a9", "#e6c6ba", "#9b9d82"];
    for (let index = 0; index < 24; index += 1) {
      const petal = document.createElement("span");
      petal.className = "intro-petal";
      petal.style.setProperty("--petal-left", `${(index * 47) % 97}%`);
      petal.style.setProperty("--petal-delay", `${-((index % 9) * 0.62)}s`);
      petal.style.setProperty("--petal-duration", `${5 + (index % 5) * 0.55}s`);
      petal.style.setProperty("--petal-size", `${9 + (index % 4) * 3}px`);
      petal.style.setProperty("--petal-drift", `${((index * 31) % 111) - 55}px`);
      petal.style.setProperty("--petal-rotation", `${(index * 53) % 360}deg`);
      petal.style.setProperty("--petal-color", petalColors[index % petalColors.length]);
      petalLayer.append(petal);
    }

    const pageSections = [...document.querySelectorAll(".site-header, main, .site-footer")];
    const enterButton = introLoader.querySelector(".intro-enter");
    let isClosing = false;
    let introTimer;
    const closeIntro = () => {
      if (isClosing) return;
      isClosing = true;
      window.clearTimeout(introTimer);
      introLoader.classList.add("is-leaving");
      window.setTimeout(() => {
        introLoader.remove();
        document.body.classList.remove("intro-active");
        pageSections.forEach((section) => {
          section.inert = false;
        });
      }, 550);
    };

    document.body.classList.add("intro-active");
    pageSections.forEach((section) => {
      section.inert = true;
    });
    enterButton.addEventListener("click", closeIntro);
    enterButton.focus();
    introTimer = window.setTimeout(closeIntro, 7200);
  }
}

const videosWithDeferredPosters = document.querySelectorAll("video[data-poster]");
const setVideoPoster = (video) => {
  video.poster = video.dataset.poster;
  delete video.dataset.poster;
};
if ("IntersectionObserver" in window) {
  const posterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setVideoPoster(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "400px 0px" });
  videosWithDeferredPosters.forEach((video) => posterObserver.observe(video));
} else {
  videosWithDeferredPosters.forEach(setVideoPoster);
}

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  mainNav.classList.toggle("is-open", !isOpen);
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    mainNav.classList.remove("is-open");
  }
});

document.querySelector(".inquiry-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const formData = new FormData(form);
  const message = [
    "Hello Fleur & Form, I'd like to make an inquiry.",
    `Name: ${formData.get("name")}`,
    `Email: ${formData.get("email")}`,
    `Event or delivery date: ${formData.get("date") || "Not provided"}`,
    `Occasion: ${formData.get("occasion")}`,
    `Details: ${formData.get("message") || "Not provided"}`,
  ].join("\n");
  const whatsappUrl = `https://wa.me/919382869803?text=${encodeURIComponent(message)}`;
  const whatsappWindow = window.open(whatsappUrl, "_blank");
  const status = form.querySelector(".form-status");

  if (!whatsappWindow) {
    status.textContent = "WhatsApp couldn't open. Please allow pop-ups and try again.";
    return;
  }

  whatsappWindow.opener = null;
  form.reset();
  status.textContent = "WhatsApp opened with your inquiry. Review the message and press Send there.";
});

document.querySelector(".newsletter").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  form.querySelector(".newsletter-status").textContent =
    "This preview signup isn't connected yet.";
});

const testimonial = document.querySelector(".testimonial");
if (testimonial) {
  const reviewCopy = testimonial.querySelector(".testimonial-copy");
  const reviewQuote = reviewCopy.querySelector("blockquote");
  const reviewCredit = reviewCopy.querySelector(".quote-credit");
  const reviewButtons = [...testimonial.querySelectorAll(".quote-controls button")];
  const reviews = [
    {
      quote:
        "Fleur & Form turned our wedding day into a living dream. Every detail was perfect, every bloom breathtaking.",
      credit: "Jessica & Michael",
    },
    {
      quote:
        "The flowers felt personal to us and brought so much warmth to our celebration. Every detail was thoughtfully arranged.",
      credit: "Meera & Arjun",
    },
    {
      quote:
        "My bouquet arrived fresh, full of colour, and lovelier than I imagined. The whole experience felt so special.",
      credit: "Ananya R.",
    },
  ];
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  let activeReview = 0;
  let changeTimeout;
  let autoplayTimer;
  let isHovered = false;
  let isFocused = false;

  const showReview = (index) => {
    activeReview = index;
    reviewCopy.classList.add("is-changing");
    window.clearTimeout(changeTimeout);
    reviewButtons.forEach((button, buttonIndex) => {
      const isActive = buttonIndex === index;
      button.classList.toggle("active-dot", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
    changeTimeout = window.setTimeout(() => {
      reviewQuote.textContent = reviews[index].quote;
      reviewCredit.textContent = reviews[index].credit;
      reviewCopy.classList.remove("is-changing");
    }, 240);
  };

  const stopAutoplay = () => window.clearInterval(autoplayTimer);
  const startAutoplay = () => {
    stopAutoplay();
    if (prefersReducedMotion || isHovered || isFocused) return;
    autoplayTimer = window.setInterval(() => {
      showReview((activeReview + 1) % reviews.length);
    }, 6000);
  };

  reviewButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      showReview(index);
      startAutoplay();
    });
  });
  testimonial.addEventListener("mouseenter", () => {
    isHovered = true;
    stopAutoplay();
  });
  testimonial.addEventListener("mouseleave", () => {
    isHovered = false;
    startAutoplay();
  });
  testimonial.addEventListener("focusin", () => {
    isFocused = true;
    stopAutoplay();
  });
  testimonial.addEventListener("focusout", (event) => {
    if (!testimonial.contains(event.relatedTarget)) {
      isFocused = false;
      startAutoplay();
    }
  });
  startAutoplay();
}

const fullGallery = document.querySelector(".full-gallery-section");
if (fullGallery) {
  const galleryItems = [...fullGallery.querySelectorAll(".gallery-tile")];
  const filterButtons = [...fullGallery.querySelectorAll(".gallery-filter")];
  const galleryCatalog = fullGallery.querySelector(".full-gallery-grid");
  const portfolioBook = fullGallery.querySelector(".portfolio-book");
  const bookStage = fullGallery.querySelector(".book-stage");
  const bookLeftPage = fullGallery.querySelector(".book-page-left");
  const bookRightPage = fullGallery.querySelector(".book-page-right");
  const bookTurnSheet = fullGallery.querySelector(".book-turn-sheet");
  const bookTurnFront = fullGallery.querySelector(".book-turn-front");
  const bookTurnBack = fullGallery.querySelector(".book-turn-back");
  const bookPrevious = fullGallery.querySelector("[data-book-prev]");
  const bookNext = fullGallery.querySelector("[data-book-next]");
  const bookPageCount = fullGallery.querySelector(".book-page-count");
  const galleryCount = fullGallery.querySelector(".gallery-count");
  let visibleItems = galleryItems;
  let currentBookStart = 0;
  let isBookTurning = false;
  let bookTurnTimer;

  const updateGalleryCount = () => {
    const count = visibleItems.length;
    galleryCount.textContent = `${String(count).padStart(2, "0")} ${
      count === 1 ? "piece" : "pieces"
    }`;
  };

  function getBookStep() {
    return window.matchMedia("(max-width: 760px)").matches ? 1 : 2;
  }

  const makeBookPage = (item, pageIndex) => {
    const page = document.createElement("div");
    page.className = "book-page-content";

    if (item) {
      const artwork = item.cloneNode(true);
      artwork.hidden = false;
      artwork.removeAttribute("hidden");
      page.append(artwork);
    } else {
      const endpaper = document.createElement("div");
      endpaper.className = "book-empty-page";
      const message = document.createElement("p");
      message.textContent = "Let the flowers speak softly.";
      endpaper.append(message);
      page.append(endpaper);
    }

    const folio = document.createElement("div");
    folio.className = "book-page-number";
    const imprint = document.createElement("span");
    imprint.textContent = "Fleur & Form · Botanical Studio";
    const number = document.createElement("span");
    number.textContent = item ? String(pageIndex + 1).padStart(2, "0") : "✿";
    folio.append(imprint, number);
    page.append(folio);
    return page;
  };

  const bookMaxStart = (step) => Math.max(0, Math.ceil(visibleItems.length / step) * step - step);

  const renderBook = () => {
    const step = getBookStep();
    bookLeftPage.replaceChildren(makeBookPage(visibleItems[currentBookStart], currentBookStart));
    bookRightPage.replaceChildren(
      makeBookPage(
        step === 1 ? visibleItems[currentBookStart] : visibleItems[currentBookStart + 1],
        step === 1 ? currentBookStart : currentBookStart + 1,
      ),
    );

    if (step === 1) {
      bookPageCount.textContent = `${String(currentBookStart + 1).padStart(2, "0")} / ${String(
        visibleItems.length,
      ).padStart(2, "0")}`;
    } else {
      const lastPage = Math.min(currentBookStart + step, visibleItems.length);
      bookPageCount.textContent = `${String(currentBookStart + 1).padStart(2, "0")}–${String(
        lastPage,
      ).padStart(2, "0")} / ${String(visibleItems.length).padStart(2, "0")}`;
    }

    bookPrevious.disabled = currentBookStart === 0;
    bookNext.disabled = currentBookStart >= bookMaxStart(step);
    bookTurnSheet.hidden = true;
    bookTurnSheet.classList.remove(
      "is-next",
      "is-previous",
      "is-turning-next",
      "is-turning-previous",
    );
    bookTurnFront.replaceChildren();
    bookTurnBack.replaceChildren();
  };

  const turnBook = (direction) => {
    if (isBookTurning) return;

    const step = getBookStep();
    const nextStart = Math.max(
      0,
      Math.min(bookMaxStart(step), currentBookStart + direction * step),
    );
    if (nextStart === currentBookStart) return;

    const isForward = direction > 0;
    const frontIndex = isForward
      ? currentBookStart + (step === 1 ? 0 : 1)
      : currentBookStart;
    const backIndex = isForward
      ? nextStart
      : nextStart + (step === 1 ? 0 : 1);
    bookTurnFront.replaceChildren(makeBookPage(visibleItems[frontIndex], frontIndex));
    bookTurnBack.replaceChildren(makeBookPage(visibleItems[backIndex], backIndex));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      currentBookStart = nextStart;
      renderBook();
      return;
    }

    if (isForward) {
      if (step === 1) {
        bookRightPage.replaceChildren(makeBookPage(visibleItems[nextStart], nextStart));
      } else {
        bookRightPage.replaceChildren(
          makeBookPage(visibleItems[nextStart + 1], nextStart + 1),
        );
      }
    } else if (step === 1) {
      bookRightPage.replaceChildren(makeBookPage(visibleItems[nextStart], nextStart));
    } else {
      bookLeftPage.replaceChildren(makeBookPage(visibleItems[nextStart], nextStart));
    }

    isBookTurning = true;
    bookStage.setAttribute("aria-busy", "true");
    bookPrevious.disabled = true;
    bookNext.disabled = true;
    filterButtons.forEach((button) => {
      button.disabled = true;
    });
    bookTurnSheet.hidden = false;
    bookTurnSheet.classList.add(
      isForward ? "is-next" : "is-previous",
      isForward ? "is-turning-next" : "is-turning-previous",
    );

    const finishTurn = () => {
      if (!isBookTurning) return;
      window.clearTimeout(bookTurnTimer);
      bookTurnSheet.onanimationend = null;
      isBookTurning = false;
      currentBookStart = nextStart;
      bookStage.removeAttribute("aria-busy");
      filterButtons.forEach((button) => {
        button.disabled = false;
      });
      renderBook();
    };

    bookTurnSheet.onanimationend = (event) => {
      if (event.target === bookTurnSheet) finishTurn();
    };
    bookTurnTimer = window.setTimeout(finishTurn, 850);
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (isBookTurning) return;
      const filter = button.dataset.filter;
      filterButtons.forEach((filterButton) => {
        const isActive = filterButton === button;
        filterButton.classList.toggle("is-active", isActive);
        filterButton.setAttribute("aria-pressed", String(isActive));
      });
      galleryItems.forEach((item) => {
        const categories = item.dataset.categories.split(/\s+/);
        item.hidden = filter !== "all" && !categories.includes(filter);
      });
      visibleItems = galleryItems.filter((item) => !item.hidden);
      currentBookStart = 0;
      updateGalleryCount();
      renderBook();
    });
  });

  bookPrevious.addEventListener("click", () => turnBook(-1));
  bookNext.addEventListener("click", () => turnBook(1));
  let previousBookStep = getBookStep();
  window.addEventListener("resize", () => {
    const nextStep = getBookStep();
    if (nextStep === previousBookStep) return;
    previousBookStep = nextStep;
    if (isBookTurning) {
      window.clearTimeout(bookTurnTimer);
      bookTurnSheet.onanimationend = null;
      isBookTurning = false;
      bookStage.removeAttribute("aria-busy");
      filterButtons.forEach((button) => {
        button.disabled = false;
      });
    }
    currentBookStart = Math.floor(currentBookStart / nextStep) * nextStep;
    renderBook();
  });

  updateGalleryCount();
  renderBook();
  galleryCatalog.hidden = true;
  portfolioBook.hidden = false;
}
