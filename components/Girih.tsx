import { View } from 'react-native';
import Svg, { Rect } from 'react-native-svg';

/**
 * The single Central Asian motif of the design system: an 8-point girih star
 * made of two overlapping squares, one rotated 45°, drawn with a thin stroke.
 */
export function GirihStar({
  size,
  color,
  strokeWidth = 1.4,
  opacity = 1,
}: {
  size: number;
  color: string;
  strokeWidth?: number;
  opacity?: number;
}) {
  const c = size / 2;
  // The rotated square's corners reach r * sqrt(2) from center; keep them inside the canvas.
  const r = (size / 2 - strokeWidth) / Math.SQRT2;
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} opacity={opacity}>
      <Rect x={c - r} y={c - r} width={2 * r} height={2 * r} stroke={color} strokeWidth={strokeWidth} fill="none" />
      <Rect
        x={c - r}
        y={c - r}
        width={2 * r}
        height={2 * r}
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        transform={`rotate(45 ${c} ${c})`}
      />
    </Svg>
  );
}

/** Divider: line · diamond · diamond · diamond · line. */
export function DiamondDivider({
  width,
  color,
  opacity = 1,
}: {
  width: number;
  color: string;
  opacity?: number;
}) {
  const h = 14;
  const c = h / 2;
  const d = 3.4; // diamond half-diagonal
  const gap = 12;
  const mid = width / 2;
  const diamonds = [mid - gap - 2 * d, mid, mid + gap + 2 * d];
  const lineEnd = diamonds[0] - d - 8;
  const lineStart = diamonds[2] + d + 8;
  return (
    <Svg width={width} height={h} viewBox={`0 0 ${width} ${h}`} opacity={opacity}>
      <Rect x={0} y={c - 0.6} width={Math.max(lineEnd, 0)} height={1.2} fill={color} />
      {diamonds.map((x) => (
        <Rect
          key={x}
          x={x - d}
          y={c - d}
          width={2 * d}
          height={2 * d}
          stroke={color}
          strokeWidth={1.2}
          fill="none"
          transform={`rotate(45 ${x} ${c})`}
        />
      ))}
      <Rect x={lineStart} y={c - 0.6} width={Math.max(width - lineStart, 0)} height={1.2} fill={color} />
    </Svg>
  );
}

/**
 * Generated chapter art: one of three girih-based patterns drawn in the
 * topic's colors. Serves as the chapter's "image" (the design system uses
 * no raster assets).
 */
export function ChapterArt({
  pattern,
  size,
  deep,
  tint,
  radius = 14,
}: {
  pattern: number;
  size: number;
  deep: string;
  tint: string;
  radius?: number;
}) {
  const p = ((pattern % 3) + 3) % 3;
  const c = size / 2;
  return (
    <View style={{ width: size, height: size, borderRadius: radius, backgroundColor: tint, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      {p === 0 && <GirihStar size={size * 0.62} color={deep} strokeWidth={1.4} />}
      {p === 1 && (
        <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {[-1, 0, 1].flatMap((row) =>
            [-1, 0, 1].map((col) => {
              const x = c + col * size * 0.27;
              const y = c + row * size * 0.27;
              const d = size * 0.09;
              return (
                <Rect
                  key={`${row}:${col}`}
                  x={x - d}
                  y={y - d}
                  width={2 * d}
                  height={2 * d}
                  stroke={deep}
                  strokeWidth={1.3}
                  fill="none"
                  transform={`rotate(45 ${x} ${y})`}
                />
              );
            }),
          )}
        </Svg>
      )}
      {p === 2 && (
        <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {[0.36, 0.25, 0.14].map((f, i) => {
            const r = size * f;
            return (
              <Rect
                key={f}
                x={c - r}
                y={c - r}
                width={2 * r}
                height={2 * r}
                stroke={deep}
                strokeWidth={1.3}
                fill="none"
                transform={i % 2 === 1 ? `rotate(45 ${c} ${c})` : undefined}
              />
            );
          })}
        </Svg>
      )}
    </View>
  );
}

/** Saved empty-state art: a large star flanked by two faint small ones. */
export function EmptyStars({ color }: { color: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 18 }}>
      <GirihStar size={28} color={color} opacity={0.45} />
      <GirihStar size={64} color={color} />
      <GirihStar size={28} color={color} opacity={0.45} />
    </View>
  );
}
