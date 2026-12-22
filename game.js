const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d");

function drawScene() {
  const bounds = canvas.getBoundingClientRect();
  const pixelRatio = window.devicePixelRatio || 1;
  const width = bounds.width;
  const height = bounds.height;

  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  drawWater(width, height);
  drawLightShafts(width, height);
  drawDistantRidges(width, height);
  drawTrenchWalls(width, height);
  drawTrenchFloor(width, height);
  drawVentField(width, height);
  drawRocks(width, height);
  drawKelp(width, height);
  drawBubbles(width, height);
  drawPlankton(width, height);
  drawVignette(width, height);
}

function drawWater(width, height) {
  const water = context.createLinearGradient(0, 0, 0, height);
  water.addColorStop(0, "#102f45");
  water.addColorStop(0.38, "#092638");
  water.addColorStop(0.72, "#061b2b");
  water.addColorStop(1, "#020b17");
  context.fillStyle = water;
  context.fillRect(0, 0, width, height);

  const ambientGlow = context.createRadialGradient(
    width * 0.5,
    height * 0.08,
    0,
    width * 0.5,
    height * 0.08,
    height * 1.1
  );
  ambientGlow.addColorStop(0, "rgba(91, 188, 195, 0.19)");
  ambientGlow.addColorStop(0.45, "rgba(31, 109, 142, 0.06)");
  ambientGlow.addColorStop(1, "rgba(4, 17, 33, 0)");
  context.fillStyle = ambientGlow;
  context.fillRect(0, 0, width, height);
}

function drawLightShafts(width, height) {
  const shafts = [
    { x: 0.2, spread: 0.12, alpha: 0.045 },
    { x: 0.43, spread: 0.17, alpha: 0.075 },
    { x: 0.68, spread: 0.14, alpha: 0.04 },
    { x: 0.87, spread: 0.08, alpha: 0.025 },
  ];

  shafts.forEach((shaft) => {
    const beam = context.createLinearGradient(0, 0, 0, height * 0.83);
    beam.addColorStop(0, `rgba(130, 231, 231, ${shaft.alpha})`);
    beam.addColorStop(0.55, `rgba(91, 198, 208, ${shaft.alpha * 0.45})`);
    beam.addColorStop(1, "rgba(47, 150, 178, 0)");
    context.beginPath();
    context.moveTo(width * shaft.x, 0);
    context.lineTo(width * (shaft.x + 0.025), 0);
    context.lineTo(width * (shaft.x + shaft.spread), height * 0.83);
    context.lineTo(width * (shaft.x + shaft.spread * 0.48), height * 0.83);
    context.closePath();
    context.fillStyle = beam;
    context.fill();
  });
}

function drawDistantRidges(width, height) {
  const ridgeGradient = context.createLinearGradient(0, height * 0.35, 0, height);
  ridgeGradient.addColorStop(0, "rgba(17, 63, 81, 0.58)");
  ridgeGradient.addColorStop(1, "rgba(6, 26, 41, 0.8)");

  context.fillStyle = ridgeGradient;
  context.beginPath();
  context.moveTo(0, height * 0.54);
  context.lineTo(width * 0.1, height * 0.4);
  context.lineTo(width * 0.2, height * 0.48);
  context.lineTo(width * 0.31, height * 0.36);
  context.lineTo(width * 0.42, height * 0.51);
  context.lineTo(width * 0.56, height * 0.43);
  context.lineTo(width * 0.68, height * 0.53);
  context.lineTo(width * 0.8, height * 0.39);
  context.lineTo(width * 0.91, height * 0.48);
  context.lineTo(width, height * 0.37);
  context.lineTo(width, height);
  context.lineTo(0, height);
  context.closePath();
  context.fill();
}

function drawTrenchWalls(width, height) {
  drawWall(width, height, false);
  drawWall(width, height, true);
}

