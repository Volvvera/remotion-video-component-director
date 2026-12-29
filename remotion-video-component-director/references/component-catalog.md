# Component catalog

The original `my-video` project contains three reusable animation components: one added through RemotionUI and two adapted from Remotion Bits. The packages `remotion`, `@remotion/cli`, and `remotion-bits` and the sample Welcome composition do not count toward this total. This catalog does not install the components.

## 1. StaggeredFadeUp

File: `src/remotion/primitives/staggered-fade-up.tsx`

```json
{
  "name": "Staggered word fade-up",
  "type": "text animation",
  "purpose": ["titles", "slogans", "key messages"],
  "motion": ["fade in", "move up", "stagger"],
  "mood": ["clean", "modern", "professional"],
  "input": ["text"],
  "recommendedDuration": "1-3 seconds",
  "complexity": "low",
  "avoidWhen": ["long paragraphs", "many simultaneous images"]
}
```

```tsx
<StaggeredFadeUp
  text="Innovation connects the world"
  staggerInFrames={4}
  durationInFrames={16}
  fontSize={72}
  color="#ffffff"
/>
```

Use for restrained, readable titles. Each whitespace-separated word fades in and moves upward a few frames after the previous one. Chinese text without spaces appears as one unit.

## 2. FadeIn

File: `src/remotion/bits/FadeIn.tsx`

```json
{
  "name": "Text fade-in",
  "type": "text animation",
  "purpose": ["simple captions", "closing text", "annotations"],
  "motion": ["transparent to opaque"],
  "mood": ["simple", "quiet", "restrained"],
  "input": ["text"],
  "recommendedDuration": "1-3 seconds",
  "complexity": "low",
  "avoidWhen": ["strong rhythmic accents", "character or word reveals"]
}
```

```tsx
<FadeIn text="Welcome to NewCo" />
```

Use for a gentle entrance without additional movement. The optional `text` prop defaults to `Hello World`. Supply the actual copy for production.

## 3. Carousel3D

File: `src/remotion/bits/Carousel3D.tsx`

```json
{
  "name": "Rotating 3D card carousel",
  "type": "product showcase",
  "purpose": ["product display", "image gallery", "portfolio"],
  "motion": ["3D rotation", "orbit", "depth changes"],
  "mood": ["technical", "premium", "dynamic"],
  "input": ["eight built-in numbered cards only; no image prop"],
  "recommendedDuration": "4-8 seconds",
  "complexity": "medium",
  "avoidWhen": ["serious documentaries", "dense information", "cards requiring sustained reading"]
}
```

The current frame determines the angle. Sine and cosine place cards around a circle in horizontal position and depth. A full turn takes 10 seconds. Add image support and a card background before showing products. Avoid this effect for one image, long copy, or shots under four seconds.

## 4. Scene3D and Step

Import both from `remotion-bits` when available. Use direct Step children as camera targets in a common space. Set x, y, z and duration in frames per step. In the inspected implementation the move starts at the destination step's first frame. Allow room for transitionDuration and any intended hold. Prefer this for guided stops, not an uninterrupted fly-through. These are transformed planes, not reconstructed meshes.

## 5. StepResponsive

Import from `remotion-bits` inside Scene3D. Keep one persistent child outside the individual steps. For two steps try `steps={[{x: 0, scale: 1}, {x: 240, scale: 0.45}]}` on StepResponsive around a single element. Check the projected position: camera and subject transforms can compound. This changes presentation, not path topology.

## 6. DepthStage

Bundled [TSX template](../assets/DepthStage.tsx), not an npm dependency. Copy into the target Remotion source tree. Supply aligned, full-frame layers back to front, with transparent upper layers. See the [continuous camera example](camera.md). Use instead of stacking two independent camera rigs.

## Selection examples

- **Two-second formal slogan:** Choose StaggeredFadeUp or FadeIn. There are no cards to display, and rotation competes with the message.
- **Six premium products in five seconds:** The current carousel cannot accept images directly. Prefer a grouped six-image layout or adapt the component and test how long each product stays visible. A short StaggeredFadeUp title can support the shot. Avoid stacking complex backgrounds.
- **An 80-character technical explanation:** Avoid StaggeredFadeUp and Carousel3D. Use static typography or reveal sections to preserve reading time.

## Original project setup and checks

```bash
npx remotion-ui@latest init my-video
cd my-video
npm install --save-dev remotion-bits
npx remotion-ui@latest add staggered-fade-up
npx tsc --noEmit
npm run build
```

The original project passed type checking and bundling. `remotion-bits find` searches the catalog. `remotion-bits fetch` returns source and metadata. Neither writes the two adapted components into a new project. Verify the local files before importing them.
