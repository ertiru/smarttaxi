document.querySelectorAll("[data-password-toggle]").forEach(function (button) {
  var input = document.getElementById(button.getAttribute("aria-controls"));

  if (!input) {
    return;
  }

  button.addEventListener("click", function () {
    var isHidden = input.type === "password";

    input.type = isHidden ? "text" : "password";
    button.setAttribute("aria-pressed", String(isHidden));
    button.setAttribute("aria-label", isHidden ? button.dataset.labelHide : button.dataset.labelShow);
  });
});
