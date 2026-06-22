const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav-toggle");

toggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  });
});

function handleSubmit(event) {
  event.preventDefault();
  const input = event.target.querySelector('input[type="email"]');
  const email = input?.value?.trim();

  if (!email) return false;

  const button = event.target.querySelector("button");
  const originalText = button.textContent;
  button.textContent = "Готово!";
  button.disabled = true;
  input.value = "";

  setTimeout(() => {
    button.textContent = originalText;
    button.disabled = false;
  }, 2500);

  return false;
}
