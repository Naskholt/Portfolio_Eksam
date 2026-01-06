document.addEventListener("DOMContentLoaded", () => {
  console.log("Step 1: DOM loaded, initializing lightbox");

  const processSteps = document.querySelector(".process-steps");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const closeBtn = document.querySelector(".lightbox-close");

  console.log("Step 2: Elements selected");

  if (!processSteps) {
    console.log("Step 3: No .process-steps found, exiting");
    return;
  }

  console.log("Step 3: .process-steps found, setting up event listeners");

  processSteps.addEventListener("click", (e) => {
    console.log("Step 4: Click detected on", e.target);

    if (e.target.tagName !== "IMG") {
      console.log("Step 4: Not an image, ignoring");
      return;
    }

    console.log("Step 4: Image clicked, opening lightbox");
    lightboxImg.src = e.target.src;
    lightboxImg.alt = e.target.alt || "";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    console.log("Step 4: Lightbox opened with image", e.target.src);
  });

  function closeLightbox() {
    console.log("Step 5: Closing lightbox");
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
    document.body.style.overflow = "";
    console.log("Step 5: Lightbox closed");
  }

  closeBtn.addEventListener("click", () => {
    console.log("Step 6: Close button clicked");
    closeLightbox();
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      console.log("Step 7: Background clicked, closing");
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
      console.log("Step 8: Escape pressed, closing");
      closeLightbox();
    }
  });
});
