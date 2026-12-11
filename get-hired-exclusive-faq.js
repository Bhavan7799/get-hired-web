(() => {
  const list = document.querySelector("#FAQ .faq-list");
  if (!list) return;

  const items = [...list.querySelectorAll(".faq-accordion")];
  let openItem = null;

  const setItemOpen = (item, open) => {
    const answer = item.querySelector(".faq-answer");
    if (answer) answer.style.height = open ? "auto" : "0px";
    item.querySelector(".faq-title")?.setAttribute("aria-expanded", String(open));
    answer?.setAttribute("aria-hidden", String(!open));

    const image = item.querySelector(".faq-image");
    if (image) image.style.opacity = open ? "1" : "0";

    const icon = item.querySelector(".icon-bg");
    const verticalLine = item.querySelector(".vertical-line");
    if (open) {
      icon?.style.setProperty("border-color", "#93d3fa");
      icon?.style.setProperty("background-color", "#fff");
      verticalLine?.style.setProperty("background-color", "#0d062d");
      verticalLine?.style.setProperty("transform", "rotate(180deg)");
    } else {
      icon?.style.removeProperty("border-color");
      icon?.style.removeProperty("background-color");
      verticalLine?.removeAttribute("style");
    }
  };

  const toggleItem = (item, event) => {
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();

    if (openItem === item) {
      setItemOpen(item, false);
      openItem = null;
      return;
    }

    if (openItem) setItemOpen(openItem, false);
    setItemOpen(item, true);
    openItem = item;
  };

  items.forEach((item, index) => {
    item.removeAttribute("data-w-id");

    const title = item.querySelector(".faq-title");
    const answer = item.querySelector(".faq-answer");
    if (!title || !answer) return;

    answer.id ||= `get-hired-faq-answer-${index + 1}`;
    title.setAttribute("role", "button");
    title.setAttribute("tabindex", "0");
    title.setAttribute("aria-expanded", "false");
    title.setAttribute("aria-controls", answer.id);
    answer.setAttribute("aria-hidden", "true");
  });

  const handleTitleEvent = (event) => {
    if (!(event.target instanceof Element)) return;
    const title = event.target.closest(".faq-title");
    const item = title?.closest(".faq-accordion");
    if (!title || !item || !list.contains(item)) return;
    toggleItem(item, event);
  };

  window.addEventListener("click", handleTitleEvent, true);

  window.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      if (!(event.target instanceof Element)) return;
      const title = event.target.closest(".faq-title");
      const item = title?.closest(".faq-accordion");
      if (!title || !item || !list.contains(item)) return;
      toggleItem(item, event);
    },
    true,
  );
})();
