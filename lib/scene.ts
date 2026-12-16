// The canvas uses a 1000-unit square. Keep the artwork independent of pixel density.
const tau = Math.PI * 2;
const { sin, cos } = Math;
type Star = { x: number; y: number; radius: number; phase: number };

export function makeStars(): Star[] {
  let seed = 1387;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  return Array.from({ length: 420 }, () => ({
    x: random() * 1000, y: random() * 1000, radius: .4 + random() ** 4 * 1.9, phase: random() * tau,
  }));
}

function gleam(c: CanvasRenderingContext2D, x: number, y: number, r: number) {
  const light = c.createRadialGradient(x, y, 0, x, y, r * 3);
  light.addColorStop(0, "#fff9fb");
  light.addColorStop(.09, "#ffa9d4");
  light.addColorStop(.28, "#ff348b66");
  light.addColorStop(1, "#fa107000");
  c.fillStyle = light;
  c.fillRect(x - 3*r, y - 3*r, r*6, r*6);
  c.fillStyle = "#fff4fc";
  c.beginPath();
  c.moveTo(x, y-r);
  for (const [a, b] of [[r*.8,0],[0,r],[-r*.8,0],[0,-r]]) c.quadraticCurveTo(x, y, x+a, y+b);
  c.fill();
}

function orbit(c: CanvasRenderingContext2D, t: number, mouse: number) {
  c.save();
  c.translate(500, 506 + 8 * sin(t * .55));
  c.rotate(-.31 + .055 * sin(t*.56) + mouse*.12);
  const gradient = c.createLinearGradient(-370, 30, 380, -70);
  ["#ff84bf", "#fe257464", "#ff458a00", "#ff558753", "#ffa4d5"].forEach((color, i) => gradient.addColorStop(i/4, color));
  c.strokeStyle = gradient;
  for (let i = 0; i < 34; i++) {
    const radius = i === 0 ? 412 : i === 1 ? 337 : 356 + i * .85;
    c.beginPath();
    c.ellipse(0, 0, radius, radius * (.385 + .034*cos(t*.45)), 0, 0, tau);
    c.globalAlpha = i < 2 ? .4 : i % 8 === 0 ? .65 : .115;
    c.lineWidth = i % 8 === 0 ? 1.6 : 1;
    c.stroke();
  }
  c.globalAlpha = 1;
  for (let i=0; i<4; i++) {
    const angle = i * 1.64 + .24 + t * (.34 + i*.04);
    const r = [412, 365, 337, 377][i];
    gleam(c, cos(angle)*r, sin(angle)*r*(.385+.034*cos(t*.45)), i % 2 ? 9 : 15);
  }
  c.restore();
}

// Pink variation of the light strands in Fulgor's Aura demo.
function waves(c: CanvasRenderingContext2D, t: number, mouse: number) {
  const gradient = c.createLinearGradient(0, 0, 1000, 0);
  ["#b20d7500", "#ff3197", "#ff568532", "#ff437f", "#fa134800"].forEach((color, i) => gradient.addColorStop(i/4, color));
  c.strokeStyle = gradient;
  for (const side of [-1, 1]) {
    for (let i = 0; i <= 66; i++) {
      const f = i/66 - .5;
      c.beginPath();
      for (let j = 0; j <= 100; j++) {
        const x = j/100;
        const phase = x*5.8 + t*.68 + side*.8 + mouse*.5;
        const y = .5 + side*(.14 + .114*sin(phase+f*1.9) + .078*sin(x*9.1-t*.85+f*2.2)
          + .085*f*cos(x*8+t*.7) + .03*sin(phase*2.4+t*.55)) + .16*f;
        c.lineTo(x*1000, y*1000);
      }
      c.globalAlpha = i%11 === 0 ? .48 : .14;
      c.lineWidth = i%11 === 0 ? 1.7 : 1.2;
      c.stroke();
    }
  }
  c.globalAlpha = 1;
}

export function drawScene(c: CanvasRenderingContext2D, stars: Star[], scene: "orbit" | "wave", t: number, mouse: number) {
  const scale = c.canvas.width / 1000;
  c.setTransform(scale, 0, 0, scale, 0, 0);
  c.clearRect(0, 0, 1000, 1000);
  c.globalCompositeOperation = "lighter";
  for (const star of stars) {
    const { x, y, radius, phase } = star;
    c.globalAlpha = .42 + .32 * sin(t*1.6 + phase);
    c.fillStyle = "#ffe3f0";
    c.fillRect((x + t*radius*2 + mouse*20 + 1000)%1000, y + 8*sin(t*.39+phase), radius, radius);
  }
  c.globalAlpha = 1;
  if (scene === "orbit") orbit(c, t, mouse);
  else waves(c, t, mouse);
  gleam(c, 261 + mouse*16, 282, 13+4*sin(t*1.3));
  gleam(c, 722, 692 + mouse*23, 11+4*cos(t*1.6));
  gleam(c, 618, 169, 6);
}
