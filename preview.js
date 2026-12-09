const form = document.getElementById("preview-form");
const review = document.getElementById("review");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  document.getElementById("review-name").textContent =
    document.getElementById("name").value;
  document.getElementById("review-phone").textContent =
    document.getElementById("phone").value;
  document.getElementById("review-time").textContent =
    document.getElementById("arrival").value;
  form.hidden = true;
  review.hidden = false;
  review.focus();
});

document.getElementById("edit").addEventListener("click", () => {
  review.hidden = true;
  form.hidden = false;
  document.getElementById("name").focus();
});