function drawWall(width, height, mirrored) {
  context.save();
  if (mirrored) {
    context.translate(width, 0);
    context.scale(-1, 1);
  }

  const wall = context.createLinearGradient(0, height * 0.18, width * 0.48, height);
  wall.addColorStop(0, "#173d4a");
  wall.addColorStop(0.38, "#102e3b");
  wall.addColorStop(0.72, "#0b2231");
  wall.addColorStop(1, "#061522");

  context.beginPath();
  context.moveTo(0, 0);
  context.lineTo(width * 0.16, 0);
  context.lineTo(width * 0.2, height * 0.12);
  context.lineTo(width * 0.25, height * 0.2);
  context.lineTo(width * 0.3, height * 0.29);
  context.lineTo(width * 0.36, height * 0.37);
  context.quadraticCurveTo(width * 0.41, height * 0.42, width * 0.43, height * 0.52);
  context.lineTo(width * 0.46, height * 0.64);
  context.quadraticCurveTo(width * 0.47, height * 0.76, width * 0.5, height * 0.88);
  context.lineTo(width * 0.53, height);
  context.lineTo(0, height);
  context.closePath();
  context.fillStyle = wall;
  context.fill();

  context.beginPath();
  context.moveTo(width * 0.16, 0);
  context.lineTo(width * 0.2, height * 0.12);
  context.lineTo(width * 0.25, height * 0.2);
  context.lineTo(width * 0.3, height * 0.29);
  context.lineTo(width * 0.36, height * 0.37);
  context.quadraticCurveTo(width * 0.41, height * 0.42, width * 0.43, height * 0.52);
  context.strokeStyle = "rgba(105, 193, 194, 0.16)";
  context.lineWidth = Math.max(1, height * 0.003);
  context.stroke();

  drawWallStrata(width, height);
  context.restore();
}

function drawWallStrata(width, height) {
  const strata = [
    [0.08, 0.2, 0.32],
    [0.16, 0.34, 0.4],
    [0.25, 0.47, 0.37],
    [0.34, 0.59, 0.32],
    [0.42, 0.7, 0.26],
  ];

  strata.forEach(([start, end, reach], index) => {
    context.beginPath();
    context.moveTo(width * (start * 0.25), height * start);
    context.quadraticCurveTo(
      width * (reach * 0.62),
      height * ((start + end) * 0.5),
      width * reach,
      height * end
    );
    context.strokeStyle = `rgba(71, 133, 145, ${0.1 - index * 0.012})`;
    context.lineWidth = Math.max(1, height * 0.0025);
    context.stroke();
  });
}

function drawTrenchFloor(width, height) {
  const floor = context.createLinearGradient(0, height * 0.75, 0, height);
  floor.addColorStop(0, "rgba(3, 17, 28, 0.12)");
  floor.addColorStop(0.4, "rgba(2, 12, 22, 0.78)");
  floor.addColorStop(1, "rgba(1, 7, 15, 0.96)");

  context.beginPath();
  context.moveTo(0, height * 0.91);
  context.quadraticCurveTo(width * 0.2, height * 0.83, width * 0.39, height * 0.92);
  context.quadraticCurveTo(width * 0.5, height * 0.98, width * 0.62, height * 0.91);
  context.quadraticCurveTo(width * 0.81, height * 0.83, width, height * 0.9);
  context.lineTo(width, height);
  context.lineTo(0, height);
  context.closePath();
  context.fillStyle = floor;
  context.fill();

  context.beginPath();
  context.moveTo(width * 0.39, height);
  context.quadraticCurveTo(width * 0.45, height * 0.88, width * 0.5, height * 0.87);
  context.quadraticCurveTo(width * 0.56, height * 0.88, width * 0.62, height);
  context.closePath();
  context.fillStyle = "rgba(1, 8, 17, 0.72)";
  context.fill();
}

function drawVentField(width, height) {
  drawVent(width * 0.25, height * 0.76, height * 0.19, width, height, 0.82);
  drawVent(width * 0.77, height * 0.77, height * 0.22, width, height, 1);
  drawVent(width * 0.51, height * 0.86, height * 0.105, width, height, 0.58);
}

