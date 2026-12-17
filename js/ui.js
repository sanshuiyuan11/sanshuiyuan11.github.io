(function () {
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var themeColor = document.getElementById("theme-color");

  function preferred() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function effective() {
    var set = root.getAttribute("data-theme");
    if (set === "dark" || set === "light") return set;
    return preferred();
  }

  function sync() {
    var dark = effective() === "dark";
    if (toggle) {
      toggle.setAttribute("aria-pressed", dark ? "true" : "false");
      var toDark = toggle.getAttribute("data-label-dark");
      var toLight = toggle.getAttribute("data-label-light");
      toggle.setAttribute("aria-label", dark ? toLight : toDark);
    }
    if (themeColor) themeColor.setAttribute("content", dark ? "#101614" : "#f3f5f4");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = effective() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (err) {
        /* private mode */
      }
      sync();
    });
  }

  var media = window.matchMedia("(prefers-color-scheme: dark)");
  if (media.addEventListener) {
    media.addEventListener("change", function () {
      if (!root.getAttribute("data-theme")) sync();
    });
  }

  sync();

  var links = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  var sections = links
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = "#" + entry.target.id;
          links.forEach(function (link) {
            if (link.getAttribute("href") === id) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (section) {
      observer.observe(section);
    });
  }
})();
