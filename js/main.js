document.addEventListener("DOMContentLoaded", () => {
  console.log("SkillNest site loaded");
});

document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll("[data-aos]");

  if (animatedElements.length > 0 && window.AOS) {
    window.AOS.init({ once: true, duration: 800 });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const typewriter = document.querySelector("[data-typewriter]");

  if (!typewriter) {
    return;
  }

  const words = ["Python", "Web Design", "AI Tools", "Tally", "Digital Marketing"];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion) {
    typewriter.textContent = words[0];
    return;
  }

  let wordIndex = 0;
  let characterIndex = words[0].length;
  let deleting = true;

  function typeNextCharacter() {
    const word = words[wordIndex];

    if (deleting) {
      characterIndex -= 1;
      typewriter.textContent = word.slice(0, characterIndex);

      if (characterIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        window.setTimeout(typeNextCharacter, 350);
        return;
      }

      window.setTimeout(typeNextCharacter, 55);
      return;
    }

    const nextWord = words[wordIndex];
    characterIndex += 1;
    typewriter.textContent = nextWord.slice(0, characterIndex);

    if (characterIndex === nextWord.length) {
      deleting = true;
      window.setTimeout(typeNextCharacter, 1500);
      return;
    }

    window.setTimeout(typeNextCharacter, 95);
  }

  window.setTimeout(typeNextCharacter, 1500);
});

document.addEventListener("DOMContentLoaded", () => {
  const heroVisual = document.querySelector("[data-hero-parallax]");

  if (!heroVisual || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const desktop = window.matchMedia("(min-width: 992px)");

  if (!desktop.matches) {
    return;
  }

  const image = heroVisual.querySelector('[data-parallax-layer="image"]');
  const classesCard = heroVisual.querySelector('[data-parallax-layer="classes"]');
  const certificateCard = heroVisual.querySelector('[data-parallax-layer="certificate"]');

  if (!image || !classesCard || !certificateCard) {
    return;
  }

  heroVisual.addEventListener("mousemove", (event) => {
    const bounds = heroVisual.getBoundingClientRect();
    const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;

    image.style.transform =
      `translate3d(${offsetX * 10}px, ${offsetY * 10}px, 0) rotateY(${-5 + offsetX * 2}deg) rotateX(${2 - offsetY * 2}deg)`;
    classesCard.style.transform = `translate3d(${offsetX * -12}px, ${offsetY * -10}px, 0)`;
    certificateCard.style.transform = `translate3d(${offsetX * 14}px, ${offsetY * 12}px, 0)`;
  });

  heroVisual.addEventListener("mouseleave", () => {
    image.style.transform = "";
    classesCard.style.transform = "";
    certificateCard.style.transform = "";
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const tiltElements = document.querySelectorAll(".tilt");

  if (
    tiltElements.length === 0 ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !window.matchMedia("(hover: hover) and (pointer: fine)").matches
  ) {
    return;
  }

  tiltElements.forEach((element) => {
    element.addEventListener("mousemove", (event) => {
      const bounds = element.getBoundingClientRect();
      const horizontalPosition = (event.clientX - bounds.left) / bounds.width;
      const verticalPosition = (event.clientY - bounds.top) / bounds.height;
      const rotateY = (horizontalPosition - 0.5) * 10;
      const rotateX = (0.5 - verticalPosition) * 10;

      element.style.setProperty("--tilt-x", `${rotateX}deg`);
      element.style.setProperty("--tilt-y", `${rotateY}deg`);
    });

    element.addEventListener("mouseleave", () => {
      element.style.removeProperty("--tilt-x");
      element.style.removeProperty("--tilt-y");
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const statsSection = document.querySelector("#skillnest-stats");
  const counters = statsSection
    ? statsSection.querySelectorAll("[data-counter-target]")
    : [];

  if (counters.length === 0) {
    return;
  }

  let hasCounted = false;

  function countUp() {
    if (hasCounted) {
      return;
    }

    hasCounted = true;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = 1800;

    counters.forEach((counter) => {
      const target = Number(counter.dataset.counterTarget);
      const suffix = counter.dataset.counterSuffix || "";

      if (!Number.isFinite(target)) {
        return;
      }

      if (reducedMotion) {
        counter.textContent = `${target}${suffix}`;
        return;
      }

      const startTime = performance.now();

      function updateCounter(currentTime) {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 4);
        counter.textContent = `${Math.round(target * easedProgress)}${suffix}`;

        if (progress < 1) {
          window.requestAnimationFrame(updateCounter);
        }
      }

      window.requestAnimationFrame(updateCounter);
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        countUp();
        observer.disconnect();
      }
    }, { threshold: 0.3 });

    observer.observe(statsSection);
    return;
  }

  countUp();
});
