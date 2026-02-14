import { useRef, useEffect, useCallback } from 'react';
import type { ButterflyState, ButterflySpecies, FlowerState, BreezeParticle } from './types';

const SPECIES: ButterflySpecies[] = [
  { name: 'Monarch', wingColor1: '#FF8C00', wingColor2: '#FF6600', wingColor3: '#1a1a1a', bodyColor: '#1a1a1a', wingSpan: 38, wingPattern: 'monarch', speed: 1.2 },
  { name: 'Blue Morpho', wingColor1: '#0066FF', wingColor2: '#0044CC', wingColor3: '#00BFFF', bodyColor: '#222', wingSpan: 42, wingPattern: 'morpho', speed: 1.0 },
  { name: 'Swallowtail', wingColor1: '#FFD700', wingColor2: '#FFA500', wingColor3: '#000', bodyColor: '#111', wingSpan: 40, wingPattern: 'swallowtail', speed: 1.1 },
  { name: 'Painted Lady', wingColor1: '#E8734A', wingColor2: '#D4603C', wingColor3: '#FFF5E1', bodyColor: '#2a1a0a', wingSpan: 32, wingPattern: 'painted', speed: 1.3 },
  { name: 'Red Admiral', wingColor1: '#8B0000', wingColor2: '#FF4500', wingColor3: '#1a1a1a', bodyColor: '#0a0a0a', wingSpan: 35, wingPattern: 'admiral', speed: 1.15 },
];

const FLOWER_CONFIGS = [
  { type: 'daisy' as const, color: '#FFD700', petalColor: '#FFFFFF' },
  { type: 'tulip' as const, color: '#FF69B4', petalColor: '#FF1493' },
  { type: 'rose' as const, color: '#DC143C', petalColor: '#FF6B6B' },
  { type: 'sunflower' as const, color: '#8B4513', petalColor: '#FFD700' },
  { type: 'lavender' as const, color: '#9370DB', petalColor: '#E6E6FA' },
];

function createFlowers(w: number, h: number): FlowerState[] {
  const flowers: FlowerState[] = [];
  const groundY = h * 0.72;
  const count = Math.floor(w / 80) + 5;
  for (let i = 0; i < count; i++) {
    const config = FLOWER_CONFIGS[Math.floor(Math.random() * FLOWER_CONFIGS.length)];
    const size = 12 + Math.random() * 16;
    const stemHeight = 40 + Math.random() * 60;
    flowers.push({
      id: i,
      x: 30 + (i / count) * (w - 60) + (Math.random() - 0.5) * 50,
      y: groundY + Math.random() * (h * 0.15),
      type: config.type,
      color: config.color,
      petalColor: config.petalColor,
      size,
      stemHeight,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmount: 0.02 + Math.random() * 0.03,
    });
  }
  return flowers;
}

function createButterfly(id: number, w: number, h: number): ButterflyState {
  const species = SPECIES[Math.floor(Math.random() * SPECIES.length)];
  return {
    id,
    species,
    x: Math.random() * w,
    y: 50 + Math.random() * h * 0.5,
    vx: (Math.random() - 0.5) * 2,
    vy: (Math.random() - 0.5) * 1,
    wingPhase: Math.random() * Math.PI * 2,
    wingSpeed: 0.12 + Math.random() * 0.06,
    angle: 0,
    scale: 0.7 + Math.random() * 0.5,
    targetX: Math.random() * w,
    targetY: 50 + Math.random() * h * 0.5,
    state: 'flying',
    restTimer: 0,
    landingFlower: null,
    wobble: Math.random() * Math.PI * 2,
    wobbleSpeed: 0.02 + Math.random() * 0.02,
  };
}

