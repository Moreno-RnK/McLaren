const videoLink = document.getElementById("video");
const videoContainer = document.getElementById("video-container");
const closeBtn = document.getElementById("close-btn");
const localVideo = document.getElementById("local-video");

videoLink.addEventListener("click", function (event) {
  event.preventDefault();
  videoContainer.style.display = "block";
  localVideo.play();
});

closeBtn.addEventListener("click", function () {
  videoContainer.style.display = "none";
  localVideo.pause();
  localVideo.currentTime = 0;
});