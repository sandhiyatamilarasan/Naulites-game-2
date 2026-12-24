const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d");
const viewport = document.querySelector(".viewport");
const objectName = document.querySelector("#object-name");
const objectDescription = document.querySelector("#object-description");
const interactionFeedback = document.querySelector("#interaction-feedback");
const levelObjectiveCount = document.querySelector("#level-objective-count");
const levelObjectiveProgress = document.querySelector("#level-objective-progress");
const levelObjectiveItems = Array.from(document.querySelectorAll("[data-level-objective]"));
const levelCompletion = document.querySelector("#level-completion");
const startLevelTwoButton = document.querySelector("#start-level-two");
const levelTwoObjectives = document.querySelector("#level-two-objectives");
const levelTwoObjectiveCount = document.querySelector("#level-two-objective-count");
const levelTwoObjectiveProgress = document.querySelector("#level-two-objective-progress");
const levelTwoObjectiveItems = Array.from(document.querySelectorAll("[data-level-two-objective]"));
const levelTwoCompletion = document.querySelector("#level-two-completion");
const depthHazardIndicator = document.querySelector("#depth-hazard-indicator");
const depthHazardStatus = document.querySelector("#depth-hazard-status");
const repositionIndicator = document.querySelector("#reposition-indicator");
const repositionStatus = document.querySelector("#reposition-status");
const repositionChargeFill = document.querySelector("#reposition-charge-fill");
const levelTwoControlHint = document.querySelector("#level-two-control-hint");
const roomStateIndicator = document.querySelector("#room-state-indicator");
const roomStateDisplay = document.querySelector("#room-state-display");
const roomFrictionControls = document.querySelector(".room-friction-controls");
const roomFrictionStatus = document.querySelector("#room-friction-status");
const roomFrictionDescription = document.querySelector("#room-friction-description");
const roomFrictionToggle = document.querySelector("#room-friction-toggle");
const equipmentPanel = document.querySelector("#equipment-panel");
const equipmentStatus = document.querySelector("#equipment-status");
const equipmentClose = document.querySelector("#equipment-close");
const nodeLinkLabel = document.querySelector("#node-link-label");
const nodeLinkStatus = document.querySelector("#node-link-status");
const dispersionStatus = document.querySelector("#dispersion-status");
const lightRunButton = document.querySelector("#light-run-button");
const lightSourceIndicator = document.querySelector("#light-source-indicator");
const dispersionSpreadInput = document.querySelector("#dispersion-spread");
const spreadValue = document.querySelector("#spread-value");
const dispersionProgressBar = document.querySelector("#dispersion-progress");
const spectralFeedback = document.querySelector("#spectral-feedback");
const absorptionState = document.querySelector("#absorption-state");
const absorptionSampleLines = document.querySelector("#absorption-sample-lines");
const absorptionCaption = document.querySelector("#absorption-caption");
const absorptionFeedback = document.querySelector("#absorption-feedback");
const nextSampleButton = document.querySelector("#next-sample-button");
const ballastValue = document.querySelector("#ballast-value");
const ballastLevelDisplay = document.querySelector("#ballast-level");
const ballastDecrease = document.querySelector("#ballast-decrease");
const ballastIncrease = document.querySelector("#ballast-increase");
const chamberButtons = Array.from(document.querySelectorAll(".chamber-toggle"));
const nodeButtons = Array.from(document.querySelectorAll(".node-toggle"));
const spectralBandElements = Array.from(document.querySelectorAll(".spectral-band"));
const elementLockButtons = Array.from(document.querySelectorAll(".element-lock"));

const elementPatterns = [
  { id: "hydrogen", name: "HYDROGEN", lines: [13, 31, 86] },
  { id: "helium", name: "HELIUM", lines: [8, 27, 43, 61, 83, 96] },
  { id: "sodium", name: "SODIUM", lines: [58, 61] },
];

const levelProgress = {
  stationAccessed: false,
  frictionModesUsed: new Set(["high-friction"]),
  sampleChamberActivated: false,
  nodesConnected: false,
  lightBandsGenerated: false,
  identifiedElements: new Set(),
};

const interactiveObjects = [
  {
    id: "western-vent",
    name: "Western Hydrothermal Vent",
    description: "An active chimney releases a steady cyan plume.",
    type: "vent",
    x: 0.25,
    y: 0.76,
    size: 0.19,
    hitRadius: 0.12,
    intensity: 0.82,
  },
  {
    id: "eastern-vent",
    name: "Eastern Hydrothermal Vent",
    description: "A broad vent field glows along the trench wall.",
    type: "vent",
    x: 0.77,
    y: 0.77,
    size: 0.22,
    hitRadius: 0.13,
    intensity: 1,
  },
  {
    id: "central-vent",
    name: "Central Hydrothermal Vent",
    description: "A smaller chimney marks the bottom of the ravine.",
    type: "vent",
    x: 0.51,
    y: 0.86,
    size: 0.105,
    hitRadius: 0.075,
    intensity: 0.58,
  },
  {
    id: "western-outcrop",
    name: "Western Basalt Outcrop",
    description: "Jagged basalt forms a sheltered ledge near the floor.",
    type: "rock",
    x: 0.17,
    y: 0.93,
    size: 0.09,
    hitRadius: 0.075,
  },
  {
    id: "eastern-outcrop",
    name: "Eastern Basalt Outcrop",
    description: "A fractured rock formation catches the vent light.",
    type: "rock",
    x: 0.87,
    y: 0.9,
    size: 0.085,
    hitRadius: 0.07,
  },
  {
    id: "chamber-ballast-spectroscope",
    name: "Chamber-Ballast Spectroscope",
    description: "A paired sample chamber and ballast-trim station.",
    type: "equipment",
    x: 0.78,
    y: 0.52,
    size: 0.14,
    hitRadius: 0.13,
  },
  {
    id: "spectroscope-node-a",
    name: "Spectroscope Node A",
    description: "Light-dispersion input node.",
    type: "spectroscope-node",
    nodeIndex: 0,
    hitRadius: 0.03,
  },
  {
    id: "spectroscope-node-b",
    name: "Spectroscope Node B",
    description: "Light-dispersion receiver node.",
    type: "spectroscope-node",
    nodeIndex: 1,
    hitRadius: 0.03,
  },
  {
    id: "spectroscope-node-c",
    name: "Spectroscope Node C",
    description: "A relay node extending the Level 2 light path.",
    type: "spectroscope-node",
    nodeIndex: 2,
    hitRadius: 0.03,
  },
  {
    id: "spectroscope-node-d",
    name: "Spectroscope Node D",
    description: "The final receiver in the Level 2 multi-node array.",
    type: "spectroscope-node",
    nodeIndex: 3,
    hitRadius: 0.03,
  },
];

const depthHazards = [
  {
    id: "pressure-front",
    label: "PRESSURE FRONT",
    x: 0.28,
    y: 0.31,
    radiusX: 0.1,
    radiusY: 0.09,
    travelX: 0.14,
    travelY: 0.05,
    speed: 0.62,
    phase: 0.35,
  },
  {
    id: "abyssal-shear",
    label: "ABYSSAL SHEAR",
    x: 0.62,
    y: 0.77,
    radiusX: 0.105,
    radiusY: 0.09,
    travelX: 0.15,
    travelY: 0.04,
    speed: 0.48,
    phase: 2.1,
  },
];

const movementCodes = new Set([
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "KeyW",
  "KeyA",
  "KeyS",
  "KeyD",
]);
const SURGE_DURATION = 0.22;
const SURGE_COOLDOWN = 0.85;
const SURGE_BUFFER_WINDOW = 0.16;
const SURGE_PEAK_SPEED_MULTIPLIER = 3.5;
const SURGE_TRAIL_MAX_AGE = 0.26;
const pressedKeys = new Set();
const submersible = { x: 0.5, y: 0.46, velocityX: 0, velocityY: 0, angle: 0 };
const repositionState = {
  active: false,
  elapsed: 0,
  cooldown: 0,
  buffered: 0,
  bufferedTarget: null,
  dirX: 1,
  dirY: 0,
  distanceScale: 1,
  originX: 0.5,
  originY: 0.46,
  ringTime: 0,
};
const repositionTrail = [];
const chamberActive = [false, false];
const spectroscopeNodes = [false, false, false, false];
let ballastSetting = 2;
let lightEmissionActive = false;
let dispersionProgress = 0;
let bandsGenerated = false;
let absorptionSampleIndex = 0;
let absorptionResolved = false;
let lastAttemptedElementId = null;
let absorptionFeedbackMessage = "The elemental locks are offline.";
let bandSpread = 55;
let lastProgressStage = -1;
let selectedObjectId = null;
let hoveredObjectId = null;
let equipmentOpen = false;
let collisionFeedbackTime = 0;
let collisionObjectId = null;
let collisionHazardId = null;
let depthHazardTime = 0;
let depthHazardCooldown = 0;
let roomFrictionMode = "high-friction";
let levelComplete = false;
let currentLevel = 1;
const levelTwoProgress = {
  nodeChainConnected: false,
  arrayDispersionGenerated: false,
  identifiedElements: new Set(),
  frictionSwitched: false,
  surgeUsed: false,
};
let levelTwoComplete = false;
let viewportWidth = 0;
let viewportHeight = 0;
let previousFrameTime = 0;
let animationFrameId = null;

function drawScene() {
  const width = viewportWidth;
  const height = viewportHeight;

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
  drawDepthHazards(width, height);
  drawVignette(width, height);
  drawEquipment(width, height);
  drawObjectMarkers(width, height);
  drawSurgeEffects(width, height);
  drawSubmersible(width, height);
  drawCollisionFeedback(width, height);
}

function resizeCanvas() {
  const bounds = canvas.getBoundingClientRect();
  const pixelRatio = window.devicePixelRatio || 1;
  viewportWidth = bounds.width;
  viewportHeight = bounds.height;
  canvas.width = Math.round(viewportWidth * pixelRatio);
  canvas.height = Math.round(viewportHeight * pixelRatio);
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  drawScene();
}

function getMovementInputVector() {
  const horizontal =
    Number(pressedKeys.has("ArrowRight") || pressedKeys.has("KeyD")) -
    Number(pressedKeys.has("ArrowLeft") || pressedKeys.has("KeyA"));
  const vertical =
    Number(pressedKeys.has("ArrowDown") || pressedKeys.has("KeyS")) -
    Number(pressedKeys.has("ArrowUp") || pressedKeys.has("KeyW"));
  const length = Math.hypot(horizontal, vertical);
  return { horizontal, vertical, length };
}

function rotateAngleToward(currentAngle, targetAngle, rate, deltaTime) {
  const delta = Math.atan2(
    Math.sin(targetAngle - currentAngle),
    Math.cos(targetAngle - currentAngle),
  );
  return currentAngle + delta * (1 - Math.exp(-rate * deltaTime));
}

