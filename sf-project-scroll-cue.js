(() => {
  const projectPage = document.querySelector("main.sf-project-detail");
  const artOrDesignPage = document.body.classList.contains("art-page");
  if (!projectPage && !artOrDesignPage) return;

  const cue = document.createElement("div");
  cue.className = "sf-scroll-cue";
  cue.setAttribute("aria-hidden", "true");
  cue.textContent = "↓";
  document.body.append(cue);

  const updateCue = () => {
    const pageHeight = document.documentElement.scrollHeight;
    const pageHasMore = pageHeight > window.innerHeight + 1;
    const nearBottom = window.scrollY + window.innerHeight >= pageHeight - 40;
    cue.classList.toggle("is-hidden", !pageHasMore || nearBottom);
  };

  window.addEventListener("scroll", updateCue, { passive: true });
  window.addEventListener("resize", updateCue);
  updateCue();
})();
