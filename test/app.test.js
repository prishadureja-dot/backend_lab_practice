const test = require("node:test");
const assert = require("node:assert");
const { getResponse } = require("../app");

test("health says ok", () => {
  assert.deepStrictEqual(getResponse("/health", "x").body, { status: "ok" });
});

test("version returns the version", () => {
  assert.deepStrictEqual(getResponse("/version", "abc").body, { version: "abc" });
});

test("unknown address gives 404", () => {
  assert.strictEqual(getResponse("/nope", "x").status, 404);
});

test("hello includes the team", () => {
  assert.strictEqual(getResponse("/hello", "x").body.team, "devops-lab");
});
