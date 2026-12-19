const giftButton = document.querySelector("#gift-button");
const blowButton = document.querySelector("#blow-button");
const cardInvite = document.querySelector("#card-invite");
const openCardButton = document.querySelector("#open-card-button");
const videoButton = document.querySelector("#video-button");
const videoReveal = document.querySelector("#video-reveal");
const videoPlayer = document.querySelector(".birthday-video");
const audioPlayer = document.querySelector(".birthday-audio");
const liveMessage = document.querySelector("#live-message");

const scenes = {
  welcome: document.querySelector("#welcome-scene"),
  gift: document.querySelector("#gift-scene"),
  memories: document.querySelector("#memories-scene"),
};

giftButton.addEventListener("click", () => {
  showScene("gift");
  liveMessage.textContent = "Your birthday gift is ready!";
});

blowButton.addEventListener("click", () => {
  const birthdayCake = document.querySelector(".birthday-cake");
  birthdayCake.classList.add("blowing");
  blowButton.disabled = true;
  liveMessage.textContent = "A little birthday breeze is blowing out the candles.";

  window.setTimeout(() => {
    birthdayCake.classList.add("candles-out");
    blowButton.hidden = true;
    cardInvite.hidden = false;
    liveMessage.textContent = "The candles are out. Your birthday card is ready to open.";
    cardInvite.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, 950);
});

openCardButton.addEventListener("click", () => {
  showScene("memories");
  liveMessage.textContent = "Your memory card is open.";
});

videoButton.addEventListener("click", () => {
  const isOpen = videoButton.getAttribute("aria-expanded") === "true";
  videoButton.setAttribute("aria-expanded", String(!isOpen));
  videoReveal.hidden = isOpen;
  videoButton.querySelector("span:first-child").textContent = isOpen
    ? "Here's a little surprise for you"
    : "Hide the video";

  if (isOpen) {
    videoPlayer.pause();
    audioPlayer.pause();
    liveMessage.textContent = "The birthday video and sound are paused.";
  } else {
    videoReveal.scrollIntoView({ behavior: "smooth", block: "nearest" });
    liveMessage.textContent = "Your birthday video is ready to watch.";
  }
});

audioPlayer.addEventListener("play", () => {
  const startVideo = () => {
    if (audioPlayer.paused) {
      return;
    }

    videoPlayer.currentTime = audioPlayer.currentTime;
    videoPlayer.play().catch(() => {
      audioPlayer.pause();
      liveMessage.textContent = "The video could not start. Use the download link to watch it.";
    });
  };

  if (videoPlayer.readyState >= 1) {
    startVideo();
  } else {
    videoPlayer.addEventListener("loadedmetadata", startVideo, { once: true });
  }
});

audioPlayer.addEventListener("pause", () => {
  videoPlayer.pause();
});

audioPlayer.addEventListener("seeking", () => {
  if (videoPlayer.readyState >= 1) {
    videoPlayer.currentTime = audioPlayer.currentTime;
  }
});

audioPlayer.addEventListener("timeupdate", () => {
  if (!videoPlayer.paused && Math.abs(videoPlayer.currentTime - audioPlayer.currentTime) > 0.25) {
    videoPlayer.currentTime = audioPlayer.currentTime;
  }
});

videoPlayer.addEventListener("ended", () => {
  audioPlayer.pause();
});

function showScene(sceneName) {
  Object.entries(scenes).forEach(([name, scene]) => {
    scene.hidden = name !== sceneName;
  });
  scenes[sceneName].querySelector("h1, h2").focus();
}
