import { Rive } from "@rive-app/webgl2";

// Load a delivered .riv (as an ArrayBuffer) and compare it with the agreed contract.
// Resolves with { passed, canPreview, checks, assets }.
export function checkRiv(buffer, contract) {
  return new Promise((resolve, reject) => {
    const assets = [];
    const canvas = document.createElement("canvas"); // hidden canvas, inspection only

    const r = new Rive({
      buffer: buffer.slice(0), // copy, so the same buffer can be reused for the preview
      canvas,
      autoplay: false,
      autoBind: false,
      // Called for every asset in the file. Returning false lets the runtime
      // handle embedded and CDN assets itself; we only record what we saw.
      assetLoader: (asset, bytes) => {
        assets.push({
          name: asset.name,
          kind: asset.isFont ? "font" : asset.isImage ? "image" : asset.isAudio ? "audio" : "other",
          embedded: bytes.length > 0,
          cdn: asset.cdnUuid.length > 0,
        });
        return false;
      },
      onLoad: () => {
        const report = buildReport(r, buffer, contract, assets);
        r.cleanup();
        resolve(report);
      },
      onLoadError: () => {
        r.cleanup();
        reject(new Error("The runtime could not load this .riv file."));
      },
    });
  });
}

function buildReport(r, buffer, contract, assets) {
  const checks = [];
  const add = (ok, label, detail = "") => checks.push({ ok, label, detail });

  // 1. Artboard and state machine names match the contract
  const artboards = r.contents?.artboards ?? [];
  const artboard = artboards.find((a) => a.name === contract.artboard);
  add(!!artboard, `Artboard "${contract.artboard}" exists`,
    artboard ? "" : `found: ${artboards.map((a) => a.name).join(", ") || "none"}`);

  const sm = artboard?.stateMachines.find((s) => s.name === contract.stateMachine);
  add(!!sm, `State machine "${contract.stateMachine}" exists`,
    sm || !artboard ? "" : `found: ${artboard.stateMachines.map((s) => s.name).join(", ") || "none"}`);

  // 2. State machine inputs are deprecated in favor of Data Binding
  if (sm && !contract.allowStateMachineInputs) {
    add(sm.inputs.length === 0, "No state machine inputs (Data Binding only)",
      sm.inputs.map((i) => i.name).join(", "));
  }

  // 3. View model and its properties (name + type)
  const vm = r.viewModelByName(contract.viewModel.name);
  add(!!vm, `View model "${contract.viewModel.name}" exists`);
  if (vm) {
    const props = vm.properties; // [{ name, type }]
    for (const [name, type] of Object.entries(contract.viewModel.properties)) {
      const p = props.find((x) => x.name === name);
      add(!!p && p.type === type, `Property "${name}" is ${type}`, p ? `found ${p.type}` : "missing");
    }
    add(vm.instanceCount > 0, "View model has at least one instance", `${vm.instanceCount} found`);
    for (const inst of contract.viewModel.instances ?? []) {
      add(vm.instanceNames.includes(inst), `Instance "${inst}" exists`);
    }
  }

  // 4. File size budget
  const kb = buffer.byteLength / 1024;
  add(kb <= contract.maxFileSizeKB, `File size is under ${contract.maxFileSizeKB} KB`, `${kb.toFixed(1)} KB`);

  // 5. Referenced (out-of-band) assets that are neither embedded nor on the CDN
  const external = assets.filter((a) => !a.embedded && !a.cdn);
  if (!contract.allowReferencedAssets) {
    add(external.length === 0, "All assets are embedded or on the Rive CDN",
      external.map((a) => `${a.kind}: ${a.name}`).join(", "));
  }

  return { passed: checks.every((c) => c.ok), canPreview: !!sm, checks, assets };
}
