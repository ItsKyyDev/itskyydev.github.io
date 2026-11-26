document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  const filterButtons = [...document.querySelectorAll(".filter-btn")];
  const cards = [...document.querySelectorAll(".project-card")];
  const emptyState = document.querySelector(".empty-state");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => item.classList.toggle("active", item === button));
      let visible = 0;
      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (emptyState) emptyState.hidden = visible !== 0;
    });
  });

  const dialog = document.getElementById("projectDialog");
  const closeButton = dialog?.querySelector(".dialog-close");
  const dialogImage = document.getElementById("dialogImage");
  const dialogCategory = document.getElementById("dialogCategory");
  const dialogTitle = document.getElementById("dialogTitle");
  const dialogDescription = document.getElementById("dialogDescription");
  const dialogStack = document.getElementById("dialogStack");
  const dialogStatus = document.getElementById("dialogStatus");
  const dialogLink = document.getElementById("dialogLink");

  document.querySelectorAll(".details-button").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".project-card");
      if (!card || !dialog) return;
      dialogCategory.textContent = card.dataset.categoryLabel || "PROJECT";
      dialogTitle.textContent = card.dataset.title || "Project";
      dialogDescription.textContent = card.dataset.description || "";
      dialogStack.textContent = card.dataset.stack || "Not specified";
      dialogStatus.textContent = card.dataset.status || "Project";
      dialogImage.src = card.dataset.image || "";
      dialogImage.alt = card.dataset.title || "Project preview";

      if (card.dataset.link) {
        dialogLink.href = card.dataset.link;
        dialogLink.textContent = `${card.dataset.linkLabel || "OPEN PROJECT"} ↗`;
        dialogLink.hidden = false;
      } else {
        dialogLink.hidden = true;
        dialogLink.removeAttribute("href");
      }
      dialog.showModal();
    });
  });

  closeButton?.addEventListener("click", () => dialog.close());
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  menuToggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });
});
