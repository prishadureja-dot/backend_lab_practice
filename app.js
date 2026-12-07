function getResponse(url, version) {
  if (url === "/health") {
    return { status: 200, body: { status: "ok" } };
  }
  if (url === "/version") {
    return { status: 200, body: { version: version } };
  }
  if (url === "/hello") {
    return { status: 200, body: { message: "Hello from the backend", team: "devops-lab" } };
  }
  return { status: 404, body: { error: "not found" } };
}

module.exports = { getResponse };
