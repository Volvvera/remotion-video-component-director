# Continuous camera and depth

Choose by the view the audience must see:

- Flat artwork or one photo: crop and push gently. For parallax obtain separate cutouts and a clean background without the subject. Do not duplicate a baked-in silhouette. Never infer unseen product details.
- Layered art: use DepthStage for a single glide. Use Scene3D with StepResponsive for deliberate stops and a persistent subject. Neither produces a solid object.
- A solid logo: extrude closed vector paths with Three.js ExtrudeGeometry, preserve holes and check bevels against the approved front view. This creates real thickness, not a reconstruction of a photographed object.
- Product orbit or changing reflections: use a verified mesh, materials and lighting in a frame-driven Three.js scene (check compatible @remotion/three and React Three Fiber first). If absent, request a model or approved turntable views, or limit the camera to the supplied angle. No 3D runtime ships here.

## One glide, three beats

Example: at 30 fps, move from a wide factory view past a foreground beam toward a lit window. During frames 0-59 establish the window; 60-119 let the beam pass and reveal activity behind it; 120-179 settle on the window. Position the artwork for this path and animate the activity separately. Keep the stage mounted for all 180 frames. Put the following component inside the composition, with matching artwork in public/.

```tsx
import {Img, staticFile} from 'remotion';
import {DepthStage} from './DepthStage';

const plane = (file: string) => (
  <Img src={staticFile(file)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
);
export const Factory = () => (
  <DepthStage frames={180} panX={0.12} push={0.16} layers={[
    {id: 'sky', depth: 0, content: plane('sky.jpg')},
    {id: 'hall', depth: 0.5, content: plane('hall.png')},
    {id: 'beam', depth: 1, content: plane('beam.png')},
  ]} />
);
```

Use aligned artwork at composition aspect ratio. Overscan crops the edges; check important details. For a longer curved route use a common frame clock and a continuous spline with matched tangents and speed at through-points. Ease at intentional stops only. Overlap the incoming action with the outgoing motion. Use subtle motion blur only on fast moving artwork after checking sharp frames.

## Handoffs and review

Follow a shared object through space, match two silhouettes at equal screen size, pass attention from one moving object to the next, or hide a cut behind full foreground coverage. Label hidden cuts as simulated continuity. Prefer a clear cut if continuity would imply a false relationship.

Scrub adjacent frames on both sides of each handoff. Compare the anchor's projected displacement per frame for a stall, jump or reversal. Check layer edges, doubled silhouettes, occlusion, text stability and the final hold at playback speed. Revisit the camera path before adding blur or increasing fps.
