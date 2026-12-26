const giftButton = document.querySelector("#gift-button");
const blowButton = document.querySelector("#blow-button");
const cardInvite = document.querySelector("#card-invite");
const openCardButton = document.querySelector("#open-card-button");
const videoButton = document.querySelector("#video-button");
const videoReveal = document.querySelector("#video-reveal");
const videoPlayer = document.querySelector(".birthday-video");
const audioPlayer = document.querySelector(".birthday-audio");
const liveMessage = document.querySelector("#live-message");
const sceneButtons = document.querySelectorAll("[data-scene]");
const memoryBalloons = document.querySelectorAll(".memory-balloon");

const scenes = {
  welcome: document.querySelector("#welcome-scene"),
  gift: document.querySelector("#gift-scene"),
  memories: document.querySelector("#memories-scene"),
  letters: document.querySelector("#letters-scene"),
  balloons: document.querySelector("#balloons-scene"),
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

sceneButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const sceneName = button.dataset.scene;
    showScene(sceneName);
    liveMessage.textContent = `The ${sceneName} page is open.`;
  });
});

memoryBalloons.forEach((button) => {
  button.addEventListener("click", () => {
    const memory = document.getElementById(button.getAttribute("aria-controls"));
    button.setAttribute("aria-expanded", "true");
    button.classList.add("is-popped");
    button.disabled = true;
    button.querySelector(".memory-balloon-label").textContent = button.dataset.openLabel;

    memory.hidden = false;
    memory.querySelector("h3").focus();
    liveMessage.textContent = `${memory.querySelector("h3").textContent} memory revealed.`;
  });
});

videoButton.addEventListener("click", () => {
  const isOpen = videoButton.getAttribute("aria-expanded") === "true";
  videoButton.setAttribute("aria-expanded", String(!isOpen));
  videoReveal.hidden = isOpen;
  videoButton.querySelector("span:first-child").textContent = isOpen
    ? "Watch a little piece of us"
    : "Hide our little video";

  if (isOpen) {
    videoPlayer.pause();
    audioPlayer.pause();
    liveMessage.textContent = "The birthday video and sound are paused.";
  } else {
    videoReveal.scrollIntoView({ behavior: "smooth", block: "nearest" });
    liveMessage.textContent = "Your birthday video is ready to watch.";
  }
});

videoPlayer.addEventListener("play", () => {
  const startAudio = () => {
    if (videoPlayer.paused || !audioPlayer.paused) {
      return;
    }

    if (audioPlayer.readyState >= 1) {
      audioPlayer.currentTime = videoPlayer.currentTime;
      audioPlayer.play().catch(() => {
        videoPlayer.pause();
        liveMessage.textContent = "The soundtrack could not start. Try its audio controls.";
      });
    } else {
      audioPlayer.addEventListener("loadedmetadata", startAudio, { once: true });
    }
  };

  startAudio();
});

audioPlayer.addEventListener("play", () => {
  const startVideo = () => {
    if (audioPlayer.paused) {
      return;
    }

    videoPlayer.currentTime = audioPlayer.currentTime;
    if (videoPlayer.paused) {
      videoPlayer.play().catch(() => {
        audioPlayer.pause();
        liveMessage.textContent = "The video could not start. Use the download link to watch it.";
      });
    }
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

videoPlayer.addEventListener("pause", () => {
  audioPlayer.pause();
});

audioPlayer.addEventListener("seeking", () => {
  if (videoPlayer.readyState >= 1 && Math.abs(videoPlayer.currentTime - audioPlayer.currentTime) > 0.25) {
    videoPlayer.currentTime = audioPlayer.currentTime;
  }
});

videoPlayer.addEventListener("seeking", () => {
  if (audioPlayer.readyState >= 1 && Math.abs(audioPlayer.currentTime - videoPlayer.currentTime) > 0.25) {
    audioPlayer.currentTime = videoPlayer.currentTime;
  }
});

videoPlayer.addEventListener("error", () => {
  liveMessage.textContent = "The video could not be loaded. Use the download link to watch it.";
});

audioPlayer.addEventListener("error", () => {
  liveMessage.textContent = "The soundtrack could not be loaded. Try the video controls or download the video.";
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
