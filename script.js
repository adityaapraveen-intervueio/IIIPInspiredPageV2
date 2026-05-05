(() => {
  const header = document.querySelector("[data-header]");
  const menuButton = document.querySelector("[data-menu-button]");
  const menu = document.querySelector("[data-menu]");
  const formCard = document.querySelector("#lead-form");
  const form = document.querySelector("[data-lead-form]");
  const formNote = document.querySelector("[data-form-note]");
  const lightSections = [...document.querySelectorAll(".section-light")];

  const sendHeight = () => {
    window.parent.postMessage({ type: "resize", height: document.documentElement.scrollHeight }, "*");
  };

  const scrollToForm = () => {
    formCard?.scrollIntoView({ behavior: "smooth", block: "center" });
    formCard?.classList.add("is-highlighted");
    window.setTimeout(() => formCard?.classList.remove("is-highlighted"), 2000);
  };

  document.querySelectorAll("[data-scroll-form]").forEach((button) => {
    button.addEventListener("click", scrollToForm);
  });

  menuButton?.addEventListener("click", () => {
    const isOpen = menu?.classList.toggle("is-open") ?? false;
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  menu?.querySelectorAll("a, button").forEach((item) => {
    item.addEventListener("click", () => {
      menu.classList.remove("is-open");
      menuButton?.setAttribute("aria-expanded", "false");
    });
  });

  const updateHeaderTheme = () => {
    const checkpoint = window.scrollY + 120;
    const isLight = lightSections.some((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      return checkpoint >= top && checkpoint < bottom;
    });
    header?.classList.toggle("is-light", isLight);
  };

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

  document.querySelectorAll("[data-tabs]").forEach((tabs) => {
    const buttons = [...tabs.querySelectorAll("[data-tab]")];
    const panels = [...tabs.querySelectorAll("[data-panel]")];

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const target = button.getAttribute("data-tab");

        buttons.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-selected", String(active));
        });

        panels.forEach((panel) => {
          panel.classList.toggle("is-active", panel.getAttribute("data-panel") === target);
        });

        sendHeight();
      });
    });
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    formNote.textContent = "Thanks. Your details are ready to connect to your form handler.";
    form.reset();
    sendHeight();
  });

  window.addEventListener("scroll", updateHeaderTheme, { passive: true });
  window.addEventListener("resize", () => {
    updateHeaderTheme();
    sendHeight();
  });
  window.addEventListener("load", sendHeight);

  updateHeaderTheme();
  sendHeight();
})();
