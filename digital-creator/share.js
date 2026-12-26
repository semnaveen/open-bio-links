const copy = document.querySelector(".share button");
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    copy.textContent = "Link copied";
    setTimeout(() => { copy.textContent = "Copy page link"; }, 2200);
  } catch {
    window.prompt("Copy the page URL", location.href);
  }
});
