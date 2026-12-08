/** Bar anchored at x with a rounded data end (square at the baseline). */
export function barPath(x: number, y: number, width: number, height: number, radius = 4): string {
  const r = Math.min(radius, width, height / 2);
  return `M${x},${y}h${width - r}q${r},0 ${r},${r}v${height - 2 * r}q0,${r} ${-r},${r}h${-(width - r)}z`;
}
