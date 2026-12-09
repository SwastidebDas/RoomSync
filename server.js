
const http = require("http");
const WebSocket = require("ws");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        const file = fs.readFileSync(
            path.join(__dirname, "public", "index.html")
        );

        res.writeHead(200, {
            "Content-Type": "text/html"
        });

        res.end(file);
    }
});

const wss = new WebSocket.Server({ server });

wss.on("connection", (socket) => {

    console.log("New client connected!");

    socket.on("message", (data) => {

        const message = data.toString();

        console.log("Received:", message);

        // Broadcast to every other connected client
        wss.clients.forEach((client) => {

            if (
                client !== socket &&
                client.readyState === WebSocket.OPEN
            ) {
                client.send(message);
            }

        });
    });

    socket.on("close", () => {
        console.log("Client disconnected!");
    });

});

server.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});
