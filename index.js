import { createServer } from "node:http";
const PORT = parseInt(process.env.PORT ?? "3000", 10);
createServer((_req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("OK from samplenode (nixpacks)\n");
}).listen(PORT, () => console.log(`samplenode listening on ${PORT}`));