function getSurgeDirection(targetPoint) {
  const minDim = Math.min(viewportWidth, viewportHeight);
  if (targetPoint) {
    const dxPx = (targetPoint.x - submersible.x) * viewportWidth;
    const dyPx = (targetPoint.y - submersible.y) * viewportHeight;
    const distancePx = Math.hypot(dxPx, dyPx);
    if (distancePx >= 8) {
      const distanceScale = Math.max(0.5, Math.min(1, distancePx / (minDim * 0.32)));
      return {
        dirX: dxPx / distancePx,
        dirY: dyPx / distancePx,
        distanceScale,
      };
    }
  }

  const input = getMovementInputVector();
  if (input.length > 0) {
    return {
      dirX: input.horizontal / input.length,
      dirY: input.vertical / input.length,
      distanceScale: 1,
    };
  }

  const pixelVelocityX = submersible.velocityX * viewportWidth;
  const pixelVelocityY = submersible.velocityY * viewportHeight;
  const speedPx = Math.hypot(pixelVelocityX, pixelVelocityY);
  if (speedPx > 8) {
    return {
      dirX: pixelVelocityX / speedPx,
      dirY: pixelVelocityY / speedPx,
      distanceScale: 1,
    };
  }

  return {
    dirX: Math.cos(submersible.angle),
    dirY: Math.sin(submersible.angle),
    distanceScale: 1,
  };
}

function triggerRapidReposition(targetPoint = null) {
  if (currentLevel !== 2 || viewportWidth <= 0 || viewportHeight <= 0) {
    return false;
  }

  if (repositionState.active || repositionState.cooldown > 0) {
    repositionState.buffered = SURGE_BUFFER_WINDOW;
    repositionState.bufferedTarget = targetPoint;
    return false;
  }

  const { dirX, dirY, distanceScale } = getSurgeDirection(targetPoint);
  const movementSpeed = Math.min(viewportWidth, viewportHeight) * 0.72;
  const initialSpeedPx = movementSpeed * SURGE_PEAK_SPEED_MULTIPLIER * distanceScale;

  repositionState.active = true;
  repositionState.elapsed = 0;
  repositionState.buffered = 0;
  repositionState.bufferedTarget = null;
  repositionState.dirX = dirX;
  repositionState.dirY = dirY;
  repositionState.distanceScale = distanceScale;
  repositionState.originX = submersible.x;
  repositionState.originY = submersible.y;
  repositionState.ringTime = 0.28;

  submersible.velocityX = (dirX * initialSpeedPx) / viewportWidth;
  submersible.velocityY = (dirY * initialSpeedPx) / viewportHeight;
  repositionTrail.push({
    x: submersible.x,
    y: submersible.y,
    angle: submersible.angle,
    age: 0,
  });

  levelTwoProgress.surgeUsed = true;
  updateRepositionIndicator();
  updateLevelTwoObjectives();
  requestGameLoop();
  return true;
}

function updateRepositionIndicator() {
  if (!repositionIndicator) {
    return;
  }
  const active = repositionState.active;
  const recharging = !active && repositionState.cooldown > 0;
  const chargeRatio = active
    ? Math.max(0, 1 - repositionState.elapsed / SURGE_DURATION)
    : recharging
      ? Math.max(0, Math.min(1, 1 - repositionState.cooldown / SURGE_COOLDOWN))
      : 1;

  repositionIndicator.classList.toggle("is-surging", active);
  repositionIndicator.classList.toggle("is-recharging", recharging);
  repositionIndicator.classList.toggle("is-ready", !active && !recharging);
  repositionChargeFill.style.transform = `scaleX(${chargeRatio.toFixed(3)})`;

  if (active) {
    repositionStatus.textContent = "SURGING · EVADING GRADIENT";
  } else if (recharging) {
    repositionStatus.textContent = `RECHARGING · ${Math.round(chargeRatio * 100)}%`;
  } else {
    repositionStatus.textContent = "READY · SPACE / SHIFT / R-CLICK";
  }
}

function updateRepositionState(deltaTime, movementSpeed) {
  repositionState.ringTime = Math.max(0, repositionState.ringTime - deltaTime);

  for (let index = repositionTrail.length - 1; index >= 0; index -= 1) {
    repositionTrail[index].age += deltaTime;
    if (repositionTrail[index].age >= SURGE_TRAIL_MAX_AGE) {
      repositionTrail.splice(index, 1);
    }
  }

  if (repositionState.active) {
    repositionState.elapsed += deltaTime;
    const progress = Math.min(1, repositionState.elapsed / SURGE_DURATION);
    const ease = 1 - Math.pow(progress, 1.8);
    const surgeSpeedPx =
      movementSpeed *
      (1.1 + (SURGE_PEAK_SPEED_MULTIPLIER - 1.1) * ease) *
      repositionState.distanceScale;
    submersible.velocityX = (repositionState.dirX * surgeSpeedPx) / viewportWidth;
    submersible.velocityY = (repositionState.dirY * surgeSpeedPx) / viewportHeight;

    const lastTrail = repositionTrail[repositionTrail.length - 1];
    const movedEnough =
      !lastTrail ||
      Math.hypot(
        (submersible.x - lastTrail.x) * viewportWidth,
        (submersible.y - lastTrail.y) * viewportHeight,
      ) >= 6;
    if (movedEnough) {
      repositionTrail.push({
        x: submersible.x,
        y: submersible.y,
        angle: submersible.angle,
        age: 0,
      });
    }

    if (repositionState.elapsed >= SURGE_DURATION) {
      repositionState.active = false;
      repositionState.cooldown = SURGE_COOLDOWN;
      if (roomFrictionMode === "zero-friction") {
        const handoffSpeedPx = Math.min(
          movementSpeed,
          Math.hypot(
            submersible.velocityX * viewportWidth,
            submersible.velocityY * viewportHeight,
          ),
        );
        submersible.velocityX = (repositionState.dirX * handoffSpeedPx) / viewportWidth;
        submersible.velocityY = (repositionState.dirY * handoffSpeedPx) / viewportHeight;
      }
    }
    updateRepositionIndicator();
    return;
  }

  if (repositionState.cooldown > 0) {
    repositionState.cooldown = Math.max(0, repositionState.cooldown - deltaTime);
    if (repositionState.buffered > 0) {
      repositionState.buffered = Math.max(0, repositionState.buffered - deltaTime);
      if (repositionState.cooldown === 0) {
        const bufferedTarget = repositionState.bufferedTarget;
        triggerRapidReposition(bufferedTarget);
        return;
      }
    }
    updateRepositionIndicator();
  } else if (repositionState.buffered > 0) {
    repositionState.buffered = Math.max(0, repositionState.buffered - deltaTime);
  }
}

function integrateSubmersiblePosition(deltaTime, playerRadius) {
  const displacementPx = Math.hypot(
    submersible.velocityX * viewportWidth * deltaTime,
    submersible.velocityY * viewportHeight * deltaTime,
  );
  const stepCount = Math.max(1, Math.ceil(displacementPx / Math.max(4, playerRadius * 0.45)));
  const stepDelta = deltaTime / stepCount;

  const size = Math.min(viewportWidth, viewportHeight) * 0.07;
  const horizontalMargin = Math.min(0.12, (size * 1.1) / viewportWidth);
  const verticalMargin = Math.min(0.12, (size * 1.1) / viewportHeight);

  for (let step = 0; step < stepCount; step += 1) {
    const nextX = submersible.x + submersible.velocityX * stepDelta;
    const horizontalCollision = findSolidCollision(nextX, submersible.y, playerRadius);
    if (horizontalCollision) {
      submersible.velocityX = 0;
      showCollisionFeedback(horizontalCollision);
    } else {
      submersible.x = nextX;
    }

    const nextY = submersible.y + submersible.velocityY * stepDelta;
    const verticalCollision = findSolidCollision(submersible.x, nextY, playerRadius);
    if (verticalCollision) {
      submersible.velocityY = 0;
      showCollisionFeedback(verticalCollision);
    } else {
      submersible.y = nextY;
    }

    submersible.x = Math.max(horizontalMargin, Math.min(1 - horizontalMargin, submersible.x));
    submersible.y = Math.max(verticalMargin, Math.min(1 - verticalMargin, submersible.y));

    if (submersible.x === horizontalMargin || submersible.x === 1 - horizontalMargin) {
      submersible.velocityX = 0;
    }
    if (submersible.y === verticalMargin || submersible.y === 1 - verticalMargin) {
      submersible.velocityY = 0;
    }
  }
}

function updateMovement(deltaTime) {
  const input = getMovementInputVector();
  const directionLength = input.length || 1;
  const movementSpeed = Math.min(viewportWidth, viewportHeight) * 0.72;
  updateRepositionState(deltaTime, movementSpeed);

  if (!repositionState.active) {
    const targetVelocityX = (input.horizontal / directionLength) * movementSpeed / viewportWidth;
    const ballastDrift = (ballastSetting - 2) * movementSpeed * 0.1;
    const targetVelocityY =
      ((input.vertical / directionLength) * movementSpeed + ballastDrift) / viewportHeight;
    if (roomFrictionMode === "high-friction") {
      const accelRate = input.length > 0 ? 20 : 16;
      const response = 1 - Math.exp(-accelRate * deltaTime);
      submersible.velocityX += (targetVelocityX - submersible.velocityX) * response;
      submersible.velocityY += (targetVelocityY - submersible.velocityY) * response;
    } else {
      const acceleration = movementSpeed * 2.8 * deltaTime;
      submersible.velocityX += (input.horizontal / directionLength) * acceleration / viewportWidth;
      submersible.velocityY +=
        ((input.vertical / directionLength) * acceleration + ballastDrift * deltaTime) / viewportHeight;
      const velocityXInPixels = submersible.velocityX * viewportWidth;
      const velocityYInPixels = submersible.velocityY * viewportHeight;
      const speed = Math.hypot(velocityXInPixels, velocityYInPixels);
      if (speed > movementSpeed) {
        const speedScale = movementSpeed / speed;
        submersible.velocityX *= speedScale;
        submersible.velocityY *= speedScale;
      }
    }
  }

  const playerRadius = Math.min(viewportWidth, viewportHeight) * 0.035;
  integrateSubmersiblePosition(deltaTime, playerRadius);

  if (!repositionState.active && currentLevel === 2 && depthHazardCooldown <= 0) {
    const hazardCollision = findDepthHazardCollision(
      submersible.x,
      submersible.y,
      playerRadius,
    );
    if (hazardCollision) {
      correctDepthHazardCollision(hazardCollision, playerRadius);
      depthHazardCooldown = 0.9;
      showDepthHazardCollision(hazardCollision.hazard);
    }
  }

  const pixelVelocityX = submersible.velocityX * viewportWidth;
  const pixelVelocityY = submersible.velocityY * viewportHeight;
  if (repositionState.active) {
    const surgeAngle = Math.atan2(repositionState.dirY, repositionState.dirX);
    submersible.angle = rotateAngleToward(submersible.angle, surgeAngle, 28, deltaTime);
  } else if (Math.hypot(pixelVelocityX, pixelVelocityY) > 6) {
    const targetAngle = Math.atan2(pixelVelocityY, pixelVelocityX);
    submersible.angle = rotateAngleToward(submersible.angle, targetAngle, 16, deltaTime);
  } else if (input.length > 0) {
    const targetAngle = Math.atan2(input.vertical, input.horizontal);
    submersible.angle = rotateAngleToward(submersible.angle, targetAngle, 16, deltaTime);
  }
}

function getSolidCollisionShape(object) {
  if (object.type === "vent") {
    return {
      x: object.x,
      y: object.y + object.size * 0.18,
      radius: object.size * 0.8 * viewportHeight,
    };
  }
  if (object.type === "rock") {
    return {
      x: object.x,
      y: object.y,
      radius: object.size * viewportHeight,
    };
  }
  if (object.type === "equipment") {
    return {
      x: object.x,
      y: object.y,
      radius: Math.min(viewportWidth, viewportHeight) * 0.12,
    };
  }
  return null;
}