function drawFlower(ctx: CanvasRenderingContext2D, flower: FlowerState, time: number, breezeStrength: number) {
  const sway = Math.sin(time * 0.001 + flower.swayPhase) * flower.swayAmount * (1 + breezeStrength * 3);
  
  ctx.save();
  ctx.translate(flower.x, flower.y);
  
  // Stem
  ctx.save();
  ctx.rotate(sway);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(Math.sin(sway) * 10, -flower.stemHeight * 0.5, Math.sin(sway) * 5, -flower.stemHeight);
  ctx.strokeStyle = '#228B22';
  ctx.lineWidth = 3;
  ctx.stroke();
  
  // Leaves
  const leafY = -flower.stemHeight * 0.4;
  ctx.save();
  ctx.translate(Math.sin(sway) * 7, leafY);
  ctx.rotate(0.3 + sway * 0.5);
  ctx.beginPath();
  ctx.ellipse(8, 0, 12, 5, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#32CD32';
  ctx.fill();
  ctx.restore();
  
  // Flower head
  const headX = Math.sin(sway) * 5;
  const headY = -flower.stemHeight;
  ctx.save();
  ctx.translate(headX, headY);
  ctx.rotate(sway * 0.3);
  
  const s = flower.size;
  
  if (flower.type === 'daisy') {
    for (let i = 0; i < 10; i++) {
      ctx.save();
      ctx.rotate((i / 10) * Math.PI * 2);
      ctx.beginPath();
      ctx.ellipse(s * 0.5, 0, s * 0.45, s * 0.15, 0, 0, Math.PI * 2);
      ctx.fillStyle = flower.petalColor;
      ctx.fill();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.25, 0, Math.PI * 2);
    ctx.fillStyle = flower.color;
    ctx.fill();
  } else if (flower.type === 'tulip') {
    for (let i = -1; i <= 1; i++) {
      ctx.save();
      ctx.rotate(i * 0.3);
      ctx.beginPath();
      ctx.ellipse(0, -s * 0.15, s * 0.3, s * 0.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = i === 0 ? flower.petalColor : flower.color;
      ctx.globalAlpha = 0.9;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.restore();
    }
  } else if (flower.type === 'rose') {
    for (let layer = 3; layer >= 0; layer--) {
      for (let i = 0; i < 5 + layer; i++) {
        ctx.save();
        ctx.rotate((i / (5 + layer)) * Math.PI * 2 + layer * 0.3);
        ctx.beginPath();
        ctx.ellipse(s * 0.15 * (layer + 1) * 0.3, 0, s * 0.2, s * 0.12, 0, 0, Math.PI * 2);
        const r = parseInt(flower.petalColor.slice(1, 3), 16);
        const g = parseInt(flower.petalColor.slice(3, 5), 16);
        const b = parseInt(flower.petalColor.slice(5, 7), 16);
        ctx.fillStyle = `rgb(${Math.max(0, r - layer * 30)}, ${Math.max(0, g - layer * 15)}, ${Math.max(0, b - layer * 15)})`;
        ctx.fill();
        ctx.restore();
      }
    }
  } else if (flower.type === 'sunflower') {
    for (let i = 0; i < 14; i++) {
      ctx.save();
      ctx.rotate((i / 14) * Math.PI * 2);
      ctx.beginPath();
      ctx.ellipse(s * 0.6, 0, s * 0.4, s * 0.12, 0, 0, Math.PI * 2);
      ctx.fillStyle = flower.petalColor;
      ctx.fill();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.35, 0, Math.PI * 2);
    ctx.fillStyle = flower.color;
    ctx.fill();
    // seeds pattern
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const r = s * 0.15;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = '#654321';
      ctx.fill();
    }
  } else if (flower.type === 'lavender') {
    for (let j = 0; j < 6; j++) {
      const ly = -j * s * 0.2;
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.arc(i * s * 0.15, ly, s * 0.12, 0, Math.PI * 2);
        ctx.fillStyle = j % 2 === 0 ? flower.color : flower.petalColor;
        ctx.globalAlpha = 0.8;
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
  }
  
  ctx.restore();
  ctx.restore();
  ctx.restore();
}

function drawButterfly(ctx: CanvasRenderingContext2D, bf: ButterflyState, time: number, breezeStrength: number) {
  const { species } = bf;
  const wingFlap = bf.state === 'resting' 
    ? Math.sin(time * 0.002) * 0.1 + 0.85
    : Math.sin(bf.wingPhase) * 0.7 + 0.3;
  
  const breezeWobble = Math.sin(time * 0.003 + bf.wobble) * breezeStrength * 5;
  
  ctx.save();
  ctx.translate(bf.x, bf.y);
  ctx.scale(bf.scale, bf.scale);
  
  const flyAngle = bf.state === 'flying' ? Math.atan2(bf.vy, bf.vx) * 0.15 : 0;
  ctx.rotate(flyAngle + breezeWobble * 0.02);
  
  // Shadow
  if (bf.state === 'flying') {
    ctx.save();
    ctx.globalAlpha = 0.1;
    ctx.beginPath();
    ctx.ellipse(3, 8, species.wingSpan * 0.4, 4, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#000';
    ctx.fill();
    ctx.restore();
  }
  
  const drawWing = (side: number) => {
    const flapScale = wingFlap;
    ctx.save();
    ctx.scale(side, 1);
    ctx.scale(flapScale, 1);
    
    // Upper wing
    ctx.beginPath();
    if (species.wingPattern === 'monarch') {
      ctx.moveTo(0, -2);
      ctx.bezierCurveTo(species.wingSpan * 0.4, -species.wingSpan * 0.7, species.wingSpan * 0.9, -species.wingSpan * 0.5, species.wingSpan * 0.3, species.wingSpan * 0.1);
      ctx.closePath();
      const grad = ctx.createRadialGradient(species.wingSpan * 0.3, -species.wingSpan * 0.2, 0, species.wingSpan * 0.3, -species.wingSpan * 0.2, species.wingSpan * 0.6);
      grad.addColorStop(0, species.wingColor1);
      grad.addColorStop(0.7, species.wingColor2);
      grad.addColorStop(1, species.wingColor3);
      ctx.fillStyle = grad;
      ctx.fill();
      // Veins
      ctx.strokeStyle = species.wingColor3;
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.lineTo(species.wingSpan * 0.5, -species.wingSpan * 0.4);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.lineTo(species.wingSpan * 0.7, -species.wingSpan * 0.2);
      ctx.stroke();
      // White spots
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.arc(species.wingSpan * 0.6 + i * 3, -species.wingSpan * 0.35 + i * 5, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (species.wingPattern === 'morpho') {
      ctx.moveTo(0, -2);
      ctx.bezierCurveTo(species.wingSpan * 0.3, -species.wingSpan * 0.8, species.wingSpan * 1.0, -species.wingSpan * 0.4, species.wingSpan * 0.25, species.wingSpan * 0.15);
      ctx.closePath();
      const grad = ctx.createRadialGradient(species.wingSpan * 0.35, -species.wingSpan * 0.2, 0, species.wingSpan * 0.35, -species.wingSpan * 0.2, species.wingSpan * 0.7);
      grad.addColorStop(0, species.wingColor3);
      grad.addColorStop(0.3, species.wingColor1);
      grad.addColorStop(0.8, species.wingColor2);
      grad.addColorStop(1, '#001133');
      ctx.fillStyle = grad;
      ctx.fill();
      // Iridescent shimmer
      ctx.globalAlpha = 0.2 + Math.sin(time * 0.005) * 0.1;
      ctx.fillStyle = '#88FFFF';
      ctx.fill();
      ctx.globalAlpha = 1;
    } else if (species.wingPattern === 'swallowtail') {
      ctx.moveTo(0, -2);
      ctx.bezierCurveTo(species.wingSpan * 0.35, -species.wingSpan * 0.75, species.wingSpan * 0.85, -species.wingSpan * 0.45, species.wingSpan * 0.2, species.wingSpan * 0.2);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, -species.wingSpan * 0.5, species.wingSpan * 0.5, 0);
      grad.addColorStop(0, species.wingColor3);
      grad.addColorStop(0.4, species.wingColor1);
      grad.addColorStop(1, species.wingColor2);
      ctx.fillStyle = grad;
      ctx.fill();
      // Tiger stripes
      ctx.strokeStyle = species.wingColor3;
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(species.wingSpan * 0.15 + i * 8, -species.wingSpan * 0.5 + i * 4);
        ctx.lineTo(species.wingSpan * 0.1 + i * 10, -species.wingSpan * 0.1 + i * 2);
        ctx.stroke();
      }
    } else if (species.wingPattern === 'painted') {
      ctx.moveTo(0, -2);
      ctx.bezierCurveTo(species.wingSpan * 0.4, -species.wingSpan * 0.65, species.wingSpan * 0.8, -species.wingSpan * 0.4, species.wingSpan * 0.25, species.wingSpan * 0.12);
      ctx.closePath();
      const grad = ctx.createRadialGradient(species.wingSpan * 0.3, -species.wingSpan * 0.2, 2, species.wingSpan * 0.3, -species.wingSpan * 0.2, species.wingSpan * 0.5);
      grad.addColorStop(0, species.wingColor1);
      grad.addColorStop(0.6, species.wingColor2);
      grad.addColorStop(1, species.wingColor3);
      ctx.fillStyle = grad;
      ctx.fill();
      // spots
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.beginPath();
      ctx.arc(species.wingSpan * 0.5, -species.wingSpan * 0.25, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(species.wingSpan * 0.35, -species.wingSpan * 0.4, 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // admiral
      ctx.moveTo(0, -2);
      ctx.bezierCurveTo(species.wingSpan * 0.38, -species.wingSpan * 0.7, species.wingSpan * 0.88, -species.wingSpan * 0.42, species.wingSpan * 0.22, species.wingSpan * 0.14);
      ctx.closePath();
      ctx.fillStyle = species.wingColor3;
      ctx.fill();
      // Red band
      ctx.beginPath();
      ctx.moveTo(species.wingSpan * 0.15, -species.wingSpan * 0.15);
      ctx.lineTo(species.wingSpan * 0.65, -species.wingSpan * 0.35);
      ctx.lineTo(species.wingSpan * 0.6, -species.wingSpan * 0.2);
      ctx.lineTo(species.wingSpan * 0.1, 0);
      ctx.closePath();
      ctx.fillStyle = species.wingColor2;
      ctx.fill();
      // White spots on tip
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(species.wingSpan * 0.55, -species.wingSpan * 0.45, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(species.wingSpan * 0.65, -species.wingSpan * 0.35, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Lower wing
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.bezierCurveTo(species.wingSpan * 0.5, species.wingSpan * 0.1, species.wingSpan * 0.7, species.wingSpan * 0.5, species.wingSpan * 0.05, species.wingSpan * 0.55);
    ctx.closePath();
    const lowerGrad = ctx.createRadialGradient(species.wingSpan * 0.2, species.wingSpan * 0.25, 0, species.wingSpan * 0.2, species.wingSpan * 0.25, species.wingSpan * 0.4);
    lowerGrad.addColorStop(0, species.wingColor1);
    lowerGrad.addColorStop(1, species.wingColor2);
    ctx.fillStyle = lowerGrad;
    ctx.fill();
    
    // Wing border
    ctx.strokeStyle = species.wingColor3;
    ctx.lineWidth = 0.5;
    ctx.stroke();
    
    ctx.restore();
  };
  
  // Draw wings
  drawWing(-1);
  drawWing(1);
  
  // Body
  ctx.beginPath();
  ctx.ellipse(0, 0, 2.5, 10, 0, 0, Math.PI * 2);
  ctx.fillStyle = species.bodyColor;
  ctx.fill();
  
  // Head
  ctx.beginPath();
  ctx.arc(0, -10, 3, 0, Math.PI * 2);
  ctx.fillStyle = species.bodyColor;
  ctx.fill();
  
  // Antennae
  ctx.strokeStyle = species.bodyColor;
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(-1, -12);
  ctx.quadraticCurveTo(-6, -20 + Math.sin(time * 0.004) * 2, -8, -22);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(1, -12);
  ctx.quadraticCurveTo(6, -20 + Math.sin(time * 0.004 + 1) * 2, 8, -22);
  ctx.stroke();
  
  // Antenna tips
  ctx.beginPath();
  ctx.arc(-8, -22, 1.2, 0, Math.PI * 2);
  ctx.fillStyle = species.bodyColor;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(8, -22, 1.2, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.restore();
}

function drawGround(ctx: CanvasRenderingContext2D, w: number, h: number, time: number, breezeStrength: number) {
  const groundY = h * 0.72;
  
  // Sky gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, groundY);
  skyGrad.addColorStop(0, '#87CEEB');
  skyGrad.addColorStop(0.5, '#B0E0E6');
  skyGrad.addColorStop(1, '#E0F0FF');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, groundY);
  
  // Distant hills
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  for (let x = 0; x <= w; x += 10) {
    const hilly = groundY - 40 - Math.sin(x * 0.005) * 25 - Math.sin(x * 0.012) * 15;
    ctx.lineTo(x, hilly);
  }
  ctx.lineTo(w, groundY);
  ctx.closePath();
  const hillGrad = ctx.createLinearGradient(0, groundY - 80, 0, groundY);
  hillGrad.addColorStop(0, '#7CBA6D');
  hillGrad.addColorStop(1, '#5DAF4B');
  ctx.fillStyle = hillGrad;
  ctx.fill();
  
  // Ground
  const groundGrad = ctx.createLinearGradient(0, groundY, 0, h);
  groundGrad.addColorStop(0, '#4CAF50');
  groundGrad.addColorStop(0.3, '#45A049');
  groundGrad.addColorStop(1, '#3D8B40');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, groundY, w, h - groundY);
  
  // Grass blades
  ctx.strokeStyle = '#3D8B40';
  ctx.lineWidth = 1.5;
  for (let x = 0; x < w; x += 8) {
    const grassSway = Math.sin(time * 0.002 + x * 0.05) * (3 + breezeStrength * 8);
    const grassH = 8 + Math.random() * 12;
    ctx.beginPath();
    ctx.moveTo(x, groundY + 2);
    ctx.quadraticCurveTo(x + grassSway, groundY - grassH * 0.5, x + grassSway * 1.5, groundY - grassH);
    ctx.strokeStyle = `hsl(${110 + Math.random() * 20}, ${50 + Math.random() * 20}%, ${30 + Math.random() * 15}%)`;
    ctx.stroke();
  }
}

function drawClouds(ctx: CanvasRenderingContext2D, w: number, time: number, breezeStrength: number) {
  const clouds = [
    { x: 100, y: 60, s: 1.0 },
    { x: 350, y: 40, s: 1.3 },
    { x: 600, y: 70, s: 0.8 },
    { x: 850, y: 50, s: 1.1 },
    { x: 1100, y: 80, s: 0.9 },
  ];
  
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  for (const cloud of clouds) {
    const cx = ((cloud.x + time * 0.01 * (1 + breezeStrength * 2)) % (w + 200)) - 100;
    ctx.save();
    ctx.translate(cx, cloud.y);
    ctx.scale(cloud.s, cloud.s);
    ctx.beginPath();
    ctx.arc(0, 0, 30, 0, Math.PI * 2);
    ctx.arc(30, -5, 25, 0, Math.PI * 2);
    ctx.arc(-25, 5, 20, 0, Math.PI * 2);
    ctx.arc(15, 10, 22, 0, Math.PI * 2);
    ctx.arc(-10, -8, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function drawSun(ctx: CanvasRenderingContext2D, time: number) {
  const sunX = 80;
  const sunY = 70;
  
  // Glow
  const glowGrad = ctx.createRadialGradient(sunX, sunY, 20, sunX, sunY, 80);
  glowGrad.addColorStop(0, 'rgba(255, 255, 200, 0.4)');
  glowGrad.addColorStop(1, 'rgba(255, 255, 200, 0)');
  ctx.fillStyle = glowGrad;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 80, 0, Math.PI * 2);
  ctx.fill();
  
  // Sun rays
  ctx.save();
  ctx.translate(sunX, sunY);
  ctx.rotate(time * 0.0003);
  for (let i = 0; i < 12; i++) {
    ctx.save();
    ctx.rotate((i / 12) * Math.PI * 2);
    ctx.beginPath();
    ctx.moveTo(28, -3);
    ctx.lineTo(45 + Math.sin(time * 0.003 + i) * 5, 0);
    ctx.lineTo(28, 3);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 220, 100, 0.5)';
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  
  // Sun
  const sunGrad = ctx.createRadialGradient(sunX - 5, sunY - 5, 0, sunX, sunY, 25);
  sunGrad.addColorStop(0, '#FFF8DC');
  sunGrad.addColorStop(0.7, '#FFD700');
  sunGrad.addColorStop(1, '#FFA500');
  ctx.beginPath();
  ctx.arc(sunX, sunY, 25, 0, Math.PI * 2);
  ctx.fillStyle = sunGrad;
  ctx.fill();
}

function drawBreezeParticles(ctx: CanvasRenderingContext2D, particles: BreezeParticle[]) {
  for (const p of particles) {
    ctx.save();
    ctx.globalAlpha = p.opacity;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, p.size * 2, p.size * 0.5, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export function ButterflyScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const stateRef = useRef<{
    butterflies: ButterflyState[];
    flowers: FlowerState[];
    breezeStrength: number;
    breezeDir: number;
    gustTimer: number;
    particles: BreezeParticle[];
    initialized: boolean;
    w: number;
    h: number;
  }>({
    butterflies: [],
    flowers: [],
    breezeStrength: 0.2,
    breezeDir: 1,
    gustTimer: 0,
    particles: [],
    initialized: false,
    w: 0,
    h: 0,
  });

  const init = useCallback((w: number, h: number) => {
    const st = stateRef.current;
    st.w = w;
    st.h = h;
    st.flowers = createFlowers(w, h);
    st.butterflies = [];
    const count = Math.max(5, Math.floor(w / 150));
    for (let i = 0; i < count; i++) {
      st.butterflies.push(createButterfly(i, w, h));
    }
    st.particles = [];
    st.initialized = true;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      init(rect.width, rect.height);
    };
    
    resize();
    window.addEventListener('resize', resize);
    
    const animate = (time: number) => {
      const st = stateRef.current;
      if (!st.initialized) {
        animRef.current = requestAnimationFrame(animate);
        return;
      }
      
      const { w, h } = st;
      const dt = 1;
      
      // Update breeze
      st.gustTimer -= dt;
      if (st.gustTimer <= 0) {
        st.breezeStrength = 0.1 + Math.random() * 0.5;
        st.breezeDir = Math.random() > 0.3 ? 1 : -1;
        st.gustTimer = 120 + Math.random() * 300;
      }
      const targetBreeze = st.breezeStrength;
      st.breezeStrength += (targetBreeze - st.breezeStrength) * 0.01;
      
      // Update particles
      if (Math.random() < st.breezeStrength * 0.3) {
        st.particles.push({
          x: st.breezeDir > 0 ? -10 : w + 10,
          y: Math.random() * h * 0.7,
          size: 1 + Math.random() * 2,
          opacity: 0.1 + Math.random() * 0.2,
          speed: 1 + Math.random() * 2 + st.breezeStrength * 3,
        });
      }
      st.particles = st.particles.filter(p => {
        p.x += p.speed * st.breezeDir;
        p.y += Math.sin(time * 0.005 + p.x * 0.01) * 0.5;
        p.opacity -= 0.001;
        return p.opacity > 0 && p.x > -20 && p.x < w + 20;
      });
      
      // Update butterflies
      for (const bf of st.butterflies) {
        bf.wingPhase += bf.wingSpeed;
        bf.wobble += bf.wobbleSpeed;
        
        if (bf.state === 'flying') {
          // Move toward target
          const dx = bf.targetX - bf.x;
          const dy = bf.targetY - bf.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 20) {
            // Pick new target - sometimes a flower
            if (Math.random() < 0.3 && st.flowers.length > 0) {
              const flower = st.flowers[Math.floor(Math.random() * st.flowers.length)];
              bf.targetX = flower.x;
              bf.targetY = flower.y - flower.stemHeight - 5;
              bf.landingFlower = flower.id;
              bf.state = 'landing';
            } else {
              bf.targetX = 50 + Math.random() * (w - 100);
              bf.targetY = 30 + Math.random() * (h * 0.55);
            }
          }
          
          // Steering
          const speed = bf.species.speed;
          bf.vx += (dx / Math.max(dist, 1)) * 0.08 * speed;
          bf.vy += (dy / Math.max(dist, 1)) * 0.06 * speed;
          
          // Breeze effect
          bf.vx += st.breezeDir * st.breezeStrength * 0.03;
          
          // Wobble
          bf.vx += Math.sin(bf.wobble) * 0.15;
          bf.vy += Math.cos(bf.wobble * 1.3) * 0.1;
          
          // Damping
          bf.vx *= 0.96;
          bf.vy *= 0.96;
          
          // Speed limit
          const v = Math.sqrt(bf.vx * bf.vx + bf.vy * bf.vy);
          if (v > 2.5 * speed) {
            bf.vx = (bf.vx / v) * 2.5 * speed;
            bf.vy = (bf.vy / v) * 2.5 * speed;
          }
          
          bf.x += bf.vx;
          bf.y += bf.vy;
          
          // Boundaries
          if (bf.x < 10) { bf.x = 10; bf.vx = Math.abs(bf.vx); }
          if (bf.x > w - 10) { bf.x = w - 10; bf.vx = -Math.abs(bf.vx); }
          if (bf.y < 10) { bf.y = 10; bf.vy = Math.abs(bf.vy); }
          if (bf.y > h * 0.65) { bf.y = h * 0.65; bf.vy = -Math.abs(bf.vy); }
          
        } else if (bf.state === 'landing') {
          const dx = bf.targetX - bf.x;
          const dy = bf.targetY - bf.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          bf.vx = dx * 0.05;
          bf.vy = dy * 0.05;
          bf.x += bf.vx;
          bf.y += bf.vy;
          
          // Slow wing flap when landing
          bf.wingSpeed = Math.max(0.03, bf.wingSpeed - 0.001);
          
          if (dist < 5) {
            bf.state = 'resting';
            bf.restTimer = 100 + Math.random() * 250;
            bf.x = bf.targetX;
            bf.y = bf.targetY;
            bf.vx = 0;
            bf.vy = 0;
          }
        } else if (bf.state === 'resting') {
          bf.restTimer -= dt;
          // Gentle sway with flower
          if (bf.landingFlower !== null) {
            const flower = st.flowers.find(f => f.id === bf.landingFlower);
            if (flower) {
              const sway = Math.sin(time * 0.001 + flower.swayPhase) * flower.swayAmount * (1 + st.breezeStrength * 3);
              bf.x = flower.x + Math.sin(sway) * 5;
              bf.y = flower.y - flower.stemHeight - 5;
            }
          }
          if (bf.restTimer <= 0) {
            bf.state = 'taking-off';
            bf.wingSpeed = 0.12 + Math.random() * 0.06;
          }
        } else if (bf.state === 'taking-off') {
          bf.vy = -1.5;
          bf.vx = (Math.random() - 0.5) * 2;
          bf.x += bf.vx;
          bf.y += bf.vy;
          
          if (bf.y < bf.targetY - 40) {
            bf.state = 'flying';
            bf.targetX = 50 + Math.random() * (w - 100);
            bf.targetY = 30 + Math.random() * (h * 0.5);
            bf.landingFlower = null;
          }
        }
      }
      
      // Clear and draw
      ctx.clearRect(0, 0, w, h);
      
      // Background
      drawGround(ctx, w, h, time, st.breezeStrength);
      drawSun(ctx, time);
      drawClouds(ctx, w, time, st.breezeStrength);
      drawBreezeParticles(ctx, st.particles);
      
      // Flowers
      for (const flower of st.flowers) {
        drawFlower(ctx, flower, time, st.breezeStrength);
      }
      
      // Butterflies (sort by y for depth)
      const sorted = [...st.butterflies].sort((a, b) => a.y - b.y);
      for (const bf of sorted) {
        drawButterfly(ctx, bf, time, st.breezeStrength);
      }
      
      // Breeze indicator
      ctx.save();
      ctx.globalAlpha = Math.min(0.6, st.breezeStrength);
      ctx.font = '13px sans-serif';
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      const breezeText = st.breezeStrength < 0.2 ? '🍃 Calm' : st.breezeStrength < 0.35 ? '🌬️ Light breeze' : '💨 Gusty';
      ctx.fillText(breezeText, 15, h - 15);
      ctx.restore();
      
      animRef.current = requestAnimationFrame(animate);
    };
    
    animRef.current = requestAnimationFrame(animate);
    
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [init]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block"
      style={{ cursor: 'default' }}
    />
  );
}
