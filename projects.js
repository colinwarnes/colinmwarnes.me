// Opens project figures full size in a lightbox; without JS the links open the image itself.
(function () {
  const box = document.getElementById("lightbox");
  if (!box || typeof box.showModal !== "function") return;
  const img = box.querySelector("img");

  document.querySelectorAll(".figs a").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const thumb = a.querySelector("img");
      img.src = a.href;
      img.alt = thumb ? thumb.alt : "";
      box.showModal();
    });
  });

  // Close on the button, a click anywhere, or Escape (built into <dialog>).
  box.addEventListener("click", () => box.close());
  box.addEventListener("close", () => { img.removeAttribute("src"); });
})();
