import http from "http";
import url from "url";
import { handleRequest } from "./router.js";
import { Server } from "socket.io";

const allowedOrigins = [
  "http://localhost:5173",               // Vue dev server
  "https://inventreekopedia.test:8443",  // Local HTTPS dev
  "https://inventre.ekopedia.id",        // Production frontend
];

const server = http.createServer((req, res) => {
  const origin = req.headers.origin;

  if (allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
  }

  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization, X-Requested-With"
  );

  // ✅ Preflight
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  // ✅ Normal request handling
  const parsedUrl = url.parse(req.url, true);
  handleRequest(req, res, parsedUrl);
});

// ✅ Setup Socket.IO
const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log("🔌 Client connected:", socket.id);
});

export function notifyLowStock(item) {
  io.emit("inventory.lowStock", item);
}

server.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});
