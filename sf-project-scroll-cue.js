(() => {
  const project = document.querySelector("main.sf-project-detail");
  if (!project) return;

  const cue = document.createElement("div");
  cue.className = "sf-scroll-cue";
  cue.setAttribute("aria-hidden", "true");
  cue.textContent = "↓";
  project.append(cue);

  const updateCue = () => {
    const nearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40;
    const pageHasMore = document.documentElement.scrollHeight > window.innerHeight + 1;
    cue.classList.toggle("is-hidden", !pageHasMore || nearBottom);
  };

  window.addEventListener("scroll", updateCue, { passive: true });
  window.addEventListener("resize", updateCue);
  updateCue();
})();
