const form = document.getElementById("preview-form");
const review = document.getElementById("review");

const video = document.getElementById("scene-video");
const playButton = document.querySelector(".scenePlay");
video.controls = false;
playButton.hidden = false;
playButton.addEventListener("click", () => {
  playButton.hidden = true;
  video.controls = true;
  video.focus({ preventScroll: true });
  video.play().catch(() => video.focus({ preventScroll: true }));
});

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
