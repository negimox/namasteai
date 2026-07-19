import { spawn } from "node:child_process";

const port = process.env.SMOKE_PORT ?? "3010";
const baseUrl = `http://127.0.0.1:${port}`;
const child = spawn("npx", ["next", "start", "-p", port], {
  cwd: process.cwd(),
  shell: true,
  stdio: ["ignore", "pipe", "pipe"],
});

let logs = "";
child.stdout.on("data", (chunk) => {
  logs += chunk.toString();
});
child.stderr.on("data", (chunk) => {
  logs += chunk.toString();
});

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}

try {
  let pageReady = false;
  for (let attempt = 0; attempt < 25; attempt += 1) {
    try {
      const response = await fetchWithTimeout(baseUrl);
      if (response.ok) {
        pageReady = true;
        break;
      }
    } catch {
      await wait(500);
    }
  }

  if (!pageReady) {
    throw new Error(`Server did not become ready.\n${logs.slice(-1000)}`);
  }

  const apiResponse = await fetchWithTimeout(`${baseUrl}/api/generate`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ prompt: "Modern 2BHK house with garage" }),
  });
  const data = await apiResponse.json();

  if (!apiResponse.ok || !data.plan || data.plan.rooms.length < 1) {
    throw new Error(`API smoke failed: ${JSON.stringify(data)}`);
  }

  console.log(
    JSON.stringify(
      {
        page: "ok",
        apiStatus: apiResponse.status,
        rooms: data.plan.rooms.length,
        source: data.source,
      },
      null,
      2,
    ),
  );
} finally {
  child.kill();
}
