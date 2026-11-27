(function () {
  function widgetList(root) {
    if (root.nodeType === 1 && root.classList && root.classList.contains("elementor-widget-thhf-navigation-menu")) {
      return [root];
    }
    return root.querySelectorAll ? root.querySelectorAll(".elementor-widget-thhf-navigation-menu") : [];
  }

  function update(widget) {
    var nav = widget.querySelector("nav");
    if (!nav) {
      return;
    }

    var toggle = widget.querySelector(".hfe-nav-menu__toggle");
    var flyout = widget.querySelector(".hfe-flyout-wrapper");
    var layout = nav.getAttribute("data-layout") || "horizontal";
    var lastItem = nav.getAttribute("data-last-item") || "";
    var lastFlyoutItem = flyout ? flyout.getAttribute("data-last-item") || "" : "";
    var breakpointTablet = widget.classList.contains("hfe-nav-menu__breakpoint-tablet");
    var breakpointMobile = widget.classList.contains("hfe-nav-menu__breakpoint-mobile");
    var small = window.matchMedia("(max-width: 767px)").matches;
    var medium = window.matchMedia("(max-width: 1024px)").matches;
    var dropdown =
      (small && (breakpointMobile || breakpointTablet)) || (medium && breakpointTablet);
    var links = widget.querySelectorAll("li.menu-item:last-child a.hfe-menu-item");
    var hasCtaMarkup = false;
    for (var j = 0; j < links.length; j++) {
      if (
        links[j].classList.contains("elementor-button") ||
        links[j].parentNode.classList.contains("elementor-button-wrapper")
      ) {
        hasCtaMarkup = true;
        break;
      }
    }
    var preserveCta = !lastItem && !lastFlyoutItem && hasCtaMarkup;
    var cta = (lastItem === "cta" || lastFlyoutItem === "cta" || preserveCta) && layout !== "expandible";

    nav.classList.toggle("hfe-dropdown", dropdown);

    for (var i = 0; i < links.length; i++) {
      if (cta && (!dropdown || preserveCta)) {
        links[i].parentNode.classList.add("elementor-button-wrapper");
        links[i].classList.add("elementor-button");
      } else {
        links[i].parentNode.classList.remove("elementor-button-wrapper");
        links[i].classList.remove("elementor-button");
      }
    }

    if (toggle) {
      toggle.setAttribute("aria-haspopup", "true");
      toggle.setAttribute("aria-expanded", toggle.classList.contains("hfe-active-menu") ? "true" : "false");
    }
  }

  function register(widget) {
    update(widget);
    if (widget.getAttribute("data-local-nav-ready") === "1") {
      return;
    }
    widget.setAttribute("data-local-nav-ready", "1");

    var nav = widget.querySelector("nav");
    var toggle = widget.querySelector(".hfe-nav-menu__toggle");
    if (!nav || !toggle) {
      return;
    }

    toggle.addEventListener("click", function (event) {
      event.preventDefault();
      var selector = toggle.nextElementSibling;
      var active = toggle.classList.toggle("hfe-active-menu");
      var fullWidth = selector && selector.getAttribute("data-full-width") === "yes";
      var icon = widget.querySelector(".hfe-nav-menu-icon");
      var iconMarkup = active ? nav.getAttribute("data-close-icon") : nav.getAttribute("data-toggle-icon");

      toggle.setAttribute("aria-expanded", active ? "true" : "false");

      if (icon && iconMarkup !== null) {
        icon.innerHTML = iconMarkup;
      }

      if (nav.classList.contains("menu-is-active")) {
        nav.classList.remove("menu-is-active");
      } else {
        nav.classList.add("menu-is-active");
      }

      if (selector && fullWidth) {
        if (active) {
          toggle.classList.add("hfe-active-menu-full-width");
          var closest = widget.closest(".elementor-section, .e-con-boxed") || widget;
          var width = closest.getBoundingClientRect().width;
          var left = closest.getBoundingClientRect().left - selector.getBoundingClientRect().left;
          selector.style.width = width + "px";
          selector.style.left = left + "px";
          selector.style.zIndex = "9999";
        } else {
          toggle.classList.remove("hfe-active-menu-full-width");
          selector.style.width = "auto";
          selector.style.left = "0";
          selector.style.zIndex = "0";
        }
      }

      update(widget);
    });
  }

  function scan(root) {
    var widgets = widgetList(root);
    for (var i = 0; i < widgets.length; i++) {
      register(widgets[i]);
    }
  }

  function updateAll() {
    scan(document);
  }

  scan(document);
  window.addEventListener("resize", updateAll, true);
  document.addEventListener("DOMContentLoaded", updateAll);

  if (typeof MutationObserver === "function") {
    new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        for (var j = 0; j < records[i].addedNodes.length; j++) {
          var node = records[i].addedNodes[j];
          if (node.nodeType === 1 && node.querySelectorAll) {
            scan(node);
          }
        }
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
})();
