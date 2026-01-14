const socket = io();
const status = document.getElementById("status");

socket.on("connect", () => {
  status.textContent = "Connected.";
});

function send(payload) {
  const target = document.getElementById("target").value;
  socket.emit("command", { target, payload });
}

document.getElementById("sendImage").onclick = () => {
  const url = document.getElementById("url").value.trim();
  send({ type: "image", src: url });
};

document.getElementById("sendVideo").onclick = () => {
  const url = document.getElementById("url").value.trim();
  send({ type: "video", src: url });
};

document.getElementById("clear").onclick = () => {
  send({ type: "clear" });
};