function findSolidCollision(x, y, playerRadius) {
  for (const object of interactiveObjects) {
    const shape = getSolidCollisionShape(object);
    if (!shape) {
      continue;
    }
    const distanceX = (x - shape.x) * viewportWidth;
    const distanceY = (y - shape.y) * viewportHeight;
    if (Math.hypot(distanceX, distanceY) < playerRadius + shape.radius) {
      return object;
    }
  }
  return null;
}

function showCollisionFeedback(object) {
  collisionHazardId = null;
  interactionFeedback.classList.remove("is-danger");
  viewport.classList.remove("depth-warning");
  collisionObjectId = object.id;
  collisionFeedbackTime = 0.8;
  const message = `HULL CONTACT · ${object.name.toUpperCase()}`;
  if (interactionFeedback.textContent !== message) {
    interactionFeedback.textContent = message;
  }
  interactionFeedback.hidden = false;
}

function getDepthHazardPosition(hazard) {
  const phase = depthHazardTime * hazard.speed + hazard.phase;
  return {
    x: hazard.x + Math.sin(phase) * hazard.travelX,
    y: hazard.y + Math.cos(phase * 0.72) * hazard.travelY,
  };
}

function findDepthHazardCollision(x, y, playerRadius) {
  for (const hazard of depthHazards) {
    const position = getDepthHazardPosition(hazard);
    const radiusX = hazard.radiusX * viewportWidth + playerRadius * 1.2;
    const radiusY = hazard.radiusY * viewportHeight + playerRadius * 1.2;
    const deltaX = (x - position.x) * viewportWidth;
    const deltaY = (y - position.y) * viewportHeight;
    if ((deltaX / radiusX) ** 2 + (deltaY / radiusY) ** 2 <= 1) {
      return { hazard, position, radiusX, radiusY, deltaX, deltaY };
    }
  }
  return null;
}

function correctDepthHazardCollision(collision, playerRadius) {
  let normalizedX = collision.deltaX / collision.radiusX;
  let normalizedY = collision.deltaY / collision.radiusY;
  let distance = Math.hypot(normalizedX, normalizedY);
  if (distance < 0.001) {
    const angle = depthHazardTime + collision.hazard.phase;
    normalizedX = Math.cos(angle);
    normalizedY = Math.sin(angle);
    distance = 1;
  }

  const safeDistance = 1.12 / distance;
  submersible.x = collision.position.x +
    (normalizedX * safeDistance * collision.radiusX) / viewportWidth;
  submersible.y = collision.position.y +
    (normalizedY * safeDistance * collision.radiusY) / viewportHeight;
  const marginX = playerRadius / viewportWidth;
  const marginY = playerRadius / viewportHeight;
  submersible.x = Math.max(marginX, Math.min(1 - marginX, submersible.x));
  submersible.y = Math.max(marginY, Math.min(1 - marginY, submersible.y));
  submersible.velocityX = 0;
  submersible.velocityY = 0;
}

function showDepthHazardCollision(hazard) {
  collisionObjectId = null;
  collisionHazardId = hazard.id;
  collisionFeedbackTime = 1.15;
  interactionFeedback.textContent = `CRUSHING DEPTH · ${hazard.label} CONTACT · COURSE CORRECTED`;
  interactionFeedback.classList.add("is-danger");
  interactionFeedback.hidden = false;
  viewport.classList.add("depth-warning");
}

function updateDepthHazards(deltaTime) {
  if (currentLevel !== 2) {
    return;
  }
  depthHazardTime += deltaTime;
  depthHazardCooldown = Math.max(0, depthHazardCooldown - deltaTime);
  updateDepthHazardIndicator();
}

function updateDepthHazardIndicator() {
  let nearestHazard = null;
  let nearestDistance = Infinity;
  depthHazards.forEach((hazard) => {
    const position = getDepthHazardPosition(hazard);
    const distanceX = (submersible.x - position.x) / hazard.radiusX;
    const distanceY = (submersible.y - position.y) / hazard.radiusY;
    const distance = Math.hypot(distanceX, distanceY);
    if (distance < nearestDistance) {
      nearestHazard = hazard;
      nearestDistance = distance;
    }
  });

  const near = nearestDistance < 1.55;
  depthHazardIndicator.classList.toggle("is-near", near);
  depthHazardStatus.textContent = near
    ? `${nearestHazard.label} NEAR · CHANGE COURSE`
    : "MOVING ZONES · KEEP CLEAR";
}

function gameLoop(timestamp) {
  animationFrameId = null;
  const deltaTime = previousFrameTime
    ? Math.min((timestamp - previousFrameTime) / 1000, 0.05)
    : pressedKeys.size || repositionState.active
      ? 1 / 60
      : 0;
  previousFrameTime = timestamp;

  if (viewportWidth > 0 && viewportHeight > 0) {
    updateDepthHazards(deltaTime);
    updateMovement(deltaTime);
    updateEquipmentRange();
    updateLightDispersion(deltaTime);
    collisionFeedbackTime = Math.max(0, collisionFeedbackTime - deltaTime);
    if (collisionFeedbackTime === 0) {
      interactionFeedback.hidden = true;
      collisionObjectId = null;
      collisionHazardId = null;
      interactionFeedback.classList.remove("is-danger");
      viewport.classList.remove("depth-warning");
    }
    drawScene();
  }

  if (
    pressedKeys.size ||
    Math.hypot(
      submersible.velocityX * viewportWidth,
      submersible.velocityY * viewportHeight,
    ) > 0.8 ||
    lightEmissionActive ||
    collisionFeedbackTime > 0 ||
    repositionState.active ||
    repositionState.cooldown > 0 ||
    repositionState.ringTime > 0 ||
    repositionTrail.length > 0 ||
    currentLevel === 2
  ) {
    requestGameLoop();
  } else {
    submersible.velocityX = 0;
    submersible.velocityY = 0;
    previousFrameTime = 0;
  }
}

function requestGameLoop() {
  if (animationFrameId === null) {
    animationFrameId = window.requestAnimationFrame(gameLoop);
  }
}

function isInteractiveControlTarget(target) {
  return (
    target instanceof HTMLElement &&
    target.matches("button:not(:disabled), a[href], summary, [role='button']")
  );
}

function handleKeyDown(event) {
  if (
    event.code === "KeyF" &&
    !event.repeat &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey &&
    !isEditableTarget(event.target)
  ) {
    event.preventDefault();
    toggleRoomFriction();
    return;
  }

  if (
    currentLevel === 2 &&
    !event.repeat &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey &&
    !isEditableTarget(event.target)
  ) {
    if (event.code === "ShiftLeft" || event.code === "ShiftRight") {
      event.preventDefault();
      triggerRapidReposition();
      return;
    }
    if (event.code === "Space" && !isInteractiveControlTarget(event.target)) {
      event.preventDefault();
      triggerRapidReposition();
      return;
    }
  }

  if (
    !movementCodes.has(event.code) ||
    event.ctrlKey ||
    event.metaKey ||
    event.altKey ||
    isEditableTarget(event.target)
  ) {
    return;
  }

  event.preventDefault();
  pressedKeys.add(event.code);
  requestGameLoop();
}

function handleKeyUp(event) {
  if (pressedKeys.delete(event.code)) {
    requestGameLoop();
  }
}

function clearPressedKeys() {
  pressedKeys.clear();
  requestGameLoop();
}

function isEditableTarget(target) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || target.matches("input, textarea, select"))
  );
}

function updatePointerTarget(event) {
  const bounds = canvas.getBoundingClientRect();
  if (!bounds.width || !bounds.height) {
    return null;
  }
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  const target = findInteractiveObject(x, y);
  const nextHoveredId = target ? target.id : null;
  if (hoveredObjectId !== nextHoveredId) {
    hoveredObjectId = nextHoveredId;
    drawScene();
  }
  canvas.style.cursor = target ? "pointer" : "crosshair";
  return target;
}

function getRequiredNodeCount() {
  return currentLevel === 2 ? 4 : 2;
}

function getActiveNodeCount() {
  return spectroscopeNodes.slice(0, getRequiredNodeCount()).filter(Boolean).length;
}

function areRequiredNodesConnected() {
  return spectroscopeNodes.slice(0, getRequiredNodeCount()).every(Boolean);
}

function getSpectroscopeNodeOffset(index, size) {
  const levelTwoLayout = [
    [-0.88, -0.42],
    [0.88, -0.42],
    [0.88, 0.24],
    [-0.88, 0.24],
  ];
  const levelOneLayout = [
    [-0.68, 0.18],
    [0.68, 0.18],
  ];
  const [x, y] = (currentLevel === 2 ? levelTwoLayout : levelOneLayout)[index];
  return { x: x * size, y: y * size };
}

function findInteractiveObject(x, y) {
  let closestObject = null;
  let closestDistance = Infinity;

  interactiveObjects.forEach((object) => {
    if (object.type === "spectroscope-node" && object.nodeIndex >= getRequiredNodeCount()) {
      return;
    }
    const position = getInteractiveObjectPosition(object);
    const distanceX = (x - position.x) * viewportWidth;
    const distanceY = (y - position.y) * viewportHeight;
    const distance = Math.hypot(distanceX, distanceY);
    if (distance <= object.hitRadius * viewportHeight && distance < closestDistance) {
      closestObject = object;
      closestDistance = distance;
    }
  });

  return closestObject;
}

function getInteractiveObjectPosition(object) {
  if (object.type === "spectroscope-node") {
    const station = interactiveObjects.find((entry) => entry.type === "equipment");
    const offset = getSpectroscopeNodeOffset(
      object.nodeIndex,
      Math.min(viewportWidth, viewportHeight) * 0.14,
    );
    return {
      x: station.x + offset.x / viewportWidth,
      y: station.y + offset.y / viewportHeight,
    };
  }

  let y = object.y;
  if (object.type === "vent") {
    y -= object.size * 0.48;
  }
  if (object.type === "rock") {
    y -= object.size * 0.35;
  }
  return { x: object.x, y };
}

function showSelectedObject(object) {
  selectedObjectId = object ? object.id : null;
  objectName.textContent = object ? object.name : "SCANNER READY";
  objectDescription.textContent = object
    ? object.description
    : "Move with WASD or arrows. Inspect vents and rocks, or approach the station to operate it.";
}

function getCanvasNormalizedPoint(event) {
  const bounds = canvas.getBoundingClientRect();
  if (!bounds.width || !bounds.height) {
    return null;
  }
  return {
    x: Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)),
    y: Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height)),
  };
}

function handleCanvasClick(event) {
  canvas.focus({ preventScroll: true });

  if (currentLevel === 2 && event.shiftKey) {
    const point = getCanvasNormalizedPoint(event);
    if (point) {
      triggerRapidReposition(point);
    }
    drawScene();
    return;
  }

  const object = updatePointerTarget(event);

  if (object && object.type === "equipment") {
    if (isNearEquipment()) {
      openEquipmentPanel();
    } else {
      closeEquipmentPanel();
      selectedObjectId = object.id;
      objectName.textContent = "SPECTROSCOPE OUT OF RANGE";
      objectDescription.textContent = "Move closer to the station before opening its controls.";
    }
    drawScene();
    return;
  }

  if (object && object.type === "spectroscope-node") {
    if (isNearEquipment()) {
      toggleSpectroscopeNode(object.nodeIndex);
      selectedObjectId = object.id;
      updateSpectroscopeNodeReadout(object);
    } else {
      closeEquipmentPanel();
      selectedObjectId = object.id;
      objectName.textContent = "SPECTROSCOPE OUT OF RANGE";
      objectDescription.textContent = "Move closer to the station before activating its nodes.";
    }
    drawScene();
    return;
  }

  closeEquipmentPanel();
  showSelectedObject(object);
  drawScene();
}

