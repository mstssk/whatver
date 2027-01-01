const assert = require("node:assert/strict");
const { EventEmitter } = require("node:events");

// Exercise the built CLI without contacting GitHub or running other commands.
globalThis.fetch = async (url) => {
  const repo = "https://raw.githubusercontent.com/mstssk/whatver-repo/master";
  if (url === `${repo}/data/example.json`) {
    return Response.json({ verarg: "-v" });
  }
  if (url === `${repo}/data/absent.json`) {
    return new Response(null, { status: 404 });
  }
  throw new Error(`Unexpected network request: ${url}`);
};

require("node:child_process").spawn = (command, args, options) => {
  assert.deepEqual(options, { stdio: "inherit" });
  console.log(JSON.stringify([command, args]));
  const child = new EventEmitter();
  process.nextTick(() => child.emit("close", 0));
  return child;
};
