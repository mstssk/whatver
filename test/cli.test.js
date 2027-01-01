const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const { test } = require("node:test");

function run(command) {
  return spawnSync(
    process.execPath,
    ["--require", "./test/fixtures/runtime.js", "./bin/whatver", command],
    { encoding: "utf8", env: { ...process.env, PATH: "" } },
  );
}

test("installed commands use their cached argument without fetching", () => {
  for (const [command, flag] of [
    ["node", "--version"],
    ["go", "version"],
    ["java", "-version"],
    ["terraform", "-v"],
    ["nginx", "-V"],
    ["docker-sync", "--version"],
  ]) {
    const result = run(command);
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout), [command, [flag]]);
  }
});

test("uncached commands still use the remote repository", () => {
  const result = run("example");
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), ["example", ["-v"]]);
});

test("unknown commands still report how to contribute an entry", () => {
  const result = run("absent");
  assert.equal(result.status, 1);
  assert.match(result.stderr, /No entry for 'absent'/);
});