function isNearEquipment() {
  const equipment = interactiveObjects.find((object) => object.type === "equipment");
  if (!equipment || !viewportWidth || !viewportHeight) {
    return false;
  }
  const distanceX = (submersible.x - equipment.x) * viewportWidth;
  const distanceY = (submersible.y - equipment.y) * viewportHeight;
  return Math.hypot(distanceX, distanceY) <= Math.min(viewportWidth, viewportHeight) * 0.18;
}

function openEquipmentPanel() {
  equipmentOpen = true;
  equipmentPanel.hidden = false;
  viewport.classList.add("equipment-active");
  levelProgress.stationAccessed = true;
  updateLevelObjectives();
  const equipment = interactiveObjects.find((object) => object.type === "equipment");
  selectedObjectId = equipment.id;
  objectName.textContent = equipment.name;
  objectDescription.textContent = equipment.description;
  updateEquipmentControls();
  drawScene();
}

function closeEquipmentPanel() {
  equipmentOpen = false;
  equipmentPanel.hidden = true;
  viewport.classList.remove("equipment-active");
}

function updateEquipmentRange() {
  const equipment = interactiveObjects.find((object) => object.type === "equipment");
  const selectedNode = interactiveObjects.find(
    (object) => object.id === selectedObjectId && object.type === "spectroscope-node"
  );
  const inRange = isNearEquipment();

  if (equipmentOpen && !inRange) {
    closeEquipmentPanel();
  }
  if (selectedNode) {
    if (inRange) {
      updateSpectroscopeNodeReadout(selectedNode);
    } else if (objectName.textContent !== "SPECTROSCOPE OUT OF RANGE") {
      objectName.textContent = "SPECTROSCOPE OUT OF RANGE";
      objectDescription.textContent = "Move closer to the station before activating its nodes.";
    }
    return;
  }
  if (selectedObjectId !== equipment.id) {
    return;
  }

  const name = inRange ? "SPECTROSCOPE IN RANGE" : "SPECTROSCOPE OUT OF RANGE";
  const description = inRange
    ? "Click the station to access its chambers and ballast controls."
    : "Move closer to the station before opening its controls.";
  if (objectName.textContent !== name) {
    objectName.textContent = name;
    objectDescription.textContent = description;
  }
}

function updateEquipmentControls() {
  const ballastLabels = ["ASCENT", "LIGHT", "NEUTRAL", "HEAVY", "DESCENT"];
  ballastValue.textContent = ballastLabels[ballastSetting];
  ballastLevelDisplay.textContent = `${ballastSetting} / 4`;
  ballastDecrease.disabled = ballastSetting === 0;
  ballastIncrease.disabled = ballastSetting === 4;

  chamberButtons.forEach((button, index) => {
    button.setAttribute("aria-pressed", String(chamberActive[index]));
    button.classList.toggle("is-active", chamberActive[index]);
    button.querySelector(".chamber-state").textContent = chamberActive[index]
      ? "ANALYZING"
      : "STANDBY";
  });

  const activeCount = chamberActive.filter(Boolean).length;
  equipmentStatus.textContent =
    `Ballast ${ballastLabels[ballastSetting].toLowerCase()} · ${activeCount} chamber${activeCount === 1 ? "" : "s"} active`;
  updateSpectroscopeControls();
}

function updateRoomFrictionControls() {
  const isZeroFriction = roomFrictionMode === "zero-friction";
  roomStateIndicator.classList.toggle("is-high-friction", !isZeroFriction);
  roomStateIndicator.classList.toggle("is-zero-friction", isZeroFriction);
  roomStateDisplay.textContent = isZeroFriction
    ? "ZERO FRICTION · GLIDING"
    : "HIGH FRICTION · QUICK BRAKING";
  roomFrictionControls.classList.toggle("is-zero-friction", isZeroFriction);
  roomFrictionStatus.textContent = isZeroFriction ? "ZERO FRICTION" : "HIGH FRICTION";
  roomFrictionDescription.textContent = isZeroFriction
    ? "Momentum persists after thrust stops. Press F to switch."
    : "Strong drag quickly slows the submersible. Press F to switch.";
  roomFrictionToggle.textContent = isZeroFriction
    ? "SWITCH TO HIGH FRICTION"
    : "SWITCH TO ZERO FRICTION";
  roomFrictionToggle.setAttribute("aria-pressed", String(isZeroFriction));
}

function toggleRoomFriction() {
  roomFrictionMode = roomFrictionMode === "high-friction" ? "zero-friction" : "high-friction";
  levelProgress.frictionModesUsed.add(roomFrictionMode);
  if (currentLevel === 2) {
    levelTwoProgress.frictionSwitched = true;
    updateLevelTwoObjectives();
  }
  updateRoomFrictionControls();
  updateLevelObjectives();
  drawScene();
  requestGameLoop();
}

function updateLevelObjectives() {
  const completedObjectives = {
    "station-access": levelProgress.stationAccessed,
    "friction-cycle": levelProgress.frictionModesUsed.size === 2,
    "sample-chamber": levelProgress.sampleChamberActivated,
    "node-link": levelProgress.nodesConnected,
    "light-bands": levelProgress.lightBandsGenerated,
    "element-locks": levelProgress.identifiedElements.size === elementPatterns.length,
  };
  let completedCount = 0;
  levelObjectiveItems.forEach((item) => {
    const completed = completedObjectives[item.dataset.levelObjective];
    item.classList.toggle("is-complete", completed);
    item.querySelector(".objective-state").textContent = completed ? "COMPLETE" : "INCOMPLETE";
    if (completed) {
      completedCount += 1;
    }
  });

  levelObjectiveProgress.value = completedCount;
  levelObjectiveCount.textContent = `${completedCount} / ${levelObjectiveItems.length} COMPLETE`;
  if (completedCount === levelObjectiveItems.length && !levelComplete) {
    levelComplete = true;
    levelCompletion.hidden = false;
  }
}

function updateLevelTwoObjectives() {
  const completedObjectives = {
    "node-chain": levelTwoProgress.nodeChainConnected,
    "array-dispersion": levelTwoProgress.arrayDispersionGenerated,
    "element-locks": levelTwoProgress.identifiedElements.size === elementPatterns.length,
    "navigation-mastery": levelTwoProgress.frictionSwitched && levelTwoProgress.surgeUsed,
  };
  let completedCount = 0;
  levelTwoObjectiveItems.forEach((item) => {
    const completed = completedObjectives[item.dataset.levelTwoObjective];
    item.classList.toggle("is-complete", completed);
    item.querySelector(".objective-state").textContent = completed ? "COMPLETE" : "INCOMPLETE";
    if (completed) {
      completedCount += 1;
    }
  });

  levelTwoObjectiveProgress.value = completedCount;
  levelTwoObjectiveCount.textContent = `${completedCount} / ${levelTwoObjectiveItems.length} COMPLETE`;
  if (
    currentLevel === 2 &&
    completedCount === levelTwoObjectiveItems.length &&
    !levelTwoComplete
  ) {
    levelTwoComplete = true;
    levelTwoCompletion.hidden = false;
  }
}

function startLevelTwo() {
  if (!levelComplete || currentLevel !== 1) {
    return;
  }

  currentLevel = 2;
  levelTwoObjectives.hidden = false;
  depthHazardIndicator.hidden = false;
  repositionIndicator.hidden = false;
  levelTwoControlHint.hidden = false;
  depthHazardTime = 0;
  depthHazardCooldown = 0;
  repositionState.active = false;
  repositionState.elapsed = 0;
  repositionState.cooldown = 0;
  repositionState.buffered = 0;
  repositionState.bufferedTarget = null;
  repositionState.ringTime = 0;
  repositionTrail.length = 0;
  startLevelTwoButton.disabled = true;
  startLevelTwoButton.textContent = "LEVEL 2 ACTIVE";
  spectroscopeNodes.fill(false);
  lightEmissionActive = false;
  dispersionProgress = 0;
  bandsGenerated = false;
  absorptionResolved = false;
  absorptionFeedbackMessage = "Waiting for generated light bands.";
  lastProgressStage = -1;
  levelTwoProgress.nodeChainConnected = false;
  levelTwoProgress.arrayDispersionGenerated = false;
  levelTwoProgress.identifiedElements.clear();
  levelTwoProgress.frictionSwitched = false;
  levelTwoProgress.surgeUsed = false;
  absorptionSampleIndex = 0;
  lastAttemptedElementId = null;
  levelTwoComplete = false;
  updateDepthHazardIndicator();
  updateRepositionIndicator();
  updateSpectroscopeControls();
  updateAbsorptionControls();
  updateLevelTwoObjectives();
  canvas.focus({ preventScroll: true });
  drawScene();
  requestGameLoop();
}

function updateSpectroscopeControls() {
  const requiredNodeCount = getRequiredNodeCount();
  const activeCount = getActiveNodeCount();
  const connected = areRequiredNodesConnected();
  const isLevelTwo = currentLevel === 2;
  if (connected && !isLevelTwo) {
    levelProgress.nodesConnected = true;
  } else if (connected) {
    levelTwoProgress.nodeChainConnected = true;
  }
  nodeLinkLabel.textContent = isLevelTwo ? "FOUR-NODE LIGHT CHAIN" : "LIGHT DISPERSION LINK";
  nodeLinkStatus.textContent = isLevelTwo
    ? connected
      ? "CHAIN ON"
      : `${activeCount}/4 ACTIVE`
    : activeCount === requiredNodeCount
      ? "CONNECTED"
      : activeCount === 1
        ? "PARTIAL"
        : "OFFLINE";
  nodeLinkStatus.classList.toggle("is-connected", connected);
  dispersionStatus.textContent =
    connected
      ? isLevelTwo
        ? "FOUR-NODE CHAIN CONNECTED · READY"
        : "LIGHT PATH CONNECTED · READY"
      : isLevelTwo
        ? activeCount === 0
          ? "ACTIVATE NODE A TO BEGIN THE CHAIN"
          : `NODE ${String.fromCharCode(65 + activeCount)} UNLOCKED · CONTINUE THE CHAIN`
        : activeCount === 1
          ? "ONE NODE ACTIVE · WAITING FOR LINK"
          : "ACTIVATE BOTH NODES TO CONNECT THE LIGHT PATH";

  nodeButtons.forEach((button, index) => {
    const active = spectroscopeNodes[index];
    const available = index < requiredNodeCount;
    const locked = isLevelTwo && index > 0 && !spectroscopeNodes[index - 1];
    button.hidden = !available;
    button.disabled = !available || locked;
    button.setAttribute("aria-pressed", String(active));
    button.classList.toggle("is-active", active);
    button.querySelector(".node-state").textContent = active ? "ACTIVE" : locked ? "LOCKED" : "IDLE";
  });

  lightRunButton.disabled = !connected;
  lightRunButton.textContent = lightEmissionActive
    ? "PAUSE DISPERSION"
    : dispersionProgress > 0 && !bandsGenerated
      ? "RESUME DISPERSION"
      : bandsGenerated
        ? "RUN AGAIN"
        : "RUN DISPERSION";
  lightSourceIndicator.textContent = lightEmissionActive
    ? "SOURCE ACTIVE"
    : dispersionProgress > 0 && !bandsGenerated
      ? "SOURCE PAUSED"
      : "SOURCE IDLE";
  lightSourceIndicator.classList.toggle("is-running", lightEmissionActive);
  dispersionProgressBar.value = dispersionProgress;
  updateSpectralBandIndicators();

  if (!connected) {
    spectralFeedback.textContent = isLevelTwo
      ? "Connect Nodes A–D in sequence to enable multi-node dispersion."
      : "Connect both nodes to generate light bands.";
  } else if (lightEmissionActive) {
    const stage = Math.min(4, Math.floor(dispersionProgress * 4));
    spectralFeedback.textContent = isLevelTwo
      ? `Light travelling through the four-node array · ${stage}/4 bands emerging.`
      : `Light travelling through the nodes · ${stage}/4 bands emerging.`;
  } else if (bandsGenerated) {
    spectralFeedback.textContent = isLevelTwo
      ? "Four light bands generated through the full array."
      : "Four light bands generated successfully.";
  } else if (dispersionProgress > 0) {
    spectralFeedback.textContent = `Dispersion paused at ${Math.floor(dispersionProgress * 100)}%. Resume to finish.`;
  } else {
    spectralFeedback.textContent = isLevelTwo
      ? "Four-node chain connected. Run dispersion through the array."
      : "Nodes connected. Run dispersion to generate four bands.";
  }
  updateAbsorptionControls();
  updateLevelObjectives();
  updateLevelTwoObjectives();
}

