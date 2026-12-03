import React from 'react';
import Svg, { Path, Rect, Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

type Props = { width?: number };

// Escudo verde com cadeado branco (ícone dos ecrãs de criar/confirmar senha)
export function ShieldLockIcon({ width = 64 }: Props) {
  const height = (width * 70) / 60;
  return (
    <Svg width={width} height={height} viewBox="0 0 60 70">
      <Defs>
        <LinearGradient id="shield" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#35B84F" />
          <Stop offset="1" stopColor="#0C7A33" />
        </LinearGradient>
      </Defs>
      <Path
        d="M30 2 L54 11 V34 C54 51 43 62 30 68 C17 62 6 51 6 34 V11 Z"
        fill="url(#shield)"
      />
      <Path
        d="M24 31 V26 a6 6 0 0 1 12 0 V31"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <Rect x={19} y={30} width={22} height={17} rx={3.5} fill="#FFFFFF" />
      <Circle cx={30} cy={37.5} r={2.4} fill="#0C7A33" />
      <Rect x={29} y={38} width={2} height={5} rx={1} fill="#0C7A33" />
    </Svg>
  );
}