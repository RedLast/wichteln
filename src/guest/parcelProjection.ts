/** Orthographic projection in the 480 × 380 artwork. A face is a local
 * rectangle, so the trim, print and ribbon all turn together. Both adjoining
 * faces share a projected corner rather than drifting apart when dragged. */
export function projectParcel(pan: number, pitch: number) {
  const yaw = .345 + .29 * Math.max(-1, Math.min(1, pan));
  const tilt = .166 + .066 * Math.max(-1, Math.min(1, pitch));
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const matrix = (...values: number[]) => 'matrix(' + values.map(n => +n.toFixed(5)).join(' ') + ')';
  function faces(w: number, depth: number, y: number) {
    const x0 = 240 - c * w / 2 - s * depth / 2;
    const y0 = y + (c * depth / 2 - s * w / 2) * tilt;
    return {
      front: matrix(c, s*tilt, 0, 1, x0, y0),
      right: matrix(s, -c*tilt, 0, 1, x0 + c*w, y0 + s*tilt*w),
      top: matrix(c, s*tilt, s, -c*tilt, x0, y0),
    };
  }
  return { box: faces(174, 124, 164), lid: faces(188, 138, 132) };
}

export function bindParcel(scene: HTMLElement) {
  const group = (name: string) => scene.querySelector<SVGGElement>('.' + name)!;
  const surfaces = (name: string) => {
    const front = group(name + '-front'), side = group(name + '-side'), top = group(name + '-top');
    return (faces: ReturnType<typeof projectParcel>['box']) => {
      front.setAttribute('transform', faces.front);
      side.setAttribute('transform', faces.right);
      top.setAttribute('transform', faces.top);
    };
  };
  const box = surfaces('box'), lid = surfaces('lid');
  return (x: number, y: number) => {
    const shape = projectParcel(x, y);
    box(shape.box);
    lid(shape.lid);
  };
}
