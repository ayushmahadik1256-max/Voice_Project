# Aarav artwork

`src/components/Aarav.tsx` renders the generated PNGs in this folder. All five poses share the same character: a 9-year-old Indian boy with spiky black hair, cobalt-blue jacket, cream shirt, tan trousers, blue sneakers and a brown crossbody bag.

| File | Pose used on |
| --- | --- |
| `aarav-jump.png` | Hero, final CTA |
| `aarav-point.png` | Problem section |
| `aarav-speak.png` | Speak section |
| `aarav-ticket.png` | Ticket section |
| `aarav-celebrate.png` | Repaired street |

The source renders had an opaque neutral-gray studio background. It was removed with a border flood-fill, so these files have real alpha transparency. Export size is 1856 × 2304 px (4:5); the component scales them to fit its parent and anchors the feet to the bottom edge.

If you regenerate a pose, drop the new file in with the same filename and a transparent background (or a plain neutral background, then re-key it). Keep the wrapper sizing classes in the sections unchanged so the float animation still applies.