function updateSpectralBandIndicators() {
  spectralBandElements.forEach((element, index) => {
    const threshold = 0.52 + index * 0.1;
    const isLit = !bandsGenerated && dispersionProgress >= threshold;
    element.classList.toggle("is-lit", isLit);
    element.classList.toggle("is-detected", bandsGenerated);
    element.querySelector(".band-state").textContent = bandsGenerated
      ? "DETECTED"
      : isLit
        ? "LIT"
        : "READY";
  });
}

function addAbsorptionLines(container, linePositions) {
  linePositions.forEach((position) => {
    const line = document.createElement("span");
    line.className = "absorption-line";
    line.style.setProperty("--line-position", `${position}%`);
    container.append(line);
  });
}

function getActiveIdentifiedElements() {
  return currentLevel === 2 ? levelTwoProgress.identifiedElements : levelProgress.identifiedElements;
}

function updateAbsorptionControls() {
  const sample = elementPatterns[absorptionSampleIndex];
  absorptionSampleLines.replaceChildren();
  if (bandsGenerated) {
    addAbsorptionLines(absorptionSampleLines, sample.lines);
  }
  absorptionCaption.textContent = bandsGenerated
    ? "UNKNOWN SAMPLE · Match its lines to an elemental lock."
    : "Generate all four light bands to reveal the sample.";
  absorptionState.textContent = !bandsGenerated
    ? "LOCKED"
    : absorptionResolved
      ? "MATCHED"
      : "PATTERN READY";
  absorptionState.classList.toggle("is-ready", bandsGenerated && !absorptionResolved);
  absorptionState.classList.toggle("is-matched", absorptionResolved);
  absorptionFeedback.textContent = absorptionFeedbackMessage;
  absorptionFeedback.classList.toggle("is-failure", absorptionFeedbackMessage.startsWith("Incorrect"));
  absorptionFeedback.classList.toggle("is-success", absorptionResolved);
  nextSampleButton.hidden =
    !absorptionResolved || getActiveIdentifiedElements().size === elementPatterns.length;

  elementLockButtons.forEach((button) => {
    const isCorrect = absorptionResolved && button.dataset.elementId === sample.id;
    const isIncorrect =
      !absorptionResolved &&
      absorptionFeedbackMessage.startsWith("Incorrect") &&
      button.dataset.elementId === lastAttemptedElementId;
    button.disabled = !bandsGenerated || absorptionResolved;
    button.classList.toggle("is-correct", isCorrect);
    button.classList.toggle("is-incorrect", isIncorrect);
  });
}

function matchElementLock(button) {
  if (!bandsGenerated || absorptionResolved) {
    return;
  }

  const sample = elementPatterns[absorptionSampleIndex];
  const selectedElement = button.dataset.elementId;
  lastAttemptedElementId = selectedElement;
  if (selectedElement !== sample.id) {
    absorptionFeedbackMessage = "Incorrect lock. Compare the absorption lines and try again.";
  } else {
    absorptionResolved = true;
    getActiveIdentifiedElements().add(sample.id);
    absorptionFeedbackMessage = `Correct lock. ${sample.name} absorption pattern confirmed.`;
  }
  updateAbsorptionControls();
  updateLevelObjectives();
  updateLevelTwoObjectives();
}

function advanceAbsorptionSample() {
  if (
    !absorptionResolved ||
    !bandsGenerated ||
    getActiveIdentifiedElements().size === elementPatterns.length
  ) {
    return;
  }
  absorptionSampleIndex = (absorptionSampleIndex + 1) % elementPatterns.length;
  absorptionResolved = false;
  lastAttemptedElementId = null;
  absorptionFeedbackMessage = "Compare the line pattern and select an elemental lock.";
  updateAbsorptionControls();
}

function updateLightDispersion(deltaTime) {
  if (!lightEmissionActive) {
    return;
  }

  dispersionProgress = Math.min(1, dispersionProgress + deltaTime / 2.2);
  dispersionProgressBar.value = dispersionProgress;
  updateSpectralBandIndicators();

  const stage = Math.min(4, Math.floor(dispersionProgress * 4));
  if (dispersionProgress >= 1) {
    lightEmissionActive = false;
    bandsGenerated = true;
    if (currentLevel === 2) {
      levelTwoProgress.arrayDispersionGenerated = true;
    } else {
      levelProgress.lightBandsGenerated = true;
    }
    absorptionResolved = false;
    absorptionFeedbackMessage = "Compare the line pattern and select an elemental lock.";
    lastProgressStage = 4;
    updateSpectroscopeControls();
  } else if (stage !== lastProgressStage) {
    lastProgressStage = stage;
    updateSpectroscopeControls();
  }
}

function toggleLightDispersion() {
  if (!areRequiredNodesConnected()) {
    return;
  }
  if (lightEmissionActive) {
    lightEmissionActive = false;
  } else {
    if (bandsGenerated) {
      dispersionProgress = 0;
      bandsGenerated = false;
      absorptionResolved = false;
      absorptionFeedbackMessage = "Waiting for generated light bands.";
    }
    lightEmissionActive = true;
    lastProgressStage = Math.floor(dispersionProgress * 4);
  }
  updateSpectroscopeControls();
  drawScene();
  if (lightEmissionActive) {
    requestGameLoop();
  }
}

function updateBandSpread() {
  bandSpread = Number(dispersionSpreadInput.value);
  spreadValue.textContent = `${bandSpread}%`;
  drawScene();
}

function updateSpectroscopeNodeReadout(object) {
  const letter = String.fromCharCode(65 + object.nodeIndex);
  const active = spectroscopeNodes[object.nodeIndex];
  const connected = areRequiredNodesConnected();
  const name = `SPECTROSCOPE NODE ${letter} ${active ? "ACTIVE" : "IDLE"}`;
  const description = connected
    ? bandsGenerated
      ? currentLevel === 2
        ? "All four nodes are linked and the multi-node light bands have been generated."
        : "Both nodes are linked and the light bands have been generated."
      : lightEmissionActive
        ? currentLevel === 2
          ? "All four nodes are linked and light is travelling through the array."
          : "Both nodes are linked and a light beam is travelling through them."
        : currentLevel === 2
          ? "All four nodes are linked; the multi-node light source is ready."
          : "Both nodes are linked; the light source is ready."
    : active
      ? `Node ${letter} active. Continue the sequence to connect the light path.`
      : `Node ${letter} idle. Activate the nodes${currentLevel === 2 ? " in order" : ""} to enable light dispersion.`;
  objectName.textContent = name;
  objectDescription.textContent = description;
}

function toggleSpectroscopeNode(index) {
  if (
    !isNearEquipment() ||
    index < 0 ||
    index >= getRequiredNodeCount() ||
    (currentLevel === 2 && index > 0 && !spectroscopeNodes[index - 1])
  ) {
    return;
  }
  if (currentLevel === 2 && spectroscopeNodes[index]) {
    for (let nodeIndex = index; nodeIndex < getRequiredNodeCount(); nodeIndex += 1) {
      spectroscopeNodes[nodeIndex] = false;
    }
  } else {
    spectroscopeNodes[index] = !spectroscopeNodes[index];
  }
  if (!areRequiredNodesConnected()) {
    lightEmissionActive = false;
    dispersionProgress = 0;
    bandsGenerated = false;
    absorptionResolved = false;
    absorptionFeedbackMessage = "The elemental locks are offline.";
    lastProgressStage = -1;
  }
  updateSpectroscopeControls();
  drawScene();
}

function changeBallast(amount) {
  if (!equipmentOpen || !isNearEquipment()) {
    return;
  }
  const nextSetting = Math.max(0, Math.min(4, ballastSetting + amount));
  if (nextSetting === ballastSetting) {
    return;
  }
  ballastSetting = nextSetting;
  updateEquipmentControls();
  drawScene();
  requestGameLoop();
}

function toggleChamber(button) {
  if (!equipmentOpen || !isNearEquipment()) {
    return;
  }
  const index = Number(button.dataset.chamberIndex);
  chamberActive[index] = !chamberActive[index];
  if (chamberActive[index]) {
    levelProgress.sampleChamberActivated = true;
  }
  updateEquipmentControls();
  drawScene();
}

function handleCanvasPointerMove(event) {
  updatePointerTarget(event);
}

function handleCanvasPointerLeave() {
  if (hoveredObjectId !== null) {
    hoveredObjectId = null;
    drawScene();
  }
  canvas.style.cursor = "crosshair";
}

function handleCanvasContextMenu(event) {
  if (currentLevel !== 2) {
    return;
  }
  event.preventDefault();
  canvas.focus({ preventScroll: true });
  const point = getCanvasNormalizedPoint(event);
  if (point) {
    triggerRapidReposition(point);
  }
  drawScene();
}

function drawObjectMarkers(width, height) {
  const visibleIds = new Set([selectedObjectId, hoveredObjectId]);
  interactiveObjects.forEach((object) => {
    if (!object.id || !visibleIds.has(object.id)) {
      return;
    }

    const position = getInteractiveObjectPosition(object);
    const centerX = position.x * width;
    const centerY = position.y * height;
    const radius = object.hitRadius * height * 0.78;
    const selected = object.id === selectedObjectId;
    context.save();
    context.beginPath();
    context.arc(centerX, centerY, radius, 0, Math.PI * 2);
    context.setLineDash(selected ? [] : [3, 5]);
    context.strokeStyle = selected
      ? "rgba(133, 255, 235, 0.94)"
      : "rgba(132, 229, 224, 0.68)";
    context.lineWidth = Math.max(1, height * 0.003);
    context.shadowColor = "rgba(67, 255, 230, 0.85)";
    context.shadowBlur = selected ? 12 : 7;
    context.stroke();
    context.restore();
  });
}

