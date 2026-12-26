// A configured form submits normally. The provider handles success and errors.
const form = document.querySelector(".signup");
form.addEventListener("submit", (event) => {
  if (!form.getAttribute("action").trim()) {
    event.preventDefault();
    form.querySelector("[role=status]").textContent =
      "Demo only. No email was sent. Connect a newsletter provider in index.html.";
  }
});