function drawVent(x, y, size, width, height, intensity) {
  const glow = context.createRadialGradient(x, y - size * 0.45, 0, x, y - size * 0.45, size * 2.8);
  glow.addColorStop(0, `rgba(56, 244, 224, ${0.19 * intensity})`);
  glow.addColorStop(0.28, `rgba(24, 193, 197, ${0.1 * intensity})`);
  glow.addColorStop(1, "rgba(9, 117, 153, 0)");
  context.fillStyle = glow;
  context.fillRect(x - size * 3, y - size * 3, size * 6, size * 4);

  drawRock(x, y + size * 0.18, size * 0.8, width, height, "#15333b");
  drawChimney(x - size * 0.18, y, size * 0.52, intensity);
  drawChimney(x + size * 0.2, y + size * 0.08, size * 0.35, intensity * 0.82);

  for (let index = 0; index < 3; index += 1) {
    const plumeX = x - size * 0.18 + index * size * 0.19;
    context.beginPath();
    context.moveTo(plumeX, y - size * (0.48 + index * 0.04));
    context.bezierCurveTo(
      plumeX - size * 0.12,
      y - size * 0.78,
      plumeX + size * 0.16,
      y - size * 0.91,
      plumeX + size * 0.04,
      y - size * 1.18
    );
    context.strokeStyle = `rgba(85, 242, 222, ${0.17 * intensity})`;
    context.lineWidth = Math.max(1, size * 0.035);
    context.stroke();
  }

  const ventLight = context.createRadialGradient(x, y - size * 0.48, 0, x, y - size * 0.48, size * 0.45);
  ventLight.addColorStop(0, "rgba(202, 255, 242, 0.98)");
  ventLight.addColorStop(0.2, `rgba(69, 255, 226, ${0.9 * intensity})`);
  ventLight.addColorStop(1, "rgba(25, 191, 199, 0)");
  context.fillStyle = ventLight;
  context.beginPath();
  context.arc(x, y - size * 0.48, size * 0.45, 0, Math.PI * 2);
  context.fill();
}

function drawChimney(x, y, size, intensity) {
  context.beginPath();
  context.moveTo(x - size * 0.22, y);
  context.lineTo(x - size * 0.19, y - size * 0.82);
  context.lineTo(x - size * 0.13, y - size);
  context.lineTo(x + size * 0.13, y - size);
  context.lineTo(x + size * 0.2, y - size * 0.82);
  context.lineTo(x + size * 0.25, y);
  context.closePath();

  const stone = context.createLinearGradient(x - size * 0.2, 0, x + size * 0.2, 0);
  stone.addColorStop(0, "#122e37");
  stone.addColorStop(0.48, "#31525a");
  stone.addColorStop(1, "#0b202b");
  context.fillStyle = stone;
  context.fill();
  context.strokeStyle = "rgba(92, 176, 173, 0.4)";
  context.lineWidth = Math.max(1, size * 0.035);
  context.stroke();

  context.beginPath();
  context.ellipse(x, y - size * 0.96, size * 0.15, size * 0.065, 0, 0, Math.PI * 2);
  context.fillStyle = `rgba(91, 255, 229, ${0.74 * intensity})`;
  context.fill();
  context.strokeStyle = "rgba(201, 255, 240, 0.68)";
  context.lineWidth = Math.max(1, size * 0.022);
  context.stroke();
}

function drawRocks(width, height) {
  const rocks = [
    [0.08, 0.88, 0.065, "#183441"],
    [0.17, 0.93, 0.09, "#122d39"],
    [0.34, 0.91, 0.05, "#17333e"],
    [0.65, 0.93, 0.055, "#122b37"],
    [0.87, 0.9, 0.085, "#183642"],
    [0.96, 0.94, 0.06, "#102935"],
    [0.3, 0.78, 0.045, "#17323c"],
    [0.7, 0.82, 0.04, "#17323c"],
  ];

  rocks.forEach(([x, y, scale, color]) => {
    drawRock(width * x, height * y, height * scale, width, height, color);
  });
}

function drawRock(x, y, size, width, height, color) {
  const rock = context.createLinearGradient(x - size, y - size, x + size, y + size);
  rock.addColorStop(0, "#35535a");
  rock.addColorStop(0.38, color);
  rock.addColorStop(1, "#071722");

  context.beginPath();
  context.moveTo(x - size, y);
  context.lineTo(x - size * 0.7, y - size * 0.52);
  context.lineTo(x - size * 0.2, y - size * 0.83);
  context.lineTo(x + size * 0.23, y - size * 0.65);
  context.lineTo(x + size * 0.82, y - size * 0.38);
  context.lineTo(x + size, y);
  context.quadraticCurveTo(x + size * 0.45, y + size * 0.18, x, y + size * 0.12);
  context.quadraticCurveTo(x - size * 0.58, y + size * 0.18, x - size, y);
  context.closePath();
  context.fillStyle = rock;
  context.fill();
  context.strokeStyle = "rgba(117, 174, 177, 0.16)";
  context.lineWidth = Math.max(1, height * 0.002);
  context.stroke();
}

