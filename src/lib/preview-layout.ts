export function previewPlacement(
  gem: { crop?: number[]; bounds?: number[] },
  frame: { crop?: number[]; bounds?: number[] },
) {
  const gc = gem.crop,
    gb = gem.bounds,
    fc = frame.crop,
    fb = frame.bounds;
  if (!gc || !gb || !fc || !fb || gb[2] <= 0 || gb[3] <= 0)
    return { gem: [0, 0, 512, 512], frame: [0, 0, 512, 512] };
  const scale = Math.max(fb[2] / gb[2], fb[3] / gb[3]) * 1.04;
  return {
    gem: [
      fb[0] + (gc[0] - gb[0]) * scale,
      fb[1] + (gc[1] - gb[1]) * scale,
      gc[2] * scale,
      gc[3] * scale,
    ],
    frame: fc,
  };
}
export const previewStyle = (box: number[]) =>
  `left:${(box[0] / 512) * 100}%;top:${(box[1] / 512) * 100}%;width:${(box[2] / 512) * 100}%;height:${(box[3] / 512) * 100}%`;
