"use strict";

const privacyNotice = document.querySelector("#privacy-notice");
const privacyDismiss = document.querySelector("#privacy-dismiss");
const privacyStorageKey = "joyce-privacy-notice-dismissed";

if (privacyNotice && privacyDismiss) {
  try {
    if (window.localStorage.getItem(privacyStorageKey) === "true") {
      privacyNotice.hidden = true;
    }
  } catch (error) {
    console.warn("Não foi possível ler a preferência de privacidade do armazenamento local.", error);
  }

  privacyDismiss.addEventListener("click", () => {
    privacyNotice.hidden = true;

    try {
      window.localStorage.setItem(privacyStorageKey, "true");
    } catch (error) {
      console.warn("Não foi possível guardar a preferência de privacidade no armazenamento local.", error);
    }
  });
}

function showImageFallback(image, fallbackSelector) {
  const revealFallback = () => {
    const fallback = image.parentElement?.querySelector(fallbackSelector);

    if (fallback) {
      image.hidden = true;
      fallback.hidden = false;
    }
  };

  image.addEventListener("error", revealFallback, { once: true });
  if (image.complete && image.naturalWidth === 0) {
    revealFallback();
  }
}

document.querySelectorAll(".portrait-frame img").forEach((image) => {
  showImageFallback(image, ".portrait-fallback");
});

document.querySelectorAll(".brand-logo").forEach((image) => {
  showImageFallback(image, ".brand-fallback");
});

document.querySelectorAll(".faq-item").forEach((item) => {
  item.querySelector("summary")?.addEventListener("click", () => {
    if (item.open) {
      return;
    }

    document.querySelectorAll(".faq-item").forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.open = false;
      }
    });
  });

  const currentYear = document.querySelector("#current-year");
  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }
});