function drawSurgeEffects(width, height) {
  if (repositionState.ringTime <= 0 && repositionTrail.length === 0 && !repositionState.active) {
    return;
  }

  const size = Math.min(width, height) * 0.07;

  if (repositionState.ringTime > 0) {
    const ringProgress = 1 - repositionState.ringTime / 0.28;
    const ringRadius = size * (0.65 + ringProgress * 1.9);
    context.save();
    context.beginPath();
    context.arc(
      repositionState.originX * width,
      repositionState.originY * height,
      ringRadius,
      0,
      Math.PI * 2,
    );
    context.strokeStyle = `rgba(125, 255, 232, ${(1 - ringProgress) * 0.65})`;
    context.lineWidth = Math.max(1.5, size * 0.08 * (1 - ringProgress * 0.5));
    context.shadowColor = "#68ffe4";
    context.shadowBlur = size * 0.4;
    context.stroke();
    context.restore();
  }

  repositionTrail.forEach((node) => {
    const fade = Math.max(0, 1 - node.age / SURGE_TRAIL_MAX_AGE);
    context.save();
    context.translate(node.x * width, node.y * height);
    context.rotate(node.angle);
    context.beginPath();
    context.ellipse(0, 0, size * 0.92, size * 0.34, 0, 0, Math.PI * 2);
    context.fillStyle = `rgba(104, 255, 229, ${fade * 0.24})`;
    context.shadowColor = "rgba(92, 255, 228, 0.7)";
    context.shadowBlur = size * 0.35;
    context.fill();
    context.restore();
  });

  if (repositionState.active) {
    const x = submersible.x * width;
    const y = submersible.y * height;
    const surgeAngle = Math.atan2(repositionState.dirY, repositionState.dirX);
    context.save();
    context.translate(x, y);
    context.rotate(surgeAngle);
    const jet = context.createLinearGradient(-size * 2.5, 0, -size * 0.5, 0);
    jet.addColorStop(0, "rgba(104, 255, 234, 0)");
    jet.addColorStop(0.6, "rgba(116, 255, 234, 0.48)");
    jet.addColorStop(1, "rgba(222, 255, 248, 0.88)");
    context.beginPath();
    context.moveTo(-size * 0.68, -size * 0.24);
    context.lineTo(-size * 2.5, 0);
    context.lineTo(-size * 0.68, size * 0.24);
    context.closePath();
    context.fillStyle = jet;
    context.fill();
    context.restore();
  }
}

function drawSubmersible(width, height) {
  const size = Math.min(width, height) * 0.07;
  const x = submersible.x * width;
  const y = submersible.y * height;

  context.save();
  context.translate(x, y);
  context.rotate(submersible.angle);

  const headlight = context.createLinearGradient(size * 0.35, 0, size * 3.2, 0);
  headlight.addColorStop(0, "rgba(109, 255, 234, 0.18)");
  headlight.addColorStop(1, "rgba(109, 255, 234, 0)");
  context.beginPath();
  context.moveTo(size * 0.35, -size * 0.28);
  context.lineTo(size * 3.2, -size * 0.92);
  context.lineTo(size * 3.2, size * 0.92);
  context.lineTo(size * 0.35, size * 0.28);
  context.closePath();
  context.fillStyle = headlight;
  context.fill();

  context.shadowColor = "rgba(68, 242, 226, 0.75)";
  context.shadowBlur = size * 0.55;
  context.beginPath();
  context.moveTo(-size, -size * 0.3);
  context.lineTo(-size * 0.67, -size * 0.48);
  context.lineTo(-size * 0.53, -size * 0.2);
  context.lineTo(size * 0.48, -size * 0.36);
  context.quadraticCurveTo(size * 1.08, -size * 0.22, size * 1.12, 0);
  context.quadraticCurveTo(size * 1.08, size * 0.22, size * 0.48, size * 0.36);
  context.lineTo(-size * 0.53, size * 0.2);
  context.lineTo(-size * 0.67, size * 0.48);
  context.lineTo(-size, size * 0.3);
  context.closePath();

  const hull = context.createLinearGradient(0, -size * 0.5, 0, size * 0.5);
  hull.addColorStop(0, "#c8f7e9");
  hull.addColorStop(0.42, "#529c9b");
  hull.addColorStop(1, "#173e50");
  context.fillStyle = hull;
  context.fill();
  context.strokeStyle = "rgba(207, 255, 241, 0.8)";
  context.lineWidth = Math.max(1, size * 0.045);
  context.stroke();

  context.shadowBlur = 0;
  context.beginPath();
  context.arc(size * 0.28, 0, size * 0.2, 0, Math.PI * 2);
  context.fillStyle = "#14394b";
  context.fill();
  context.strokeStyle = "rgba(156, 255, 241, 0.9)";
  context.lineWidth = Math.max(1, size * 0.055);
  context.stroke();

  context.beginPath();
  context.arc(size * 1.03, 0, size * 0.08, 0, Math.PI * 2);
  context.fillStyle = "#eaffeb";
  context.shadowColor = "#8bffea";
  context.shadowBlur = size * 0.5;
  context.fill();
  context.restore();
}

window.addEventListener("keydown", handleKeyDown);
window.addEventListener("keyup", handleKeyUp);
window.addEventListener("blur", clearPressedKeys);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    clearPressedKeys();
  }
});
canvas.addEventListener("click", handleCanvasClick);
canvas.addEventListener("contextmenu", handleCanvasContextMenu);
canvas.addEventListener("pointermove", handleCanvasPointerMove);
canvas.addEventListener("pointerleave", handleCanvasPointerLeave);
equipmentClose.addEventListener("click", () => {
  closeEquipmentPanel();
  drawScene();
});
startLevelTwoButton.addEventListener("click", startLevelTwo);
roomFrictionToggle.addEventListener("click", toggleRoomFriction);
ballastDecrease.addEventListener("click", () => changeBallast(-1));
ballastIncrease.addEventListener("click", () => changeBallast(1));
chamberButtons.forEach((button) => {
  button.addEventListener("click", () => toggleChamber(button));
});
nodeButtons.forEach((button) => {
  button.addEventListener("click", () => toggleSpectroscopeNode(Number(button.dataset.nodeIndex)));
});
lightRunButton.addEventListener("click", toggleLightDispersion);
dispersionSpreadInput.addEventListener("input", updateBandSpread);
elementLockButtons.forEach((button) => {
  const element = elementPatterns.find((pattern) => pattern.id === button.dataset.elementId);
  if (element) {
    addAbsorptionLines(button.querySelector(".element-pattern"), element.lines);
  }
  button.addEventListener("click", () => matchElementLock(button));
});
nextSampleButton.addEventListener("click", advanceAbsorptionSample);
window.addEventListener("resize", resizeCanvas);
updateRoomFrictionControls();
updateEquipmentControls();
resizeCanvas();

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

