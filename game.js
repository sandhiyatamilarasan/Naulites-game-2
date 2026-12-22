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

  const water = context.createLinearGradient(0, 0, 0, height);
  water.addColorStop(0, "#123b49");
  water.addColorStop(0.42, "#092936");
  water.addColorStop(1, "#03131f");
  context.fillStyle = water;
  context.fillRect(0, 0, width, height);

  const light = context.createRadialGradient(
    width * 0.52,
    height * 0.02,
    0,
    width * 0.52,
    height * 0.02,
    height * 0.95
  );
  light.addColorStop(0, "rgba(91, 174, 166, 0.19)");
  light.addColorStop(1, "rgba(33, 99, 111, 0)");
  context.fillStyle = light;
  context.fillRect(0, 0, width, height);

  drawLightRays(width, height);
  drawWaterSpecks(width, height);
  drawSeafloor(width, height);
}

function drawLightRays(width, height) {
  const rays = [
    { x: 0.25, spread: 0.12, alpha: 0.035 },
    { x: 0.48, spread: 0.17, alpha: 0.055 },
    { x: 0.72, spread: 0.11, alpha: 0.03 },
  ];

  rays.forEach((ray) => {
    const beam = context.createLinearGradient(0, 0, 0, height * 0.8);
    beam.addColorStop(0, `rgba(150, 218, 202, ${ray.alpha})`);
    beam.addColorStop(1, "rgba(150, 218, 202, 0)");
    context.beginPath();
    context.moveTo(width * ray.x - 3, 0);
    context.lineTo(width * ray.x + 8, 0);
    context.lineTo(width * (ray.x + ray.spread), height * 0.82);
    context.lineTo(width * (ray.x + ray.spread * 0.45), height * 0.82);
    context.closePath();
    context.fillStyle = beam;
    context.fill();
  });
}

function drawWaterSpecks(width, height) {
  const specks = [
    [0.12, 0.31, 1.2], [0.2, 0.63, 0.9], [0.33, 0.44, 1.1],
    [0.4, 0.76, 0.8], [0.58, 0.28, 1], [0.67, 0.58, 1.3],
    [0.82, 0.4, 0.8], [0.91, 0.7, 1.1], [0.76, 0.82, 0.7],
  ];

  specks.forEach(([x, y, radius], index) => {
    context.beginPath();
    context.arc(width * x, height * y, radius, 0, Math.PI * 2);
    context.fillStyle = `rgba(178, 224, 211, ${index % 2 ? 0.3 : 0.5})`;
    context.fill();
  });
}

function drawSeafloor(width, height) {
  const floor = context.createLinearGradient(0, height * 0.72, 0, height);
  floor.addColorStop(0, "rgba(8, 35, 40, 0)");
  floor.addColorStop(1, "rgba(2, 12, 19, 0.92)");
  context.fillStyle = floor;
  context.fillRect(0, height * 0.72, width, height * 0.28);

  context.beginPath();
  context.moveTo(0, height * 0.91);
  context.quadraticCurveTo(width * 0.22, height * 0.84, width * 0.43, height * 0.92);
  context.quadraticCurveTo(width * 0.71, height * 0.99, width, height * 0.87);
  context.lineTo(width, height);
  context.lineTo(0, height);
  context.closePath();
  context.fillStyle = "rgba(2, 13, 19, 0.68)";
  context.fill();
}

window.addEventListener("resize", drawScene);
drawScene();
