export interface ButterflySpecies {
  name: string;
  wingColor1: string;
  wingColor2: string;
  wingColor3: string;
  bodyColor: string;
  wingSpan: number;
  wingPattern: 'monarch' | 'swallowtail' | 'morpho' | 'painted' | 'admiral';
  speed: number;
}

export interface ButterflyState {
  id: number;
  species: ButterflySpecies;
  x: number;
  y: number;
  vx: number;
  vy: number;
  wingPhase: number;
  wingSpeed: number;
  angle: number;
  scale: number;
  targetX: number;
  targetY: number;
  state: 'flying' | 'landing' | 'resting' | 'taking-off';
  restTimer: number;
  landingFlower: number | null;
  wobble: number;
  wobbleSpeed: number;
}

export interface FlowerState {
  id: number;
  x: number;
  y: number;
  type: 'daisy' | 'tulip' | 'rose' | 'sunflower' | 'lavender';
  color: string;
  petalColor: string;
  size: number;
  stemHeight: number;
  swayPhase: number;
  swayAmount: number;
}

export interface BreezeState {
  strength: number;
  direction: number;
  gustTimer: number;
  particles: BreezeParticle[];
}

export interface BreezeParticle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
}
