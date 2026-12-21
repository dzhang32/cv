// Web-only behaviour. Without this script every entry stays open, so nothing is lost.
{
  const entries = [...document.querySelectorAll(".entry.expandable")];

  const setOpen = (entry, open) => {
    const button = entry.querySelector(".disclose");
    const details = entry.querySelector(".details");
    button.setAttribute("aria-expanded", String(open));
    entry.toggleAttribute("data-closed", !open);
    details.inert = !open;
    syncGroups();
  };

  // "+" per entry; the current role starts open, the rest closed.
  entries.forEach((entry) => {
    const button = entry.querySelector(".disclose");
    button.hidden = false;
    setOpen(entry, entry.hasAttribute("data-open"));
    button.addEventListener("click", () => setOpen(entry, entry.hasAttribute("data-closed")));
  });

  // "Expand all" / "Collapse all" per section.
  function syncGroups() {
    document.querySelectorAll(".expand-all").forEach((group) => {
      const inSection = [...group.closest(".sec").querySelectorAll(".entry.expandable")];
      group.textContent = inSection.every((e) => !e.hasAttribute("data-closed")) ? "Collapse all" : "Expand all";
    });
  }
  document.querySelectorAll(".expand-all").forEach((group) => {
    group.hidden = false;
    group.addEventListener("click", () => {
      const inSection = [...group.closest(".sec").querySelectorAll(".entry.expandable")];
      const open = inSection.some((e) => e.hasAttribute("data-closed"));
      inSection.forEach((e) => setOpen(e, open));
    });
  });
  syncGroups();

  // A link to an entry (#congenica) opens it.
  const openTarget = (id) => {
    const entry = document.getElementById(id);
    if (entry?.classList.contains("expandable")) setOpen(entry, true);
  };
  if (location.hash) openTarget(location.hash.slice(1));
  addEventListener("hashchange", () => openTarget(location.hash.slice(1)));
}
