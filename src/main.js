import { Rive } from "@rive-app/webgl2";
import { checkRiv } from "./acceptance-check.js";
import contract from "./contract.example.json";

const fileInput = document.getElementById("riv-file");
const canvas = document.getElementById("preview");
const output = document.getElementById("report");
let preview = null;

fileInput.addEventListener("change", async () => {
  const file = fileInput.files[0];
  if (!file) return;

  const buffer = await file.arrayBuffer();
  preview?.cleanup();
  preview = null;

  try {
    const report = await checkRiv(buffer, contract);
    output.textContent = formatReport(report);
    // Only play it when the agreed artboard and state machine exist
    if (report.canPreview) preview = startPreview(buffer);
  } catch (err) {
    output.textContent = `❌ ${err.message}`;
  }
});

function startPreview(buffer) {
  const r = new Rive({
    buffer: buffer.slice(0),
    canvas,
    artboard: contract.artboard,
    stateMachine: contract.stateMachine,
    autoplay: true,
    autoBind: true, // binds the default view model instance, like the developer will
    onLoad: () => r.resizeDrawingSurfaceToCanvas(),
  });
  return r;
}

function formatReport({ passed, checks }) {
  const lines = checks.map(
    (c) => `${c.ok ? "✅" : "❌"} ${c.label}${c.detail ? ` (${c.detail})` : ""}`
  );
  return [passed ? "PASSED" : "NEEDS FIXES", "", ...lines].join("\n");
}
