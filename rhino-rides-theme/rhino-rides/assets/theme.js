(function () {
  var menuButton = document.querySelector("[data-menu-button]");
  var menu = document.querySelector("[data-menu]");
  if (menuButton && menu) {
    menuButton.addEventListener("click", function () {
      var open = menu.hasAttribute("hidden");
      if (open) menu.removeAttribute("hidden");
      else menu.setAttribute("hidden", "");
      menuButton.setAttribute("aria-expanded", open ? "true" : "false");
      menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.setAttribute("hidden", "");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open menu");
      });
    });
  }

  var size = "small";
  var labels = { small: "small", medium: "medium", large: "large", xl: "extra large" };
  var money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

  function paintSize() {
    document.querySelectorAll("[data-size]").forEach(function (button) {
      var on = button.getAttribute("data-size") === size;
      button.setAttribute("aria-checked", on ? "true" : "false");
      button.className = button.getAttribute("data-base") + (on
        ? " border-primary bg-primary text-primary-ink"
        : " border-border bg-surface text-fg hover:border-primary");
    });
    document.querySelectorAll("[data-prices]").forEach(function (node) {
      var prices = JSON.parse(node.getAttribute("data-prices"));
      node.textContent = money.format(prices[size]);
    });
    document.querySelectorAll("[data-size-note]").forEach(function (node) {
      node.textContent = "for a " + labels[size] + " vehicle";
    });
  }

  document.querySelectorAll("[data-size]").forEach(function (button) {
    button.addEventListener("click", function () {
      size = button.getAttribute("data-size");
      paintSize();
    });
  });

  var slides = document.querySelectorAll("[data-slide]");
  var dots = document.querySelectorAll("[data-dot]");
  var caption = document.querySelector("[data-slide-label]");
  var index = 0;
  var paused = false;
  var hovering = false;
  var timer;

  function show(next) {
    if (!slides.length) return;
    index = (next + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.hidden = i !== index;
    });
    dots.forEach(function (dot, i) {
      dot.setAttribute("aria-selected", i === index ? "true" : "false");
      dot.className = "size-2.5 rounded-full " + (i === index ? "bg-primary" : "bg-border");
    });
    if (caption) caption.textContent = slides[index].getAttribute("data-label") || "";
  }

  function queue() {
    clearInterval(timer);
    if (paused || hovering) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(function () { show(index + 1); }, 5000);
  }

  var frame = document.querySelector("[data-gallery]");
  if (frame) {
    frame.addEventListener("mouseenter", function () { hovering = true; queue(); });
    frame.addEventListener("mouseleave", function () { hovering = false; queue(); });
  }
  var prev = document.querySelector("[data-prev]");
  var next = document.querySelector("[data-next]");
  if (prev) prev.addEventListener("click", function () { show(index - 1); queue(); });
  if (next) next.addEventListener("click", function () { show(index + 1); queue(); });
  dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
      show(Number(dot.getAttribute("data-dot")));
      queue();
    });
  });
  var pause = document.querySelector("[data-pause]");
  if (pause) {
    pause.addEventListener("click", function () {
      paused = !paused;
      pause.textContent = paused ? "Play" : "Pause";
      queue();
    });
  }
  show(0);
  queue();
})();
