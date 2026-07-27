const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

const menu = document.querySelector("#mainMenu");

if (menu) {
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      const collapse = bootstrap.Collapse.getInstance(menu);

      if (collapse) {
        collapse.hide();
      }
    });
  });
}

window.addEventListener("load", () => {
  const loader = document.querySelector(".page-loader");

  if (!loader) {
    return;
  }

  if (reduceMotion || typeof gsap === "undefined") {
    loader.remove();
    return;
  }

  gsap.to(loader, {
    opacity: 0,
    duration: 0.45,
    delay: 0.25,
    onComplete: () => loader.remove()
  });
});

if (!reduceMotion && typeof gsap !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);

  const heroTimeline = gsap.timeline({
    defaults: {
      ease: "power3.out"
    }
  });

  heroTimeline
    .from(".navbar", {
      y: -50,
      opacity: 0,
      duration: 0.7
    })
    .from(".hero-copy .section-label", {
      x: -35,
      opacity: 0,
      duration: 0.5
    }, "-=0.25")
    .from(".hero-title", {
      x: -70,
      opacity: 0,
      duration: 0.9
    }, "-=0.2")
    .from(".hero-description", {
      y: 24,
      opacity: 0,
      duration: 0.6
    }, "-=0.4")
    .from(".hero-actions .btn", {
      y: 20,
      opacity: 0,
      stagger: 0.12,
      duration: 0.5
    }, "-=0.3")
    .from(".hero-stats > div", {
      y: 20,
      opacity: 0,
      stagger: 0.12,
      duration: 0.5
    }, "-=0.25")
    .from(".hero-visual", {
      scale: 0.86,
      rotate: 5,
      opacity: 0,
      duration: 1
    }, "-=0.85");

  gsap.to(".hero-photo", {
    y: -42,
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top top",
      end: "bottom top",
      scrub: 1
    }
  });

  gsap.to(".hero-number", {
    y: 65,
    scrollTrigger: {
      trigger: ".hero-section",
      start: "top top",
      end: "bottom top",
      scrub: 1.25
    }
  });

  gsap.utils.toArray(".title-reveal").forEach((container) => {
    const title = container.querySelector(".section-title");
    const bar = container.querySelector(".title-reveal-bar");

    if (!title || !bar) {
      return;
    }

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: "top 84%",
        once: true
      }
    });

    timeline
      .set(title, { opacity: 0 })
      .to(bar, {
        x: "0%",
        duration: 0.42,
        ease: "power2.inOut"
      })
      .set(title, { opacity: 1 })
      .to(bar, {
        x: "101%",
        duration: 0.42,
        ease: "power2.inOut"
      });
  });

  gsap.utils.toArray(".feature-card").forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 88%",
        once: true
      },
      x: index % 2 === 0 ? -40 : 40,
      y: 25,
      opacity: 0,
      duration: 0.75,
      ease: "power3.out"
    });
  });

  gsap.from(".authority-photo", {
    scrollTrigger: {
      trigger: "#autoridade",
      start: "top 72%",
      once: true
    },
    x: -70,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out"
  });

  gsap.from(".authority-copy", {
    scrollTrigger: {
      trigger: "#autoridade",
      start: "top 72%",
      once: true
    },
    x: 70,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out"
  });

  gsap.from(".authority-item", {
    scrollTrigger: {
      trigger: ".authority-strip",
      start: "top 85%",
      once: true
    },
    y: 30,
    opacity: 0,
    stagger: 0.15,
    duration: 0.65
  });

  gsap.from(".competition-card", {
    scrollTrigger: {
      trigger: ".competition-grid",
      start: "top 80%",
      once: true
    },
    y: 55,
    opacity: 0,
    stagger: 0.14,
    duration: 0.8,
    ease: "power3.out"
  });

  gsap.from(".program-card", {
    scrollTrigger: {
      trigger: "#turmas",
      start: "top 72%",
      once: true
    },
    y: 60,
    opacity: 0,
    stagger: 0.18,
    duration: 0.8,
    ease: "power3.out"
  });

  gsap.from(".team-card", {
    scrollTrigger: {
      trigger: "#equipe",
      start: "top 72%",
      once: true
    },
    y: 60,
    opacity: 0,
    stagger: 0.18,
    duration: 0.85,
    ease: "power3.out"
  });

  gsap.from(".contact-banner", {
    scrollTrigger: {
      trigger: "#contato",
      start: "top 80%",
      once: true
    },
    scale: 0.96,
    opacity: 0,
    duration: 0.85,
    ease: "power3.out"
  });
}

if (!reduceMotion && typeof anime !== "undefined") {
  anime({
    targets: ".achievements-track",
    translateX: ["0%", "-50%"],
    duration: 24000,
    easing: "linear",
    loop: true
  });

  const counter = document.querySelector(".counter");

  if (counter) {
    const counterObject = { value: 0 };
    const finalValue = Number(counter.dataset.value);

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        anime({
          targets: counterObject,
          value: finalValue,
          round: 1,
          duration: 1800,
          easing: "easeOutExpo",
          update: () => {
            counter.textContent = `${counterObject.value}+`;
          }
        });

        currentObserver.disconnect();
      });
    });

    observer.observe(counter);
  }

  anime({
    targets: ".hero-orb-one",
    translateY: [-10, 12],
    translateX: [-6, 8],
    direction: "alternate",
    easing: "easeInOutSine",
    duration: 4200,
    loop: true
  });

  anime({
    targets: ".hero-orb-two",
    translateY: [10, -14],
    scale: [1, 1.08],
    direction: "alternate",
    easing: "easeInOutSine",
    duration: 3600,
    loop: true
  });
}
