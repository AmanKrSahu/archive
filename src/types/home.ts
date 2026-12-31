export interface PhilosophyPillar {
  name: string;
  detail: string;
}

export interface TechMeta {
  layer: string;
  note: string;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  colorIdx: number;
  accent: boolean;
  history: Array<{ x: number; y: number }>;
}
