const params = new URLSearchParams(location.search);
const displayId = params.get("id") || "1";

document.getElementById("hint").textContent = `Display ID = ${displayId}`;

const socket = io();
const container = document.getElementById("container");

socket.on("connect", () => {
  socket.emit("register_display", displayId);
});

socket.on("display_command", (payload) => {
  container.innerHTML = "";

  if (payload.type === "clear") return;

  if (payload.type === "image") {
    const img = document.createElement("img");
    img.src = payload.src;
    container.appendChild(img);
  }

  if (payload.type === "video") {
    const video = document.createElement("video");
    video.src = payload.src;
    video.autoplay = true;
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    container.appendChild(video);
  }
});