function drawKelp(width, height) {
  const patches = [
    { x: 0.11, base: 0.91, height: 0.18, lean: 0.035 },
    { x: 0.31, base: 0.94, height: 0.12, lean: -0.025 },
    { x: 0.69, base: 0.93, height: 0.15, lean: 0.03 },
    { x: 0.91, base: 0.92, height: 0.2, lean: -0.04 },
  ];

  patches.forEach((patch) => {
    for (let blade = -1; blade <= 1; blade += 1) {
      const startX = width * patch.x + blade * height * 0.018;
      const baseY = height * patch.base;
      const tipX = startX + width * patch.lean * (1 - Math.abs(blade) * 0.25);
      const tipY = baseY - height * patch.height * (1 - Math.abs(blade) * 0.17);
      context.beginPath();
      context.moveTo(startX, baseY);
      context.quadraticCurveTo(
        startX + (tipX - startX) * 0.15,
        baseY - (baseY - tipY) * 0.55,
        tipX,
        tipY
      );
      context.strokeStyle = blade === 0 ? "rgba(63, 155, 151, 0.48)" : "rgba(41, 112, 121, 0.42)";
      context.lineWidth = Math.max(1, height * 0.005);
      context.lineCap = "round";
      context.stroke();
    }
  });
}

function drawBubbles(width, height) {
  const bubbles = [
    [0.2, 0.68, 0.008], [0.22, 0.62, 0.005], [0.24, 0.67, 0.004],
    [0.75, 0.67, 0.007], [0.79, 0.62, 0.004], [0.81, 0.7, 0.005],
    [0.49, 0.75, 0.004], [0.53, 0.7, 0.003], [0.62, 0.48, 0.003],
    [0.37, 0.59, 0.0025], [0.88, 0.55, 0.003], [0.15, 0.48, 0.0025],
  ];

  bubbles.forEach(([x, y, radius]) => {
    drawBubble(width * x, height * y, Math.max(1.5, height * radius));
  });
}

function drawBubble(x, y, radius) {
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fillStyle = "rgba(62, 202, 211, 0.07)";
  context.fill();
  context.strokeStyle = "rgba(141, 242, 234, 0.5)";
  context.lineWidth = Math.max(0.7, radius * 0.12);
  context.stroke();

  context.beginPath();
  context.arc(x - radius * 0.32, y - radius * 0.32, Math.max(0.5, radius * 0.15), 0, Math.PI * 2);
  context.fillStyle = "rgba(223, 255, 247, 0.76)";
  context.fill();
}

function drawPlankton(width, height) {
  const plankton = [
    [0.09, 0.31], [0.14, 0.58], [0.29, 0.47], [0.36, 0.69],
    [0.43, 0.29], [0.57, 0.56], [0.63, 0.37], [0.72, 0.5],
    [0.84, 0.34], [0.94, 0.63], [0.57, 0.79], [0.34, 0.82],
  ];

  plankton.forEach(([x, y], index) => {
    const radius = Math.max(0.8, height * (index % 3 === 0 ? 0.003 : 0.0018));
    const glow = context.createRadialGradient(
      width * x,
      height * y,
      0,
      width * x,
      height * y,
      radius * 4
    );
    glow.addColorStop(0, "rgba(111, 255, 235, 0.8)");
    glow.addColorStop(1, "rgba(57, 208, 212, 0)");
    context.fillStyle = glow;
    context.fillRect(width * x - radius * 4, height * y - radius * 4, radius * 8, radius * 8);
  });
}

function drawVignette(width, height) {
  const vignette = context.createRadialGradient(
    width * 0.5,
    height * 0.46,
    height * 0.2,
    width * 0.5,
    height * 0.46,
    Math.max(width, height) * 0.72
  );
  vignette.addColorStop(0, "rgba(1, 7, 18, 0)");
  vignette.addColorStop(1, "rgba(1, 7, 18, 0.58)");
  context.fillStyle = vignette;
  context.fillRect(0, 0, width, height);
}

window.addEventListener("resize", drawScene);
drawScene();