function drawCollisionFeedback(width, height) {
  if (collisionFeedbackTime <= 0) {
    return;
  }
  const size = Math.min(width, height) * 0.07;
  const x = submersible.x * width;
  const y = submersible.y * height;
  const pulse = 0.7 + (0.8 - collisionFeedbackTime) * 0.35;
  const isHazardCollision = collisionHazardId !== null;
  context.save();
  context.beginPath();
  context.arc(x, y, size * pulse, 0, Math.PI * 2);
  context.setLineDash([Math.max(2, size * 0.12), Math.max(2, size * 0.1)]);
  context.lineWidth = Math.max(1.5, size * 0.06);
  context.strokeStyle = isHazardCollision
    ? "rgba(255, 111, 95, 0.96)"
    : "rgba(255, 202, 132, 0.92)";
  context.shadowColor = isHazardCollision ? "#ff5148" : "#ffb76d";
  context.shadowBlur = size * 0.42;
  context.stroke();
  context.restore();

  const object = interactiveObjects.find((entry) => entry.id === collisionObjectId);
  if (object) {
    const shape = getSolidCollisionShape(object);
    context.save();
    context.beginPath();
    context.arc(
      shape.x * width,
      shape.y * height,
      Math.max(5, shape.radius * 0.18),
      0,
      Math.PI * 2
    );
    context.fillStyle = "rgba(255, 205, 143, 0.92)";
    context.shadowColor = "#ffc17c";
    context.shadowBlur = size * 0.6;
    context.fill();
    context.restore();
  }

  const hazard = depthHazards.find((entry) => entry.id === collisionHazardId);
  if (hazard) {
    const position = getDepthHazardPosition(hazard);
    context.save();
    context.beginPath();
    context.ellipse(
      position.x * width,
      position.y * height,
      hazard.radiusX * width,
      hazard.radiusY * height,
      0,
      0,
      Math.PI * 2,
    );
    context.setLineDash([4, 4]);
    context.strokeStyle = "rgba(255, 99, 89, 0.98)";
    context.lineWidth = Math.max(2, height * 0.004);
    context.shadowColor = "#ff5148";
    context.shadowBlur = size * 0.5;
    context.stroke();
    context.restore();
  }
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

function drawDepthHazards(width, height) {
  if (currentLevel !== 2) {
    return;
  }

  depthHazards.forEach((hazard) => {
    const position = getDepthHazardPosition(hazard);
    const x = position.x * width;
    const y = position.y * height;
    const radiusX = hazard.radiusX * width;
    const radiusY = hazard.radiusY * height;
    const pulse = 0.94 + Math.sin(depthHazardTime * 2.2 + hazard.phase) * 0.06;

    context.save();
    context.globalCompositeOperation = "screen";
    context.translate(x, y);
    context.scale(radiusX, radiusY);
    const pressureGradient = context.createRadialGradient(0, 0, 0.04, 0, 0, 1);
    pressureGradient.addColorStop(0, "rgba(255, 75, 67, 0.32)");
    pressureGradient.addColorStop(0.52, "rgba(255, 117, 75, 0.2)");
    pressureGradient.addColorStop(1, "rgba(255, 97, 77, 0)");
    context.fillStyle = pressureGradient;
    context.beginPath();
    context.arc(0, 0, 1, 0, Math.PI * 2);
    context.fill();
    context.restore();

    context.save();
    context.beginPath();
    context.ellipse(x, y, radiusX * pulse, radiusY * pulse, 0, 0, Math.PI * 2);
    context.setLineDash([6, 8]);
    context.lineDashOffset = -depthHazardTime * 12;
    context.lineWidth = Math.max(1.5, height * 0.003);
    context.strokeStyle = "rgba(255, 142, 104, 0.78)";
    context.shadowColor = "#ff715d";
    context.shadowBlur = height * 0.025;
    context.stroke();
    context.setLineDash([]);
    context.font = `500 ${Math.max(7, height * 0.018)}px "DM Mono", monospace`;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = "rgba(255, 201, 168, 0.94)";
    context.fillText("CRUSHING DEPTH", x, y - radiusY * 0.14);
    context.font = `400 ${Math.max(6, height * 0.013)}px "DM Mono", monospace`;
    context.fillStyle = "rgba(255, 161, 130, 0.92)";
    context.fillText(hazard.label, x, y + radiusY * 0.19);
    context.restore();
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

function drawEquipment(width, height) {
  const station = interactiveObjects.find((object) => object.type === "equipment");
  const x = station.x * width;
  const y = station.y * height;
  const size = Math.min(width, height) * 0.14;
  const inRange = isNearEquipment();
  const glow = context.createRadialGradient(x, y, 0, x, y, size * 2.4);
  glow.addColorStop(0, inRange ? "rgba(62, 237, 223, 0.3)" : "rgba(42, 170, 192, 0.18)");
  glow.addColorStop(1, "rgba(14, 109, 145, 0)");
  context.fillStyle = glow;
  context.fillRect(x - size * 2.5, y - size * 2.5, size * 5, size * 5);

  context.save();
  context.translate(x, y);

  context.fillStyle = "#102a37";
  context.beginPath();
  context.moveTo(-size * 1.08, size * 0.52);
  context.lineTo(size * 1.08, size * 0.52);
  context.lineTo(size * 0.86, size * 0.74);
  context.lineTo(-size * 0.82, size * 0.74);
  context.closePath();
  context.fill();
  context.strokeStyle = "rgba(112, 220, 216, 0.74)";
  context.lineWidth = Math.max(1, size * 0.035);
  context.stroke();

  context.fillStyle = "#163643";
  context.fillRect(-size * 0.88, -size * 0.53, size * 1.76, size * 1.03);
  context.strokeStyle = "rgba(112, 220, 216, 0.82)";
  context.strokeRect(-size * 0.88, -size * 0.53, size * 1.76, size * 1.03);

  drawEquipmentChamber(-size * 0.56, chamberActive[0], size);
  drawEquipmentChamber(size * 0.56, chamberActive[1], size);
  drawSpectroscopeLink(size);

  const lens = context.createRadialGradient(0, -size * 0.1, size * 0.02, 0, -size * 0.1, size * 0.28);
  lens.addColorStop(0, "#dbfff5");
  lens.addColorStop(0.35, "#61e9dc");
  lens.addColorStop(1, "rgba(26, 123, 151, 0.4)");
  context.beginPath();
  context.arc(0, -size * 0.1, size * 0.24, 0, Math.PI * 2);
  context.fillStyle = lens;
  context.shadowColor = "#58f4dc";
  context.shadowBlur = inRange ? size * 0.42 : size * 0.2;
  context.fill();
  context.shadowBlur = 0;
  context.strokeStyle = "rgba(205, 255, 242, 0.85)";
  context.lineWidth = Math.max(1, size * 0.035);
  context.stroke();
  drawEquipmentLinkStatus(size);
  drawSpectralDispersion(size);
  for (let index = 0; index < getRequiredNodeCount(); index += 1) {
    drawSpectroscopeNode(index, size);
  }

  context.font = `500 ${Math.max(6, size * 0.105)}px "DM Mono", monospace`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = "rgba(186, 233, 226, 0.8)";
  context.fillText(`BALLAST ${ballastSetting}/4`, 0, size * 0.31);
  for (let index = 0; index < 4; index += 1) {
    const barX = (index - 1.5) * size * 0.16;
    context.fillStyle = index < ballastSetting ? "#75e9d8" : "rgba(90, 139, 150, 0.42)";
    context.fillRect(barX, size * 0.4, size * 0.11, size * 0.045);
  }
  context.restore();

  context.font = `500 ${Math.max(7, size * 0.13)}px "DM Mono", monospace`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = inRange ? "#aaffed" : "rgba(194, 224, 222, 0.82)";
  context.fillText("CHAMBER / BALLAST", x, y - size * 1.22);
  context.fillStyle = inRange ? "#76e5d4" : "rgba(144, 187, 194, 0.72)";
  context.font = `400 ${Math.max(6, size * 0.095)}px "DM Mono", monospace`;
  context.fillText(inRange ? "CLICK TO OPERATE" : "SPECTROSCOPE STATION", x, y - size * 1.02);
}

function drawEquipmentLinkStatus(size) {
  const activeCount = getActiveNodeCount();
  const connected = areRequiredNodesConnected();
  const label = currentLevel === 2
    ? connected
      ? "4-NODE CHAIN"
      : `${activeCount}/4 NODES`
    : connected
      ? "LINK ON"
      : activeCount === 1
        ? "LINK WAIT"
        : "LINK OFF";
  context.save();
  context.font = `500 ${Math.max(6, size * 0.085)}px "DM Mono", monospace`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = connected
    ? "#9dffe7"
    : activeCount === 1
      ? "#94d5d0"
      : "rgba(140, 180, 187, 0.75)";
  context.fillText(label, 0, -size * 0.38);
  context.restore();
}

function drawSpectroscopeLink(size) {
  const requiredNodeCount = getRequiredNodeCount();
  const offsets = Array.from(
    { length: requiredNodeCount },
    (_, index) => getSpectroscopeNodeOffset(index, size),
  );
  const segmentCount = requiredNodeCount - 1;
  context.save();
  context.lineWidth = Math.max(1, size * 0.055);
  for (let index = 0; index < segmentCount; index += 1) {
    const start = offsets[index];
    const end = offsets[index + 1];
    context.beginPath();
    context.moveTo(start.x, start.y);
    context.lineTo(end.x, end.y);
    context.strokeStyle = "rgba(98, 144, 155, 0.36)";
    context.stroke();

    if (spectroscopeNodes[index] && spectroscopeNodes[index + 1]) {
      const activeLink = context.createLinearGradient(start.x, start.y, end.x, end.y);
      activeLink.addColorStop(0, "#5fffe1");
      activeLink.addColorStop(0.5, "#e0fff3");
      activeLink.addColorStop(1, "#62dfff");
      context.beginPath();
      context.moveTo(start.x, start.y);
      context.lineTo(end.x, end.y);
      context.strokeStyle = activeLink;
      context.shadowColor = "#62ffe5";
      context.shadowBlur = size * 0.32;
      context.stroke();
      context.shadowBlur = 0;
    }
  }

  if (lightEmissionActive && areRequiredNodesConnected()) {
    const routeProgress = Math.min(dispersionProgress * segmentCount, segmentCount - 0.001);
    const segmentIndex = Math.floor(routeProgress);
    const segmentProgress = routeProgress - segmentIndex;
    const start = offsets[segmentIndex];
    const end = offsets[segmentIndex + 1];
    const pulseX = start.x + (end.x - start.x) * segmentProgress;
    const pulseY = start.y + (end.y - start.y) * segmentProgress;
    const pulseGlow = context.createRadialGradient(pulseX, pulseY, 0, pulseX, pulseY, size * 0.2);
    pulseGlow.addColorStop(0, "rgba(242, 255, 248, 1)");
    pulseGlow.addColorStop(0.25, "rgba(103, 255, 229, 0.95)");
    pulseGlow.addColorStop(1, "rgba(84, 224, 255, 0)");
    context.fillStyle = pulseGlow;
    context.beginPath();
    context.arc(pulseX, pulseY, size * 0.2, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();
}

function drawSpectroscopeNode(index, size) {
  const active = spectroscopeNodes[index];
  const { x, y } = getSpectroscopeNodeOffset(index, size);
  const radius = size * 0.13;

  context.save();
  const glow = context.createRadialGradient(x, y, 0, x, y, radius * 2.4);
  glow.addColorStop(0, active ? "rgba(112, 255, 229, 0.72)" : "rgba(91, 178, 191, 0.12)");
  glow.addColorStop(1, "rgba(61, 180, 193, 0)");
  context.fillStyle = glow;
  context.fillRect(x - radius * 2.4, y - radius * 2.4, radius * 4.8, radius * 4.8);

  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.fillStyle = active ? "#48d9cb" : "#1c4351";
  context.fill();
  context.strokeStyle = active ? "#c4fff1" : "rgba(119, 190, 197, 0.75)";
  context.lineWidth = Math.max(1, size * 0.025);
  context.shadowColor = active ? "#5effe1" : "transparent";
  context.shadowBlur = active ? size * 0.3 : 0;
  context.stroke();

  context.beginPath();
  context.arc(x, y, radius * 0.36, 0, Math.PI * 2);
  context.fillStyle = active ? "#effff7" : "#7198a0";
  context.fill();

  context.font = `500 ${Math.max(6, size * 0.1)}px "DM Mono", monospace`;
  context.textBaseline = "middle";
  context.textAlign = x < 0 ? "right" : "left";
  context.fillStyle = active ? "#c8fff2" : "rgba(162, 202, 207, 0.82)";
  context.fillText(
    String.fromCharCode(65 + index),
    x + (x < 0 ? -1 : 1) * radius * 1.7,
    y,
  );
  context.restore();
}

function drawSpectralDispersion(size) {
  if (!areRequiredNodesConnected()) {
    return;
  }

  const rays = [
    { angle: -0.62, color: "195, 139, 255" },
    { angle: -0.24, color: "107, 191, 255" },
    { angle: 0.16, color: "117, 255, 176" },
    { angle: 0.55, color: "255, 139, 115" },
  ];
  const generating = lightEmissionActive || dispersionProgress > 0 || bandsGenerated;
  const travel = bandsGenerated
    ? 1
    : generating
      ? Math.max(0.04, Math.min(1, (dispersionProgress - 0.22) / 0.78))
      : 1;
  const intensity = generating ? 0.3 + travel * 0.68 : 0.2;
  const spread = 0.7 + (bandSpread / 100) * 0.65;
  const startX = size * 0.16;
  const startY = -size * 0.1;

  context.save();
  context.globalCompositeOperation = "screen";
  context.lineWidth = Math.max(1, size * (bandsGenerated ? 0.028 : 0.02));
  context.shadowBlur = bandsGenerated ? size * 0.25 : size * 0.12;
  rays.forEach((ray) => {
    const endX = startX + size * (0.82 + (bandSpread / 100) * 0.42) * travel;
    const endY = startY + size * ray.angle * spread * travel;
    const color = `rgba(${ray.color}, ${intensity})`;
    context.beginPath();
    context.moveTo(startX, startY);
    context.lineTo(endX, endY);
    context.strokeStyle = color;
    context.shadowColor = color;
    context.stroke();

    if (generating && travel > 0.08) {
      const particleRadius = size * 0.045;
      const particleX = startX + (endX - startX) * 0.94;
      const particleY = startY + (endY - startY) * 0.94;
      context.beginPath();
      context.arc(particleX, particleY, particleRadius, 0, Math.PI * 2);
      context.fillStyle = `rgba(${ray.color}, ${Math.min(1, intensity + 0.15)})`;
      context.shadowColor = color;
      context.shadowBlur = size * 0.22;
      context.fill();
    }
  });
  context.restore();
}

function drawEquipmentChamber(x, active, size) {
  const chamberWidth = size * 0.34;
  const top = -size * 0.82;
  const bottom = -size * 0.02;
  const chamberHeight = bottom - top;

  if (active) {
    const chamberGlow = context.createRadialGradient(
      x,
      top + chamberHeight * 0.58,
      0,
      x,
      top + chamberHeight * 0.58,
      chamberWidth * 1.8
    );
    chamberGlow.addColorStop(0, "rgba(79, 255, 231, 0.44)");
    chamberGlow.addColorStop(1, "rgba(33, 180, 193, 0)");
    context.fillStyle = chamberGlow;
    context.fillRect(x - chamberWidth * 2, top, chamberWidth * 4, chamberHeight);
  }

  context.beginPath();
  context.moveTo(x - chamberWidth * 0.5, top + chamberWidth * 0.16);
  context.lineTo(x - chamberWidth * 0.5, bottom - chamberWidth * 0.12);
  context.quadraticCurveTo(x, bottom + chamberWidth * 0.12, x + chamberWidth * 0.5, bottom - chamberWidth * 0.12);
  context.lineTo(x + chamberWidth * 0.5, top + chamberWidth * 0.16);
  context.ellipse(x, top + chamberWidth * 0.16, chamberWidth * 0.5, chamberWidth * 0.16, 0, 0, Math.PI * 2);
  context.closePath();
  context.fillStyle = "rgba(62, 191, 208, 0.2)";
  context.fill();

  const liquidHeight = chamberHeight * (active ? 0.66 : 0.2);
  context.fillStyle = active ? "rgba(92, 255, 226, 0.76)" : "rgba(62, 160, 190, 0.52)";
  context.fillRect(
    x - chamberWidth * 0.34,
    bottom - liquidHeight,
    chamberWidth * 0.68,
    liquidHeight
  );

  context.beginPath();
  context.moveTo(x - chamberWidth * 0.5, top + chamberWidth * 0.16);
  context.lineTo(x - chamberWidth * 0.5, bottom - chamberWidth * 0.12);
  context.quadraticCurveTo(x, bottom + chamberWidth * 0.12, x + chamberWidth * 0.5, bottom - chamberWidth * 0.12);
  context.lineTo(x + chamberWidth * 0.5, top + chamberWidth * 0.16);
  context.ellipse(x, top + chamberWidth * 0.16, chamberWidth * 0.5, chamberWidth * 0.16, 0, 0, Math.PI * 2);
  context.closePath();
  context.strokeStyle = active ? "#a4fff0" : "rgba(118, 210, 218, 0.78)";
  context.lineWidth = Math.max(1, size * 0.025);
  context.stroke();

  context.beginPath();
  context.arc(x, bottom - chamberWidth * 0.1, size * 0.045, 0, Math.PI * 2);
  context.fillStyle = active ? "#dffff4" : "#547f8b";
  context.fill();
}

// Phase 17: Game HUD, Start Screen, Instructions & Level Selection
const hudLevelBadge = document.querySelector("#hud-level-badge");
const hudObjectiveSummary = document.querySelector("#hud-objective-summary");
const hudMenuBtn = document.querySelector("#hud-menu-btn");
const hudLevelsBtn = document.querySelector("#hud-levels-btn");
const hudInstructionsBtn = document.querySelector("#hud-instructions-btn");
const startScreen = document.querySelector("#start-screen");
const levelSelectMenu = document.querySelector("#level-select-menu");
const instructionsMenu = document.querySelector("#instructions-menu");
const startGameBtn = document.querySelector("#start-game-btn");
const openLevelsBtn = document.querySelector("#open-levels-btn");
const openInstructionsBtn = document.querySelector("#open-instructions-btn");
const selectLevel1Btn = document.querySelector("#select-level-1-btn");
const selectLevel2Btn = document.querySelector("#select-level-2-btn");
const closeLevelsBtn = document.querySelector("#close-levels-btn");
const closeInstructionsBtn = document.querySelector("#close-instructions-btn");

let returnToStartScreen = true;

function updateHudSummary() {
  if (!hudLevelBadge || !hudObjectiveSummary) {
    return;
  }
  if (currentLevel === 2) {
    hudLevelBadge.textContent = "LEVEL 02 · ARRAY";
    hudObjectiveSummary.textContent = levelTwoObjectiveCount
      ? `${levelTwoObjectiveCount.textContent.replace(" COMPLETE", "")} OBJECTIVES`
      : "0 / 4 OBJECTIVES";
  } else {
    hudLevelBadge.textContent = "LEVEL 01 · TRENCH";
    hudObjectiveSummary.textContent = levelObjectiveCount
      ? `${levelObjectiveCount.textContent.replace(" COMPLETE", "")} OBJECTIVES`
      : "0 / 5 OBJECTIVES";
  }
}

function hideAllMenus() {
  if (startScreen) startScreen.hidden = true;
  if (levelSelectMenu) levelSelectMenu.hidden = true;
  if (instructionsMenu) instructionsMenu.hidden = true;
  canvas.focus({ preventScroll: true });
}

function openMenuOverlay(overlay, fromStartScreen = false) {
  returnToStartScreen = fromStartScreen;
  if (startScreen) startScreen.hidden = overlay !== startScreen;
  if (levelSelectMenu) levelSelectMenu.hidden = overlay !== levelSelectMenu;
  if (instructionsMenu) instructionsMenu.hidden = overlay !== instructionsMenu;
}

function closeSubMenu() {
  if (returnToStartScreen) {
    openMenuOverlay(startScreen, true);
  } else {
    hideAllMenus();
  }
}

if (startGameBtn) {
  startGameBtn.addEventListener("click", () => {
    hideAllMenus();
    updateHudSummary();
  });
}

if (openLevelsBtn) {
  openLevelsBtn.addEventListener("click", () => openMenuOverlay(levelSelectMenu, true));
}

if (openInstructionsBtn) {
  openInstructionsBtn.addEventListener("click", () => openMenuOverlay(instructionsMenu, true));
}

if (hudMenuBtn) {
  hudMenuBtn.addEventListener("click", () => openMenuOverlay(startScreen, true));
}

if (hudLevelsBtn) {
  hudLevelsBtn.addEventListener("click", () => openMenuOverlay(levelSelectMenu, false));
}

if (hudInstructionsBtn) {
  hudInstructionsBtn.addEventListener("click", () => openMenuOverlay(instructionsMenu, false));
}

if (closeLevelsBtn) {
  closeLevelsBtn.addEventListener("click", closeSubMenu);
}

if (closeInstructionsBtn) {
  closeInstructionsBtn.addEventListener("click", closeSubMenu);
}

if (selectLevel1Btn) {
  selectLevel1Btn.addEventListener("click", () => {
    currentLevel = 1;
    if (levelTwoObjectives) levelTwoObjectives.hidden = true;
    if (depthHazardIndicator) depthHazardIndicator.hidden = true;
    if (repositionIndicator) repositionIndicator.hidden = true;
    if (levelTwoControlHint) levelTwoControlHint.hidden = true;
    hideAllMenus();
    updateSpectroscopeControls();
    updateAbsorptionControls();
    updateLevelObjectives();
    updateHudSummary();
    drawScene();
    requestGameLoop();
  });
}

if (selectLevel2Btn) {
  selectLevel2Btn.addEventListener("click", () => {
    levelComplete = true;
    currentLevel = 1;
    startLevelTwo();
    hideAllMenus();
    updateHudSummary();
  });
}

updateHudSummary();

// Phase 18: Win/Lose Screens, Scoring, Sound Effects & Instant Restart
const hudScore = document.querySelector("#hud-score");
const hudHull = document.querySelector("#hud-hull");
const hudRestartBtn = document.querySelector("#hud-restart-btn");
const winScreen = document.querySelector("#win-screen");
const loseScreen = document.querySelector("#lose-screen");
const winScoreDisplay = document.querySelector("#win-score");
const loseScoreDisplay = document.querySelector("#lose-score");
const winRestartBtn = document.querySelector("#win-restart-btn");
const winMenuBtn = document.querySelector("#win-menu-btn");
const loseRestartBtn = document.querySelector("#lose-restart-btn");
const loseMenuBtn = document.querySelector("#lose-menu-btn");

let gameScore = 0;
let hullIntegrity = 100;
let audioCtx = null;

function playSound(type) {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;

    if (type === "surge") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.16);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.18);
    } else if (type === "lock") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(660, now + 0.08);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.start(now);
      osc.stop(now + 0.22);
    } else if (type === "hazard") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.24);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    } else if (type === "win") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(554, now + 0.1);
      osc.frequency.setValueAtTime(659, now + 0.2);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.45);
    } else if (type === "lose") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(200, now);
      osc.frequency.exponentialRampToValueAtTime(60, now + 0.4);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.start(now);
      osc.stop(now + 0.42);
    }
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
}

