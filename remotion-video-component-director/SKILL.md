---
name: remotion-video-component-director
description: "Direct Remotion motion graphics, interview intros and product videos from scripts, voiceovers or subtitles. Design continuous camera moves, shared subjects and 2.5D parallax; choose when real 3D is needed."
---

# Remotion Motion Graphics Director V3

Respect the requested stage: plan, test clip, finished video, or subtitles only. Inspect the actual project and assets first. Keep existing settings. For a new project, run `npx remotion-ui@latest init my-video` in an empty directory. The skill does not bundle Node.js, npm, a rendering browser, or fonts. Check font coverage for Chinese text.

Read the [component catalog](references/component-catalog.md) before selecting components. Verify files and exports on each machine. For connected shots, one-takes or depth effects, apply the [camera and depth guide](references/camera.md) during planning and review.

## Nine-step workflow

### Direction

1. **Define the deliverable.** Identify audience, brand tone, assets, dimensions, frame rate, duration, and output format. If unspecified, assume 1920x1080 at 30 fps and state the assumption.
2. **Build a shot list.** Check audio length and subtitle timings. Merge fragments by meaning and split longer sentences by action. Record shot ID, start and end times, copy, visuals, purpose, tone, assets, framing, and notes. For each shot, describe what viewers should understand, the visible subject, its starting state, action, final state, and connection to the next shot.
3. **Tag the visual task.** Identify content (text, image, video, product, data, logo, background, transition), intent (introduce, emphasize, compare, explain, connect, close), motion, mood, asset count, copy length, time, aspect ratio, and performance limits. Show growth by turning one building into a skyline. Show a question about arbitrage by weighing a building against coins without resolving the question. Never invent figures, interviewees, or causal claims. Except for text-only work, changing text or drifting backgrounds alone do not count as visual storytelling.

### Component discovery

4. **Match capabilities to the shot.** Inspect local implementations, then search by subject and action. Examples:

   ```bash
   npx remotion-ui@latest list
   npx remotion-ui@latest view ecosystem-orbit
   npx remotion-bits find "text reveal" --tag text --limit 5
   npx remotion-bits fetch bit-fade-in --json
   ```

   Search results are not installed components. Exclude candidates with unsupported inputs, insufficient time, unclear usage rights, or misleading visuals. Score remaining candidates on meaning (40%), mood (25%), asset fit (15%), timing (10%), and complexity (10%). Explain matches, gaps, adaptation costs, and rejections. Install individual items only within scope and verify exports. Offline or without a good match, use SVG paths, masks, and frame interpolation. Reserve 3D for meaningful spatial relationships.

### Animation

Plan each boundary from both sides: record the outgoing subject, its screen position, direction and speed, the incoming action and the reason to cut or continue. For a one-take, keep a single camera clock above local sequences. Choose spatial travel, shape matching, a subject handoff or foreground occlusion. Do not restart the camera at every line of narration. Keep subtitles outside the camera transform.

5. **Control attention.** Default to one primary component, one optional supporting component, and at most one transition per shot. Limit competing focal points, not drawing primitives. Favor StaggeredFadeUp or FadeIn for short titles. Consider Carousel3D for multiple images only after adapting its input. Use static layouts, charts, or grouped reveals for dense specifications and long passages. Avoid distracting 3D, glitches, and rapid particles in serious interviews.
6. **Build the composition.** Register with `Composition`, schedule with `Sequence`, and layer with `AbsoluteFill`. Use deterministic frame logic such as `useCurrentFrame()`, `interpolate()`, and `spring()`. Avoid wall-clock time and `Math.random()`. Land actions on spoken accents, offset secondary motion, and connect shots through shape, direction, or a recurring object. Preserve narration and subtitle wording. Keep captions separate, convert timestamps at the actual fps, use inclusive starts and exclusive ends, and round total frame count up.

### Quality control

7. **Preview keyframes and a short clip.** Inspect each action before, during, and after motion, including cuts. Check legibility, cropping, rhythm, repeated layouts, visual hierarchy, colors, and fonts. Redesign shots that only change the wording.
8. **Check and render.** Run the project checks below. For a finished video, substitute the actual entry point, composition ID, and a fresh output filename. Preserve previous versions.

   ```bash
   npx tsc --noEmit
   npm run build
   npx remotion render src/index.ts CompositionId out/new-video.mp4
   ```

   Verify playback and decode consecutive frames from the export. With captions hidden and sound muted, describe the visible events. If unclear, redraw or retime and retest. Check the audio track, opening and closing frames, captions against the script, occlusion, and flashes.
9. **Report decisions and evidence.** For each shot, give ID, duration, goal, content, assets, tags, primary and supporting components, parameters, selection rationale, rejected alternatives, and verification results. State assumptions. Distinguish frame sampling, full playback, and listening checks. Never claim unverified installation, rendering, or delivery.
