document.querySelectorAll(".slider").forEach((slider) => {
  const track = slider.querySelector(".slider__track");
  const slides = Array.from(slider.querySelectorAll(".slide"));
  const tabs = Array.from(slider.querySelectorAll("[data-slide-to]"));

  if (!track || slides.length === 0 || tabs.length !== slides.length) {
    return;
  }

  let activeIndex = 0;

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${activeIndex * 100}%)`;

    slides.forEach((slide, slideIndex) => {
      const isActive = slideIndex === activeIndex;
      const heading = slide.querySelector("h3");

      slide.setAttribute("aria-hidden", String(!isActive));
      slide.inert = !isActive;
      slide.setAttribute(
        "aria-label",
        `${slideIndex + 1} nga ${slides.length}: ${heading.textContent.trim()}`,
      );
      slide.querySelector("[data-slide-count]").textContent =
        `${slideIndex + 1} / ${slides.length}`;
    });

    tabs.forEach((tab, tabIndex) => {
      const isActive = tabIndex === activeIndex;

      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-pressed", String(isActive));
    });
  };

  slider.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-slide-to]");
    if (tab && slider.contains(tab)) {
      showSlide(Number(tab.dataset.slideTo));
      return;
    }

    const arrow = event.target.closest("[data-slide-step]");
    if (arrow && slider.contains(arrow)) {
      showSlide(activeIndex + Number(arrow.dataset.slideStep));
    }
  });

  slider.querySelector(".slider__tabs").addEventListener("keydown", (event) => {
    let nextIndex = activeIndex;

    if (event.key === "ArrowRight") {
      nextIndex += 1;
    } else if (event.key === "ArrowLeft") {
      nextIndex -= 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = slides.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    showSlide(nextIndex);
    tabs[activeIndex].focus();
  });

  showSlide(activeIndex);
});
