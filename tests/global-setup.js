import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { setTimeout as sleep } from "node:timers/promises";

const START_TIMEOUT_MS = 30_000;

async function findFreePort() {
  const server = createServer().listen(0);
  await once(server, "listening");
  const { port } = server.address();
  server.close();
  await once(server, "close");
  return port;
}

async function waitForServer(url, server) {
  const deadline = Date.now() + START_TIMEOUT_MS;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error("The Next.js server stopped before the tests started.");
    }
    try {
      await fetch(url);
      return;
    } catch {
      await sleep(100);
    }
  }
  throw new Error("The Next.js server took too long to start.");
}

// Starts the production build once, before all tests, and stops it at the end.
export default async function setup(project) {
  const port = await findFreePort();
  const baseUrl = `http://localhost:${port}`;
  const server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "--port", String(port)],
    { stdio: ["ignore", "ignore", "inherit"] },
  );

  async function stopServer() {
    if (server.exitCode !== null || server.signalCode !== null) return;
    server.kill();
    await once(server, "exit");
  }

  try {
    await waitForServer(baseUrl, server);
  } catch (error) {
    await stopServer();
    throw error;
  }

  project.provide("baseUrl", baseUrl);
  return stopServer;
}