function updateScoreAndHullHud() {
  if (hudScore) hudScore.textContent = `SCORE ${gameScore}`;
  if (hudHull) hudHull.textContent = `HULL ${Math.max(0, hullIntegrity)}%`;
}

function addScore(points) {
  gameScore += points;
  updateScoreAndHullHud();
}

function triggerWinScreen() {
  playSound("win");
  if (winScoreDisplay) winScoreDisplay.textContent = `FINAL SCORE: ${gameScore}`;
  if (winScreen) winScreen.hidden = false;
}

function triggerLoseScreen() {
  playSound("lose");
  if (loseScoreDisplay) loseScoreDisplay.textContent = `FINAL SCORE: ${gameScore}`;
  if (loseScreen) loseScreen.hidden = false;
}

function restartCurrentLevel() {
  if (winScreen) winScreen.hidden = true;
  if (loseScreen) loseScreen.hidden = true;
  hullIntegrity = 100;
  gameScore = 0;
  updateScoreAndHullHud();

  if (currentLevel === 2) {
    levelComplete = true;
    currentLevel = 1;
    startLevelTwo();
  } else {
    currentLevel = 1;
    levelComplete = false;
    spectroscopeNodes.fill(false);
    lightEmissionActive = false;
    bandsGenerated = false;
    absorptionResolved = false;
    absorptionSampleIndex = 0;
    lastAttemptedElementId = null;
    levelProgress.nodesConnected = false;
    levelProgress.lightBandsGenerated = false;
    levelProgress.identifiedElements.clear();
    updateSpectroscopeControls();
    updateAbsorptionControls();
    updateLevelObjectives();
  }
  hideAllMenus();
  updateHudSummary();
  drawScene();
  requestGameLoop();
}

if (hudRestartBtn) hudRestartBtn.addEventListener("click", restartCurrentLevel);
if (winRestartBtn) winRestartBtn.addEventListener("click", restartCurrentLevel);
if (loseRestartBtn) loseRestartBtn.addEventListener("click", restartCurrentLevel);

if (winMenuBtn) {
  winMenuBtn.addEventListener("click", () => {
    if (winScreen) winScreen.hidden = true;
    openMenuOverlay(startScreen, true);
  });
}

if (loseMenuBtn) {
  loseMenuBtn.addEventListener("click", () => {
    if (loseScreen) loseScreen.hidden = true;
    openMenuOverlay(startScreen, true);
  });
}

const originalShowDepthHazardCollision = showDepthHazardCollision;
showDepthHazardCollision = function (hazard) {
  originalShowDepthHazardCollision(hazard);
  playSound("hazard");
  hullIntegrity = Math.max(0, hullIntegrity - 35);
  updateScoreAndHullHud();
  if (hullIntegrity <= 0) {
    triggerLoseScreen();
  }
};

const originalTriggerRapidReposition = triggerRapidReposition;
triggerRapidReposition = function (targetPoint = null) {
  const triggered = originalTriggerRapidReposition(targetPoint);
  if (triggered) {
    playSound("surge");
    addScore(75);
  }
  return triggered;
};

const originalMatchElementLock = matchElementLock;
matchElementLock = function (button) {
  const wasResolved = absorptionResolved;
  originalMatchElementLock(button);
  if (!wasResolved && absorptionResolved) {
    playSound("lock");
    addScore(250);
  }
};

const originalUpdateLevelTwoObjectives = updateLevelTwoObjectives;
updateLevelTwoObjectives = function () {
  const wasComplete = levelTwoComplete;
  originalUpdateLevelTwoObjectives();
  updateHudSummary();
  if (!wasComplete && levelTwoComplete) {
    addScore(1000);
    triggerWinScreen();
  }
};

updateScoreAndHullHud();
