import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';

interface IconProps {
  size?: number;
  color: string;
  strokeWidth?: number;
}

const defaults = { size: 22, strokeWidth: 1.8 };

/** Card-stack (feed/library tab). */
export function StackIcon({ size = defaults.size, color, strokeWidth = defaults.strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={4.5} y={7} width={15} height={12.5} rx={2.5} stroke={color} strokeWidth={strokeWidth} />
      <Path d="M7.5 4.2h9" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

/** 2x2 grid (topics tab). */
export function GridIcon({ size = defaults.size, color, strokeWidth = defaults.strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={4} y={4} width={7} height={7} rx={2} stroke={color} strokeWidth={strokeWidth} />
      <Rect x={13} y={4} width={7} height={7} rx={2} stroke={color} strokeWidth={strokeWidth} />
      <Rect x={4} y={13} width={7} height={7} rx={2} stroke={color} strokeWidth={strokeWidth} />
      <Rect x={13} y={13} width={7} height={7} rx={2} stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

export function BookmarkIcon({
  size = defaults.size,
  color,
  strokeWidth = defaults.strokeWidth,
  filled = false,
}: IconProps & { filled?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M7 5.4C7 4.63 7.63 4 8.4 4h7.2c.77 0 1.4.63 1.4 1.4V20l-5-3.4L7 20V5.4z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        fill={filled ? color : 'none'}
      />
    </Svg>
  );
}

export function PersonIcon({ size = defaults.size, color, strokeWidth = defaults.strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={8} r={3.4} stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M5.5 19.5c1.2-3.3 3.6-5 6.5-5s5.3 1.7 6.5 5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function ChevronUpIcon({ size = defaults.size, color, strokeWidth = defaults.strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M6 14.5l6-6 6 6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function ChevronRightIcon({ size = defaults.size, color, strokeWidth = defaults.strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M9.5 6l6 6-6 6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function ChevronLeftIcon({ size = defaults.size, color, strokeWidth = defaults.strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M14.5 6l-6 6 6 6" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function CheckIcon({ size = defaults.size, color, strokeWidth = defaults.strokeWidth }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M5 12.5l4.5 4.5L19 7.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

/** Small line used in the divider rows. */
export function HairlineIcon({ width, color }: { width: number; color: string }) {
  return (
    <Svg width={width} height={2} viewBox={`0 0 ${width} 2`}>
      <Line x1={0} y1={1} x2={width} y2={1} stroke={color} strokeWidth={1.2} />
    </Svg>
  );
}
