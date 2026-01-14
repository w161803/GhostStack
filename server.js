const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

// displayId -> socket.id
const displays = new Map();

io.on("connection", (socket) => {
  socket.on("register_display", (displayId) => {
    displays.set(String(displayId), socket.id);
    console.log("Display registered:", displayId);
  });

  socket.on("command", ({ target, payload }) => {
    if (target === "all") {
      socket.broadcast.emit("display_command", payload);
      return;
    }
    const sid = displays.get(String(target));
    if (sid) io.to(sid).emit("display_command", payload);
  });

  socket.on("disconnect", () => {
    for (const [id, sid] of displays.entries()) {
      if (sid === socket.id) displays.delete(id);
    }
  });
});

const PORT = process.env.PORT || 3000;

app.get("/admin", (req, res) => res.sendFile(__dirname + "/public/admin.html"));
app.get("/display/:id", (req, res) => res.redirect(`/display.html?id=${req.params.id}`));
server.listen(PORT, () =>
  console.log("Server running on http://localhost:" + PORT)
);
