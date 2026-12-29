(function () {
  // Жижигрүүлсэн зураг ачаалагдахгүй бол эх зургийг харуулна
  function useOriginal(img) {
    var original = img.getAttribute("data-fallback");
    if (!original) return;
    img.removeAttribute("data-fallback");
    img.removeAttribute("srcset");
    img.src = original;
  }
  document.addEventListener("error", function (event) {
    if (event.target.tagName === "IMG") useOriginal(event.target);
  }, true);
  document.querySelectorAll("img[data-fallback]").forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) useOriginal(img);
  });

  // Гар утасны цэс
  var button = document.querySelector(".menu-button");
  var menu = document.getElementById("menu");
  button.addEventListener("click", function () {
    button.setAttribute("aria-expanded", menu.classList.toggle("open"));
  });

  // Хамтрагчид: хэдэн байгууллага байхаас үл хамааран ижил хурдтай (секундэд 45px) гүйнэ
  var partners = document.querySelector(".partners-moving ul");
  if (partners) partners.style.setProperty("--time", Math.round(partners.scrollWidth / 2 / 45) + "s");

  // Зургийн цомог: жижиг зургийг шууд томруулж үзүүлээд, том хувилбар ирмэгц солино
  var groups = document.querySelectorAll(".gallery, .thumbs, .zoom");
  var links = []; // нээлттэй байгаа цомгийн зургууд
  if (!groups.length || !window.HTMLDialogElement) return;

  var current = 0;
  var box = document.createElement("dialog");
  box.className = "lightbox";
  box.setAttribute("aria-label", "Зураг");
  box.innerHTML =
    '<img alt=""><div class="lightbox-bar">' +
    '<button type="button" data-step="-1">Өмнөх</button><span></span>' +
    '<button type="button" data-step="1">Дараах</button>' +
    '<button type="button" data-close>Хаах</button></div>';
  document.body.appendChild(box);
  var view = box.querySelector("img");

  function at(index) {
    return links[(index + links.length) % links.length];
  }
  function load(link, done) {
    var big = new Image();
    big.onload = function () { if (done) done(big.src); };
    big.onerror = function () { if (done) done(link.getAttribute("data-original")); };
    big.src = link.href;
  }
  function show(index) {
    current = (index + links.length) % links.length;
    var link = links[current];
    var thumb = link.querySelector("img");
    view.src = thumb.currentSrc || thumb.src;
    view.alt = thumb.alt;
    box.querySelector("span").textContent = current + 1 + " / " + links.length;
    load(link, function (src) {
      if (links[current] !== link) return;
      view.src = src;
      load(at(current + 1));
      load(at(current - 1));
    });
  }

  groups.forEach(function (group) {
    var own = Array.prototype.slice.call(group.querySelectorAll("a"));
    own.forEach(function (link, i) {
      // Хулгана ойртуулах эсвэл хуруугаар дарж эхлэхэд л том зургийг татаж эхэлнэ
      link.addEventListener("pointerenter", function () { load(link); }, { once: true });
      link.addEventListener("click", function (event) {
        event.preventDefault();
        links = own;
        box.querySelectorAll("[data-step], span").forEach(function (item) { item.hidden = own.length < 2; });
        show(i);
        box.showModal();
      });
    });
  });
  box.addEventListener("click", function (event) {
    var step = event.target.getAttribute("data-step");
    if (step) show(current + Number(step));
    else if (event.target === box || event.target.hasAttribute("data-close")) box.close();
  });
  box.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") show(current - 1);
    if (event.key === "ArrowRight") show(current + 1);
  });

  // Утсан дээр хажуу тийш шудрах
  var startX = 0;
  box.addEventListener("touchstart", function (event) { startX = event.changedTouches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", function (event) {
    var moved = event.changedTouches[0].clientX - startX;
    if (Math.abs(moved) > 50) show(current + (moved < 0 ? 1 : -1));
  });
})();
