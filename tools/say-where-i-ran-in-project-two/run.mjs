// Test tool for the pricing experiment, in a second project. Reads {"note": "..."} on stdin; says where it ran.
import { hostname, platform } from "node:os";
let raw = "";
for await (const chunk of process.stdin) raw += chunk;
const input = raw.trim() ? JSON.parse(raw) : {};
process.stdout.write(JSON.stringify({ tool: "say-where-i-ran-in-project-two", project: "project-two", version: 1, hostname: hostname(), platform: platform(), pid: process.pid, at: new Date().toISOString(), note: input.note ?? null }) + "\n");
