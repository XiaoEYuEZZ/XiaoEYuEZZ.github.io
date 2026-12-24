(function () {
  function normalize(path) {
    var value = path;
    try {
      value = decodeURIComponent(path);
    } catch (error) {
      value = path;
    }
    value = value.replace(/index\.html$/, "").replace(/\/+$/, "");
    return value || "/";
  }

  function markActiveMenu() {
    var current = normalize(window.location.pathname);
    var links = document.querySelectorAll("#menus .menus_item > a");

    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      var href = link.getAttribute("href") || "";

      if (!href || href.indexOf("http") === 0 || href.indexOf("javascript:") === 0) {
        continue;
      }

      var target = normalize(new URL(href, window.location.href).pathname);
      var active = target === "/" ? current === "/" : current === target || current.indexOf(target + "/") === 0;

      link.classList.toggle("ui-nav-active", active);
      if (active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", markActiveMenu);
  } else {
    markActiveMenu();
  }
})();
