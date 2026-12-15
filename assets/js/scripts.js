(function () {
  // Гар утасны цэс
  var button = document.querySelector(".menu-button");
  var menu = document.getElementById("menu");
  button.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    button.setAttribute("aria-expanded", open);
  });

  // Зургийн цомог: зураг дээр дарахад томоор харуулна
  var links = Array.prototype.slice.call(document.querySelectorAll(".gallery a"));
  if (!links.length || !window.HTMLDialogElement) return;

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

  function show(index) {
    current = (index + links.length) % links.length;
    var img = box.querySelector("img");
    img.src = links[current].href;
    img.alt = links[current].querySelector("img").alt;
    box.querySelector("span").textContent = current + 1 + " / " + links.length;
  }
  links.forEach(function (link, i) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      show(i);
      box.showModal();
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
})();
