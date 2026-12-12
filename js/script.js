const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");
const currentYear = document.querySelector("[data-current-year]");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (menuToggle && primaryNavigation) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    primaryNavigation.classList.toggle("is-open", !isExpanded);
  });
}

const interestDialog = document.querySelector("#interest-dialog");
const interestDialogTitle = document.querySelector("#interest-dialog-title");
const interestDialogArt = document.querySelector(".interest-dialog-art");

if (interestDialog && interestDialogTitle && interestDialogArt) {
  document.querySelectorAll(".interest-card").forEach((card) => {
    card.addEventListener("click", () => {
      const title = card.getAttribute("data-interest-title");
      const illustration = card.querySelector("svg");

      if (!title || !illustration) {
        return;
      }

      interestDialogTitle.textContent = title;
      interestDialogArt.replaceChildren(illustration.cloneNode(true));
      interestDialog.showModal();
    });
  });

  interestDialog.addEventListener("click", (event) => {
    if (event.target === interestDialog) {
      interestDialog.close();
    }
  });

  interestDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      interestDialog.close();
    }
  });
}
