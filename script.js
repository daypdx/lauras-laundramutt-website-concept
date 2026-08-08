document.querySelectorAll("[data-visit-chooser]").forEach((chooser) => {
  const tabs = chooser.querySelectorAll('[role="tab"]');
  const panel = chooser.querySelector('[role="tabpanel"]');
  const paths = {
    grooming: {
      kicker: "Path 01 / We handle the bath",
      title: "Full-service grooming",
      summary: "A complete grooming visit handled by the business. Use the current booking profile to describe what your pet needs.",
      ask: ["What services are included in the visit?", "What should I share about my pet before booking?", "What appointment options are currently available?"],
      prep: ["Think through your grooming goal", "Note anything that may affect your pet’s comfort", "Have a clear description ready for the booking request"],
    },
    bath: {
      kicker: "Path 02 / You handle the bath",
      title: "Self-service bath",
      summary: "A do-it-yourself bathing visit. Contact the business or use the current profile to confirm what is available before you go.",
      ask: ["What is provided for a self-service bath?", "What should I bring with me?", "How do I confirm current availability?"],
      prep: ["Plan what you want to bring", "Consider how your pet handles bath time", "Confirm details directly before the visit"],
    },
  };

  const renderList = (items, className = "check-list") =>
    `<ul class="${className}">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;

  function select(tab) {
    const key = tab.dataset.visit;
    const path = paths[key];
    tabs.forEach((item) => item.setAttribute("aria-selected", String(item === tab)));
    panel.setAttribute("aria-labelledby", `${key}-tab`);
    panel.innerHTML = `<p class="eyebrow">${path.kicker}</p><h3>${path.title}</h3><p class="panel-summary">${path.summary}</p><div class="chooser-columns"><div><h4>What to ask</h4>${renderList(path.ask, "check-list ask-list")}</div><div><h4>How to prepare</h4>${renderList(path.prep)}</div></div>`;
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const next = event.key === "ArrowRight" ? (index + 1) % tabs.length : (index - 1 + tabs.length) % tabs.length;
      tabs[next].focus();
      select(tabs[next]);
    });
  });
});
