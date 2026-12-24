# Paid Rive test task – brief template

Copy this file, fill in the brackets and send it to every candidate. Same brief, same contract, same deadline for everyone, so you can compare the results fairly.

## 1. The task

- **What to build:** [one small interactive piece, e.g. a mascot head with three moods and a wave, or a toggle button with hover, press and disabled states]
- **Where it will run:** [web (React / JS) / iOS / Android / Flutter / React Native / Unity]
- **Size on screen:** [e.g. 120 x 120 px in a sidebar, full width on mobile]
- **Timebox:** [e.g. a few hours of work – keep it small]
- **Paid:** [fixed fee] – paid whether or not you hire the person

## 2. The runtime contract (names must match exactly)

| What | Name | Type / values |
| --- | --- | --- |
| Artboard | [Mascot] | – |
| State machine | [Main] | – |
| View model | [MascotVM] | – |
| Property | [mood] | enum: [idle, happy, sad] |
| Property | [energy] | number [0–100] |
| Property | [isTalking] | boolean |
| Property | [wave] | trigger |

- Control everything through **Data Binding (view model properties)**, not state machine inputs.
- File size budget: [e.g. under 300 KB]
- Fonts and images: [embedded / Rive CDN / loaded by the app]

The same contract as JSON for the acceptance check: `src/contract.example.json`.

## 3. What to deliver

- [ ] The `.riv` file
- [ ] A short note: what each property does and its default value
- [ ] A screen recording of every state, or a share link
- [ ] Anything the developer has to know (fonts, assets, layout, fit mode)

## 4. How it will be judged

- [ ] Passes the acceptance check (`npm run dev`, drop the `.riv` in)
- [ ] Motion quality: timing, easing, personality, no popping between states
- [ ] Clean file: named layers, organized artboards, no unused objects
- [ ] Clear communication and questions asked during the task
- [ ] Delivered on time

## 5. Ownership

[Who owns the test file after payment, and whether you may use it in your product.]
