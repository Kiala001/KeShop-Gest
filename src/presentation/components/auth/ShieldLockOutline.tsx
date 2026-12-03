import React from 'react';
import Svg, { Path, Rect, Circle } from 'react-native-svg';

type Props = { width?: number };

// Escudo com contorno verde-lima e cadeado (tela "Aplicação Bloqueada")
export function ShieldLockOutline({ width = 100 }: Props) {
  const height = (width * 110) / 100;
  const LIME = '#B8F03A';
  return (
    <Svg width={width} height={height} viewBox="0 0 100 110">
      <Path
        d="M50 4 L90 18 V52 C90 80 72 98 50 106 C28 98 10 80 10 52 V18 Z"
        fill="rgba(184,240,58,0.08)"
        stroke={LIME}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <Path
        d="M41 51 V44 a9 9 0 0 1 18 0 V51"
        fill="none"
        stroke={LIME}
        strokeWidth={4}
        strokeLinecap="round"
      />
      <Rect x={34} y={49} width={32} height={26} rx={5} fill={LIME} />
      <Circle cx={50} cy={60} r={3.5} fill="#0B3D1D" />
      <Rect x={48.5} y={61} width={3} height={8} rx={1.5} fill="#0B3D1D" />
    </Svg>
  );
}