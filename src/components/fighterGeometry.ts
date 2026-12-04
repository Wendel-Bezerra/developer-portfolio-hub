export const FIGHTER_VIEWBOX_W = 200;
export const SHOULDER = "94 106";
export const ELBOW = "54 106";
export const HIPS = "117 172";
export const GLOVE_TIP = { x: -5, y: 106 };

export const POSES = {
  guard: { upper: -55, fore: 133 },
  windUp: { upper: -62, fore: 142 },
  jab: { upper: 0, fore: 0 },
  victory: { upper: 75, fore: 0 },
  ko: { upper: -100, fore: 20 },
} as const;
