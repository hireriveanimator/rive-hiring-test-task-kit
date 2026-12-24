# Vet a Rive Animator Before You Hire: Test Task Kit and .riv Acceptance Check

A small kit for product teams and developers who want to vet a Rive animator with facts instead of a showreel. It has a portfolio checklist, a paid test task brief with a runtime contract, and a tiny web page that loads the delivered `.riv` file and checks it against that contract with the official Rive web runtime.

This repo goes with my article: [How to Vet a Rive Animator Before You Hire: Portfolio, Test Task and .riv Check](https://hireriveanimator.com/vet-rive-animator-before-hiring/)

## Files

- `CHECKLIST.md` – portfolio and sample-file review checklist (tick boxes)
- `TEMPLATE.md` – paid test task brief with the runtime contract table
- `src/contract.example.json` – the same contract as JSON (artboard, state machine, view model, property types, file size budget)
- `src/acceptance-check.js` – `checkRiv(buffer, contract)`: loads the `.riv` and returns a pass/fail report
- `src/main.js` – file picker, report output and a live preview of the agreed state machine
- `index.html`, `package.json` – a minimal Vite page using `@rive-app/webgl2`

## Quick start

```bash
npm install
npm run dev
```

Open the local URL, choose the candidate's `.riv` file and read the report. Edit `src/contract.example.json` so it matches your brief.

## What it checks

- The agreed artboard and state machine exist (exact names)
- The state machine has no inputs, so the file is controlled with Data Binding
- The view model exists, with every property name and type you agreed on
- The view model has at least one instance (plus any named instances you list)
- The file is under your size budget
- No referenced assets are missing (assets must be embedded or on the Rive CDN, unless you allow them)

## Gotchas

- Property types come from the runtime's `DataType` values: `number`, `string`, `boolean`, `color`, `trigger`, `enumType`, `list`, `viewModel`, `image`, `artboard`. Enums show up as `enumType` in `@rive-app/webgl2` 2.61. Log `vm.properties` once if your runtime version reports something different.
- The check never renders the hidden inspection canvas; the preview is a second `Rive` instance. Each one gets its own copy of the buffer.
- Passing the check means the file fits your code. It does not judge the motion itself, so still watch every state.
- State machine inputs still work in Rive; the check fails them only because the contract asks for Data Binding. Set `allowStateMachineInputs` to `true` if your project uses inputs.

## Need a Rive animator?

I'm Maxim Tincu, a Rive expert and motion designer with 10+ years of experience and 100+ projects: interactive mascots, animated logos and icons, UI animations and clean developer handoff. See my work at [hireriveanimator.com](https://hireriveanimator.com/).

## License

MIT
