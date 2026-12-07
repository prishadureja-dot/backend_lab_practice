const http = require("http");
const fs = require("fs");
const { getResponse } = require("./app");

const port = Number(process.env.PORT || 3000);
let version = "dev";
if (fs.existsSync(__dirname + "/VERSION")) {
  version = fs.readFileSync(__dirname + "/VERSION", "utf8").trim();
}

http.createServer((req, res) => {
  const result = getResponse(req.url, version);
  res.statusCode = result.status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(result.body));
}).listen(port, "127.0.0.1", () => {
  console.log("Backend on port " + port + ", version " + version);
});
