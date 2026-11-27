(function () {
  var animationNames = [
    "fadeIn",
    "fadeInUp",
    "fadeInDown",
    "fadeInLeft",
    "fadeInRight",
    "zoomIn",
    "zoomInUp",
    "zoomInDown",
    "zoomInLeft",
    "zoomInRight",
    "slideInUp",
    "slideInDown",
    "slideInLeft",
    "slideInRight",
    "bounceIn",
    "bounceInUp",
    "bounceInDown",
    "bounceInLeft",
    "bounceInRight",
  ];

  function settingsOf(element) {
    try {
      return JSON.parse(element.getAttribute("data-settings") || "{}") || {};
    } catch (error) {
      return {};
    }
  }

  function reveal(element) {
    element.removeAttribute("data-local-animation-pending");
    element.classList.remove("elementor-invisible");
    var settings = settingsOf(element);
    var name = settings._animation || settings.animation;

    if (animationNames.indexOf(name) === -1) {
      return;
    }

    var duration = Number(settings._animation_duration || settings.animation_duration || 0);
    var delay = Number(settings._animation_delay || settings.animation_delay || 0);

    element.classList.add("animated", name);
    element.style.animationName = name;
    element.style.animationFillMode = "both";
    if (duration > 0) {
      element.style.animationDuration = duration + "ms";
    }
    if (delay > 0) {
      element.style.animationDelay = delay + "ms";
    }
  }

  function register(element) {
    if (!element.classList.contains("elementor-invisible")) {
      return;
    }
    if (element.hasAttribute("data-local-animation-pending")) {
      return;
    }
    element.setAttribute("data-local-animation-pending", "1");
    var elementSettings = settingsOf(element);
    var name = elementSettings._animation || elementSettings.animation;
    if (animationNames.indexOf(name) === -1) {
      reveal(element);
    } else if (typeof IntersectionObserver === "function") {
      observer.observe(element);
    } else {
      reveal(element);
    }
  }

  function scan(root) {
    var pending = root.querySelectorAll(".elementor-invisible[data-local-animation-pending]");
    for (var i = 0; i < pending.length; i++) {
      reveal(pending[i]);
    }
    if (root.nodeType === 1 && root.classList) {
      register(root);
    }
    var elements = root.querySelectorAll(".elementor-invisible");
    for (var j = 0; j < elements.length; j++) {
      register(elements[j]);
    }
  }

  var observer =
    typeof IntersectionObserver === "function"
      ? new IntersectionObserver(
          function (entries) {
            for (var i = 0; i < entries.length; i++) {
              if (entries[i].isIntersecting) {
                observer.unobserve(entries[i].target);
                reveal(entries[i].target);
              }
            }
          },
          { rootMargin: "0px 0px -5% 0px", threshold: 0.01 },
        )
      : null;

  scan(document);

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
