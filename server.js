// ✅ Lucky Bet Real-Time WebSocket Server (for Windows 7 + Node 12)
const WebSocket = require("ws");
const wss = new WebSocket.Server({ port: 8080 });

console.log("✅ Server started on ws://localhost:8080");

let timer = 15;
let result = null;

setInterval(() => {
  if (timer > 0) {
    timer--;
    broadcast({ type: "TIMER_UPDATE", time: timer });
  } else {
    result = ["SUN", "STAR", "MOON"][Math.floor(Math.random() * 3)];
    broadcast({ type: "RESULT_UPDATE", result });
    timer = 15;
  }
}, 1000);

function broadcast(data) {
  const msg = JSON.stringify(data);
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(msg);
    }
  });
}

wss.on("connection", () => console.log("🟢 Client connected"));
