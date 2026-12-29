import * as React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';

type Layer = {id: string; depth: number; content: React.ReactNode};
type Props = {
  layers: Layer[];
  frames: number;
  panX?: number;
  panY?: number;
  push?: number;
};

// Pan is a fraction of the viewport; depth 1 is the nearest plane.
export function layerTransform(frame: number, frames: number, depth: number,
  panX: number, panY: number, push: number) {
  if (![frame, frames, depth, panX, panY, push].every(Number.isFinite) ||
      !Number.isInteger(frames) || frames < 2 || depth < 0 || depth > 1 || push < 0) {
    throw new RangeError('Expected frames >= 2, depth in [0,1] and nonnegative push');
  }
  const t = Math.max(0, Math.min(1, frame / (frames - 1)));
  const u = t * t * (3 - 2 * t);
  const weight = 0.25 + depth * 0.75;
  const offset = (0.5 - u) * weight;
  // Reserve enough overscan at both extremes before adding the dolly.
  const scale = 1 + weight * (Math.max(Math.abs(panX), Math.abs(panY)) + push * u);
  return {x: panX * offset, y: panY * offset, scale};
}

export function DepthStage({layers, frames, panX = 0.08, panY = 0, push = 0.1}: Props) {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return <AbsoluteFill style={{overflow: 'hidden'}}>
    {layers.map(({id, depth, content}) => {
      const {x, y, scale} = layerTransform(frame, frames, depth, panX, panY, push);
      return <AbsoluteFill key={id} style={{
        transform: 'translate(' + x * width + 'px,' + y * height + 'px) scale(' + scale + ')',
      }}>{content}</AbsoluteFill>;
    })}
  </AbsoluteFill>;
}
