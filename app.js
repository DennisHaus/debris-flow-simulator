import * as THREE from "three";

import {
  OrbitControls
} from "three/addons/controls/OrbitControls.js";

import {
  PLYLoader
} from "three/addons/loaders/PLYLoader.js";

import {
  STLLoader
} from "three/addons/loaders/STLLoader.js";

import {
  OBJLoader
} from "three/addons/loaders/OBJLoader.js";



/* -------------------------------------------------------------------------- */
/* DOM helpers                                                                */
/* -------------------------------------------------------------------------- */

function $(id) {
  const element =
    document.getElementById(id);

  if (!element) {
    throw new Error(
      `Missing HTML element: ${id}`
    );
  }

  return element;
}


const ui = {
  viewer: $("viewer"),

  particleTerrainFriction:
    $("particleTerrainFriction"),

  particleTerrainFrictionNumber:
    $("particleTerrainFrictionNumber"),

  particleParticleFriction:
    $("particleParticleFriction"),

  particleParticleFrictionNumber:
    $("particleParticleFrictionNumber"),

  particleCohesion:
    $("particleCohesion"),

  particleCohesionNumber:
    $("particleCohesionNumber"),

  startVelocity:
    $("startVelocity"),

  startVelocityNumber:
    $("startVelocityNumber"),

  simulationSpeed:
    $("simulationSpeed"),

  simulationSpeedNumber:
    $("simulationSpeedNumber"),

  startDirectionMode:
    $("startDirectionMode"),

  fixedDirectionControl:
    $("fixedDirectionControl"),

  directionAngle:
    $("directionAngle"),

  directionAngleNumber:
    $("directionAngleNumber"),

  terrainEvolutionEnabled:
    $("terrainEvolutionEnabled"),

  showChangeOverlay:
    $("showChangeOverlay"),

  showOriginalTerrain:
    $("showOriginalTerrain"),

  exportOriginalTerrainButton:
    $("exportOriginalTerrainButton"),

  exportUpdatedTerrainButton:
    $("exportUpdatedTerrainButton"),

  changeLegend:
    $("changeLegend"),

  changeOverlayScale:
    $("changeOverlayScale"),

  changeOverlayScaleNumber:
    $("changeOverlayScaleNumber"),

  erosionRate:
    $("erosionRate"),

  erosionRateNumber:
    $("erosionRateNumber"),

  depositionRate:
    $("depositionRate"),

  depositionRateNumber:
    $("depositionRateNumber"),

  erosionStartSpeed:
    $("erosionStartSpeed"),

  erosionStartSpeedNumber:
    $("erosionStartSpeedNumber"),

  depositionSpeed:
    $("depositionSpeed"),

  depositionSpeedNumber:
    $("depositionSpeedNumber"),

  terrainResolution:
    $("terrainResolution"),

  terrainResolutionNumber:
    $("terrainResolutionNumber"),

  modelScale:
    $("modelScale"),

  modelScaleNumber:
    $("modelScaleNumber"),

  verticalExaggeration:
    $("verticalExaggeration"),

  verticalExaggerationNumber:
    $("verticalExaggerationNumber"),

  depthScale:
    $("depthScale"),

  depthScaleNumber:
    $("depthScaleNumber"),

  sourceArea:
    $("sourceArea"),

  sourceAreaNumber:
    $("sourceAreaNumber"),

  sourceVolume:
    $("sourceVolume"),

  sourceVolumeNumber:
    $("sourceVolumeNumber"),

  particleDensity:
    $("particleDensity"),

  particleDensityNumber:
    $("particleDensityNumber"),

  colorMode:
    $("colorMode"),

  particleSize:
    $("particleSize"),

  particleSizeNumber:
    $("particleSizeNumber"),

  rotationX:
    $("rotationX"),

  rotationXNumber:
    $("rotationXNumber"),

  rotationY:
    $("rotationY"),

  rotationYNumber:
    $("rotationYNumber"),

  rotationZ:
    $("rotationZ"),

  rotationZNumber:
    $("rotationZNumber"),

  playButton:
    $("playButton"),

  resetButton:
    $("resetButton"),

  drawSourcePolygonButton:
    $("drawSourcePolygonButton"),

  clearSourcePolygonButton:
    $("clearSourcePolygonButton"),

  addButton:
    $("addButton"),

  resetOrientationButton:
    $("resetOrientationButton"),

  terrainButton:
    $("terrainButton"),

  exampleTerrainButton:
    $("exampleTerrainButton"),

  dropZone:
    $("dropZone"),

  modelFileInput:
    $("modelFileInput"),

  chooseModelButton:
    $("chooseModelButton"),

  status:
    $("status"),

  particleCountStatus:
    $("particleCountStatus"),

  sourceDrawingHint:
    $("sourceDrawingHintrighttemp"),

  historySlider:
    $("simulationTimelineSlider"),

  timelineTime:
    $("timelineTime"),

  materialPreset: $("materialPreset"),
  materialPresetNote: $("materialPresetNote"),
  sedimentDrained: $("sedimentDrained"),

  turbulentFriction: $("turbulentFriction"),
  turbulentFrictionNumber: $("turbulentFrictionNumber"),
  yieldStress: $("yieldStress"),
  yieldStressNumber: $("yieldStressNumber"),
  bulkDensity: $("bulkDensity"),
  bulkDensityNumber: $("bulkDensityNumber"),
  sedimentShare: $("sedimentShare"),
  sedimentShareNumber: $("sedimentShareNumber"),
  maxErosionDepth: $("maxErosionDepth"),
  maxErosionDepthNumber: $("maxErosionDepthNumber"),

  importUnits: $("importUnits"),
  cropButton: $("cropButton"),
  clearCropButton: $("clearCropButton"),
  terrainInfo: $("terrainInfo"),

  colorScaleMax: $("colorScaleMax"),
  colorScaleUnit: $("colorScaleUnit"),
  colorLegend: $("colorLegend"),
  colorLegendTitle: $("colorLegendTitle"),
  colorLegendBar: $("colorLegendBar"),
  colorLegendMid: $("colorLegendMid"),
  colorLegendMax: $("colorLegendMax"),

  sedimentReleased: $("sedimentReleased"),
  sedimentEroded: $("sedimentEroded"),
  sedimentDeposited: $("sedimentDeposited"),
  sedimentOutflow: $("sedimentOutflow"),
  sedimentMoving: $("sedimentMoving")
};


/* -------------------------------------------------------------------------- */
/* Parameters                                                                 */
/* -------------------------------------------------------------------------- */

const params = {
  // Overwritten by the default material preset.
  materialPreset: "mud",
  particleTerrainFriction: 0.08,
  particleParticleFriction: 0.3,
  particleCohesion: 0.05,
  turbulentFriction: 500,
  yieldStress: 500,
  bulkDensity: 1900,
  sedimentShare: 100,
  maxErosionDepth: 1,

  startVelocity: 0,
  simulationSpeed: 1,
  startDirectionMode: "downhill",
  directionAngle: 0,

  terrainEvolutionEnabled: true,
  showChangeOverlay: false,
  showOriginalTerrain: false,
  changeOverlayScale: 0.05,

  erosionRate: 0.6,
  depositionRate: 4,
  erosionStartSpeed: 0.45,
  depositionSpeed: 0.28,

  terrainResolution: 160,
  importUnits: "m",
  modelScale: 1,
  verticalExaggeration: 1,
  depthScale: 1,

  sourceArea: 3500,
  sourceVolume: 7000,
  particleDensity: 0.142857,

  colorMode: "velocity",
  particleSize: 2,

  rotationX: 0,
  rotationY: 0,
  rotationZ: 0,

  running: false
};


/* -------------------------------------------------------------------------- */
/* Constants                                                                  */
/* -------------------------------------------------------------------------- */

const TERRAIN_SIZE = 600;
const GRAVITY = 9.81;

const MIN_VOLUME = 1000;
const MAX_VOLUME = 500000;
const MAX_PARTICLES = 4000;

const PHYSICS_STEP = 1 / 30;
const MAX_SUBSTEPS = 8;

const PARTICLE_CLEARANCE = 0.04;
const CONTACT_TOLERANCE = 0.08;

// Thinnest flow used in the depth-dependent resistance terms, in m.
const MIN_FLOW_DEPTH = 0.1;
const INTERNAL_STATIC_FRICTION_MULTIPLIER = 1.15;
const INTERNAL_CONTACT_DAMPING = 0.15;

const INTERNAL_COHESION_REST_DISTANCE = 2.1;
const INTERNAL_COHESION_RANGE = 4.0;
const INTERNAL_COHESION_STRENGTH = 3.0;

const TERRAIN_UPDATE_INTERVAL = 0.25;
const MAX_TERRAIN_CHANGE_PER_UPDATE = 0.08;

const MIN_EROSION_SLOPE = 0.08;
const EROSION_SPEED_SCALE = 2.0;

const SETTLE_SPEED = 0.12;
const SETTLE_TIME = 0.65;

// A particle counts as settled once it stays within this fraction of its
// radius and below this speed.
const SETTLE_DISTANCE = 0.25;
const SETTLE_MAX_SPEED = 0.5;

const PARTICLE_ACTIVE = 0;
const PARTICLE_DEPOSITED = 1;
const PARTICLE_OUTFLOW = 2;

const SIM_CACHE_INTERVAL = 0.15;
const SIM_CACHE_MAX_FRAMES = 300;

const MIN_TERRAIN_RESOLUTION = 64;
const MAX_TERRAIN_RESOLUTION = 600;
const IMPORT_TERRAIN_RESOLUTION = 400;

const IMPORT_UNIT_SCALE = {
  m: 1,
  cm: 0.01,
  mm: 0.001,
  km: 1000
};

// 5 m height grid of the same terrain as example/kandersteg.stl.
const EXAMPLE_GRID_URL =
  "./example/kandersteg-grid.json";

const EXAMPLE_TERRAIN_URL =
  "./example/kandersteg.stl";


/* -------------------------------------------------------------------------- */
/* Colours                                                                    */
/* -------------------------------------------------------------------------- */

/*
  Material presets.

  particleTerrainFriction  Coulomb friction μ (tangent of the friction angle)
  turbulentFriction        Voellmy ξ in m/s²
  yieldStress              Pa, keeps thin or slow mud in place
  bulkDensity              kg/m³
  sedimentShare            % of the released volume that stays as a deposit;
                           the rest is water that drains

  μ and ξ of the muddy and liquid presets follow the values for viscous
  debris flow (0.08, 500) and hyperconcentrated flow (0.04, 500) reported in
  the review by Mikoš & Bezak (2021), doi 10.3389/feart.2020.605061. The dry
  preset uses the friction angle of dry fragmented rock, about 30°. The other
  values are plausible assumptions, not calibrated ones.
*/
const MATERIAL_PRESETS = {
  dry: {
    note:
      "Dry, fragmented rock and soil. Moves on steep slopes only and stops " +
      "as a short, thick deposit.",
    values: {
      particleTerrainFriction: 0.58,
      particleParticleFriction: 0.6,
      particleCohesion: 0,
      turbulentFriction: 1000,
      yieldStress: 0,
      bulkDensity: 1800,
      sedimentShare: 100,
      erosionRate: 0.3,
      erosionStartSpeed: 2,
      maxErosionDepth: 0.3,
      depositionRate: 4,
      depositionSpeed: 0.28
    }
  },

  mud: {
    note:
      "Water-saturated debris in a muddy matrix. Travels far, erodes its " +
      "path and stops as a lobe on gentle slopes.",
    values: {
      particleTerrainFriction: 0.08,
      particleParticleFriction: 0.3,
      particleCohesion: 0.05,
      turbulentFriction: 500,
      yieldStress: 500,
      bulkDensity: 1900,
      sedimentShare: 100,
      erosionRate: 0.6,
      erosionStartSpeed: 1,
      maxErosionDepth: 1,
      depositionRate: 4,
      depositionSpeed: 0.28
    }
  },

  liquid: {
    note:
      "Sediment-laden flood with about 25 % solids. Follows the channel, " +
      "spreads thinly and leaves little sediment; the water drains.",
    values: {
      particleTerrainFriction: 0.04,
      particleParticleFriction: 0.05,
      particleCohesion: 0,
      turbulentFriction: 500,
      yieldStress: 0,
      bulkDensity: 1400,
      sedimentShare: 40,
      erosionRate: 0.4,
      erosionStartSpeed: 1,
      maxErosionDepth: 0.5,
      depositionRate: 4,
      depositionSpeed: 0.28
    }
  }
};

const CUSTOM_MATERIAL_NOTE =
  "Your own values. Choose a preset to return to a defined material.";


const COLOR_STOPS = [
  "#4b5aa8",
  "#3f6fa8",
  "#32777f",
  "#3d9785",
  "#70b38a",
  "#abc98f",
  "#dddca0",
  "#f7f4c6"
];

// Upper end of the colour scale per mode. It stays fixed during a run, so
// colours can be compared over time and between runs.
const COLOR_SCALES = {
  velocity: { label: "VELOCITY", unit: "m/s", max: 30 },
  distance: { label: "DISTANCE TRAVELED", unit: "m", max: 500 },
  thickness: { label: "FLOW THICKNESS", unit: "m", max: 5 }
};

const COLOR_MAP =
  COLOR_STOPS.map(
    (hex) => new THREE.Color(hex)
  );


/* -------------------------------------------------------------------------- */
/* Scene                                                                      */
/* -------------------------------------------------------------------------- */

const scene =
  new THREE.Scene();

scene.background =
  new THREE.Color(0x030303);


const camera =
  new THREE.PerspectiveCamera(
    45,
    1,
    0.1,
    10000
  );

camera.position.set(
  430,
  340,
  430
);


const renderer =
  new THREE.WebGLRenderer({
    antialias: true
  });

renderer.setPixelRatio(
  Math.min(
    window.devicePixelRatio || 1,
    2
  )
);

renderer.outputColorSpace =
  THREE.SRGBColorSpace;

// No object casts a shadow, so the shadow pass is switched off.
renderer.shadowMap.enabled = false;

renderer.shadowMap.type =
  THREE.PCFSoftShadowMap;

ui.viewer.appendChild(
  renderer.domElement
);


const controls =
  new OrbitControls(
    camera,
    renderer.domElement
  );

controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.minDistance = 2;
controls.maxDistance = 5000;


scene.add(
  new THREE.HemisphereLight(
    0xd8e6ff,
    0x202020,
    1.35
  )
);


const sun =
  new THREE.DirectionalLight(
    0xffffff,
    2
  );

sun.position.set(
  220,
  420,
  160
);

sun.castShadow = true;

sun.shadow.mapSize.set(
  2048,
  2048
);

scene.add(sun);


const terrainMaterial =
  new THREE.MeshStandardMaterial({
    color: 0x777c78,
    roughness: 0.94,
    metalness: 0.02,
    side: THREE.DoubleSide
  });


const originalTerrainMaterial =
  new THREE.MeshBasicMaterial({
    color: 0xb8c4c8,
    wireframe: true,
    transparent: true,
    opacity: 0.42,
    depthTest: true,
    depthWrite: false,
    side: THREE.DoubleSide
  });


const sourceGroup =
  new THREE.Group();

scene.add(sourceGroup);


/* -------------------------------------------------------------------------- */
/* Runtime state                                                              */
/* -------------------------------------------------------------------------- */

let terrainMesh = null;
let originalTerrainMesh = null;
let terrainState = null;
let terrainSeed = 0;

/*
  Imported terrain:
  positions  Float32Array, x/y/z in the coordinates of the file
  index      triangle indices, or null for consecutive triangles
  isCloud    true when the file holds points without faces
  crop       { minX, maxX, minZ, maxZ } in rotated model coordinates
*/
let terrainModel = null;

let sourceOutline = null;
let sourceVolumeWire = null;

let particleGeometry = null;
let particleMaterial = null;
let particlePoints = null;
let particles = null;

let overlayGeometry = null;
let overlayMaterial = null;
let overlayMesh = null;

let simulationTime = 0;
let simulationAccumulator = 0;

let simulationCache = [];
let cacheCursor = -1;
let cacheAccumulator = 0;
let cachePlaybackAccumulator = 0;
let playbackMode = "live";
let historyInterval = SIM_CACHE_INTERVAL;

const sediment = {
  released: 0,
  eroded: 0,
  deposited: 0,
  drained: 0,
  outflow: 0
};

const source = {
  center: new THREE.Vector2(-50, 0),
  polygon: null
};

let sourceDraftPoints = [];
let sourceDraftOutline = null;
let sourceDrawing = false;

let cropDrawing = false;
let cropStart = null;
let cropOutline = null;

const raycaster =
  new THREE.Raycaster();

const pointer =
  new THREE.Vector2();

const scratchNormal =
  new THREE.Vector3();


/* -------------------------------------------------------------------------- */
/* Utility functions                                                          */
/* -------------------------------------------------------------------------- */

function updateSourceDrawingHint() {
  ui.sourceDrawingHint.hidden =
    !sourceDrawing && !cropDrawing;

  ui.sourceDrawingHint.textContent = cropDrawing
    ? "CLICK TWO OPPOSITE CORNERS · ESC TO CANCEL"
    : "CLICK TO ADD · DOUBLE-CLICK TO FINISH · ESC TO CANCEL";
}


function clamp(value, min, max) {
  return Math.max(
    min,
    Math.min(max, value)
  );
}


function setStatus(text) {
  ui.status.textContent = text;
}


function setPair(range, number, value) {
  range.value = String(value);
  number.value = String(value);
}


function formatNumber(value) {
  return new Intl.NumberFormat(
    "en-US",
    {
      maximumFractionDigits: 2
    }
  ).format(value);
}


function requestedParticleCount() {
  return Math.max(
    1,
    Math.round(
      params.sourceVolume *
      params.particleDensity
    )
  );
}


function updateParticleCountReadout() {
  const requested =
    requestedParticleCount();

  const simulated =
    Math.min(
      requested,
      MAX_PARTICLES
    );

  if (requested > simulated) {
    ui.particleCountStatus.textContent =
      `${formatNumber(requested)} requested · ` +
      `${formatNumber(simulated)} simulated`;
  } else {
    ui.particleCountStatus.textContent =
      `${formatNumber(simulated)} particles`;
  }
}


function bindRangeAndNumber(
  range,
  number,
  parameter,
  onInput = () => {},
  onCommit = () => {}
) {
  function update(value) {
    const numeric =
      Number(value);

    if (!Number.isFinite(numeric)) {
      return;
    }

    const min =
      Number(range.min);

    const max =
      Number(range.max);

    params[parameter] =
      clamp(
        numeric,
        min,
        max
      );

    setPair(
      range,
      number,
      params[parameter]
    );

    if (parameter in MATERIAL_PRESETS.mud.values) {
      params.materialPreset = "custom";
      updateMaterialPresetNote();
    }

    onInput(
      params[parameter]
    );
  }

  range.addEventListener(
    "input",
    () => update(range.value)
  );

  number.addEventListener(
    "input",
    () => {
      // Do not clamp while the user is still typing.
      const value = Number(number.value);

      if (
        number.value !== "" &&
        value >= Number(range.min) &&
        value <= Number(range.max)
      ) {
        update(number.value);
      }
    }
  );

  range.addEventListener(
    "change",
    () => onCommit(params[parameter])
  );

  number.addEventListener(
    "change",
    () => {
      update(
        number.value === ""
          ? params[parameter]
          : number.value
      );
      onCommit(params[parameter]);
    }
  );
}


function updateDirectionVisibility() {
  const fixedHeadingActive =
    params.startDirectionMode === "fixed";

  ui.fixedDirectionControl.classList.toggle(
    "hidden",
    !fixedHeadingActive
  );
}


function updateOriginalTerrainVisibility() {
  if (originalTerrainMesh) {
    originalTerrainMesh.visible =
      params.showOriginalTerrain;
  }
}


function updateMaterialPresetNote() {
  const preset = MATERIAL_PRESETS[params.materialPreset];

  ui.materialPreset.value = params.materialPreset;
  ui.materialPresetNote.textContent =
    preset ? preset.note : CUSTOM_MATERIAL_NOTE;
}


function applyMaterialPreset(name) {
  if (!MATERIAL_PRESETS[name]) {
    return;
  }

  params.materialPreset = name;
  Object.assign(params, MATERIAL_PRESETS[name].values);
}


function syncInterface() {
  updateMaterialPresetNote();

  const pairs = [
    [ui.turbulentFriction, ui.turbulentFrictionNumber, "turbulentFriction"],
    [ui.yieldStress, ui.yieldStressNumber, "yieldStress"],
    [ui.bulkDensity, ui.bulkDensityNumber, "bulkDensity"],
    [ui.sedimentShare, ui.sedimentShareNumber, "sedimentShare"],
    [ui.maxErosionDepth, ui.maxErosionDepthNumber, "maxErosionDepth"],
    [
      ui.particleTerrainFriction,
      ui.particleTerrainFrictionNumber,
      "particleTerrainFriction"
    ],
    [
      ui.particleParticleFriction,
      ui.particleParticleFrictionNumber,
      "particleParticleFriction"
    ],
    [
      ui.particleCohesion,
      ui.particleCohesionNumber,
      "particleCohesion"
    ],
    [
      ui.startVelocity,
      ui.startVelocityNumber,
      "startVelocity"
    ],
    [
      ui.simulationSpeed,
      ui.simulationSpeedNumber,
      "simulationSpeed"
    ],
    [
      ui.directionAngle,
      ui.directionAngleNumber,
      "directionAngle"
    ],
    [
      ui.changeOverlayScale,
      ui.changeOverlayScaleNumber,
      "changeOverlayScale"
    ],
    [
      ui.erosionRate,
      ui.erosionRateNumber,
      "erosionRate"
    ],
    [
      ui.depositionRate,
      ui.depositionRateNumber,
      "depositionRate"
    ],
    [
      ui.erosionStartSpeed,
      ui.erosionStartSpeedNumber,
      "erosionStartSpeed"
    ],
    [
      ui.depositionSpeed,
      ui.depositionSpeedNumber,
      "depositionSpeed"
    ],
    [
      ui.terrainResolution,
      ui.terrainResolutionNumber,
      "terrainResolution"
    ],
    [
      ui.modelScale,
      ui.modelScaleNumber,
      "modelScale"
    ],
    [
      ui.verticalExaggeration,
      ui.verticalExaggerationNumber,
      "verticalExaggeration"
    ],
    [
      ui.depthScale,
      ui.depthScaleNumber,
      "depthScale"
    ],
    [
      ui.sourceArea,
      ui.sourceAreaNumber,
      "sourceArea"
    ],
    [
      ui.sourceVolume,
      ui.sourceVolumeNumber,
      "sourceVolume"
    ],
    [
      ui.particleDensity,
      ui.particleDensityNumber,
      "particleDensity"
    ],
    [
      ui.particleSize,
      ui.particleSizeNumber,
      "particleSize"
    ],
    [
      ui.rotationX,
      ui.rotationXNumber,
      "rotationX"
    ],
    [
      ui.rotationY,
      ui.rotationYNumber,
      "rotationY"
    ],
    [
      ui.rotationZ,
      ui.rotationZNumber,
      "rotationZ"
    ]
  ];

  for (const [
    range,
    number,
    parameter
  ] of pairs) {
    setPair(
      range,
      number,
      params[parameter]
    );
  }

  ui.terrainEvolutionEnabled.checked =
    params.terrainEvolutionEnabled;

  ui.showChangeOverlay.checked =
    params.showChangeOverlay;

  ui.showOriginalTerrain.checked =
    params.showOriginalTerrain;

  ui.startDirectionMode.value =
    params.startDirectionMode;

  ui.colorMode.value =
    params.colorMode;

  ui.importUnits.value =
    params.importUnits;

  updateColorLegend();

  updateDirectionVisibility();
  updateOverlayVisibility();
  updateOriginalTerrainVisibility();
}


/* -------------------------------------------------------------------------- */
/* Procedural terrain                                                         */
/* -------------------------------------------------------------------------- */

function fract(value) {
  return value - Math.floor(value);
}


function hash2(x, z) {
  return fract(
    Math.sin(
      x * 127.1 +
      z * 311.7 +
      17.31 +
      terrainSeed
    ) *
    43758.5453
  );
}


function noise2(x, z) {
  const x0 = Math.floor(x);
  const z0 = Math.floor(z);

  const tx = fract(x);
  const tz = fract(z);

  const sx =
    tx * tx * (3 - 2 * tx);

  const sz =
    tz * tz * (3 - 2 * tz);

  const a = hash2(x0, z0);
  const b = hash2(x0 + 1, z0);
  const c = hash2(x0, z0 + 1);
  const d = hash2(x0 + 1, z0 + 1);

  const ab =
    THREE.MathUtils.lerp(
      a,
      b,
      sx
    );

  const cd =
    THREE.MathUtils.lerp(
      c,
      d,
      sx
    );

  return THREE.MathUtils.lerp(
    ab,
    cd,
    sz
  );
}


function fbm(x, z, octaves = 5) {
  let amplitude = 0.5;
  let frequency = 1;
  let total = 0;
  let weight = 0;

  for (
    let i = 0;
    i < octaves;
    i++
  ) {
    total +=
      noise2(
        x * frequency,
        z * frequency
      ) *
      amplitude;

    weight += amplitude;
    amplitude *= 0.5;
    frequency *= 2;
  }

  return total / weight;
}


function ridgedFbm(
  x,
  z,
  octaves = 5
) {
  let amplitude = 0.5;
  let frequency = 1;
  let total = 0;
  let normalisation = 0;

  for (
    let i = 0;
    i < octaves;
    i++
  ) {
    const noiseValue =
      noise2(
        x * frequency,
        z * frequency
      );

    const ridge =
      1 -
      Math.abs(
        2 * noiseValue - 1
      );

    total +=
      ridge *
      ridge *
      amplitude;

    normalisation +=
      amplitude;

    amplitude *= 0.5;
    frequency *= 2;
  }

  return total /
    Math.max(
      normalisation,
      0.000001
    );
}


function terrainHeightFunction(
  x,
  z,
  sizeX,
  sizeZ
) {
  const nx =
    x / sizeX;

  const nz =
    z / sizeZ;

  const warpX =
    (
      fbm(
        nx * 7 + 4.1,
        nz * 7 - 1.7,
        4
      ) -
      0.5
    ) *
    0.075;

  const warpZ =
    (
      fbm(
        nx * 7 - 3.5,
        nz * 7 + 2.4,
        4
      ) -
      0.5
    ) *
    0.075;

  const warpedX =
    nx + warpX;

  const warpedZ =
    nz + warpZ;

  const ridgeLine =
    0.035 *
      Math.sin(
        warpedX * 18 + terrainSeed
      ) +
    0.018 *
      Math.sin(
        warpedX * 43 + terrainSeed * 2
      );

  const ridgeDistance =
    warpedZ -
    ridgeLine;

  const mainRidge =
    Math.exp(
      -Math.pow(
        ridgeDistance / 0.22,
        2
      )
    );

  const ridgeVariation =
    0.58 +
    0.42 *
      fbm(
        warpedX * 5.5 + 9,
        warpedZ * 5.5 - 4,
        5
      );

  const secondaryRidge =
    0.40 *
    Math.exp(
      -Math.pow(
        (
          warpedZ +
          0.26 +
          0.04 *
            Math.sin(
              warpedX * 12
            )
        ) /
          0.15,
        2
      )
    );

  const alpineNoise =
    fbm(
      warpedX * 8 + 20,
      warpedZ * 8 - 15,
      5
    );

  const gullies =
    Math.pow(
      Math.abs(
        fbm(
          warpedX * 14 - 11,
          warpedZ * 14 + 8,
          4
        ) -
        0.5
      ) *
        2,
      1.6
    );

  let height =
    20 +
    168 *
      mainRidge *
      ridgeVariation +
    62 *
      secondaryRidge +
    34 *
      alpineNoise +
    12 *
      gullies;

  height -=
    26 *
    Math.exp(
      -Math.pow(
        (
          warpedZ -
          0.03
        ) /
          0.09,
        2
      )
    ) *
    (
      0.35 +
      0.65 *
        fbm(
          warpedX * 5,
          warpedZ * 5,
          4
        )
    );

  return Math.max(
    0,
    height
  );
}


function limitHeightfieldSlope(
  heights,
  resolution,
  sizeX,
  sizeZ,
  maximumSlopeDegrees = 45,
  passes = 32
) {
  const maximumSlope =
    Math.tan(
      THREE.MathUtils.degToRad(
        maximumSlopeDegrees
      )
    );

  const gridStepX =
    sizeX /
    Math.max(
      resolution - 1,
      1
    );

  const gridStepZ =
    sizeZ /
    Math.max(
      resolution - 1,
      1
    );

  const neighbourDirections = [
    {
      dx: 1,
      dz: 0,
      distance: gridStepX
    },
    {
      dx: 0,
      dz: 1,
      distance: gridStepZ
    },
    {
      dx: 1,
      dz: 1,
      distance: Math.hypot(
        gridStepX,
        gridStepZ
      )
    },
    {
      dx: -1,
      dz: 1,
      distance: Math.hypot(
        gridStepX,
        gridStepZ
      )
    }
  ];

  for (
    let pass = 0;
    pass < passes;
    pass++
  ) {
    let changed = false;

    for (
      let z = 0;
      z < resolution;
      z++
    ) {
      for (
        let x = 0;
        x < resolution;
        x++
      ) {
        const currentIndex =
          z * resolution + x;

        for (
          const direction of
          neighbourDirections
        ) {
          const neighbourX =
            x + direction.dx;

          const neighbourZ =
            z + direction.dz;

          if (
            neighbourX < 0 ||
            neighbourX >= resolution ||
            neighbourZ < 0 ||
            neighbourZ >= resolution
          ) {
            continue;
          }

          const neighbourIndex =
            neighbourZ *
              resolution +
            neighbourX;

          const maximumHeightDifference =
            maximumSlope *
            direction.distance;

          const difference =
            heights[currentIndex] -
            heights[neighbourIndex];

          if (
            Math.abs(difference) <=
            maximumHeightDifference
          ) {
            continue;
          }

          const excess =
            Math.abs(difference) -
            maximumHeightDifference;

          const correction =
            excess * 0.5;

          if (
            difference > 0
          ) {
            heights[currentIndex] -=
              correction;

            heights[neighbourIndex] +=
              correction;
          } else {
            heights[currentIndex] +=
              correction;

            heights[neighbourIndex] -=
              correction;
          }

          changed = true;
        }
      }
    }

    if (!changed) {
      break;
    }
  }

  let minimum =
    Infinity;

  for (const height of heights) {
    minimum =
      Math.min(
        minimum,
        height
      );
  }

  if (minimum < 0) {
    for (
      let i = 0;
      i < heights.length;
      i++
    ) {
      heights[i] -=
        minimum;
    }
  }
}


function buildHeightfield(
  resolution,
  sizeX,
  sizeZ
) {
  const heights =
    new Float32Array(
      resolution *
      resolution
    );

  for (
    let z = 0;
    z < resolution;
    z++
  ) {
    const normalizedZ =
      z /
      Math.max(
        resolution - 1,
        1
      );

    const worldZ =
      (
        normalizedZ -
        0.5
      ) *
      sizeZ;

    for (
      let x = 0;
      x < resolution;
      x++
    ) {
      const normalizedX =
        x /
        Math.max(
          resolution - 1,
          1
        );

      const worldX =
        (
          normalizedX -
          0.5
        ) *
        sizeX;

      const index =
        z * resolution + x;

      heights[index] =
        terrainHeightFunction(
          worldX,
          worldZ,
          sizeX,
          sizeZ
        ) *
        params.verticalExaggeration;
    }
  }

  limitHeightfieldSlope(
    heights,
    resolution,
    sizeX,
    sizeZ,
    45,
    32
  );

  return heights;
}


function buildTerrainGeometry(
  heights,
  resolution,
  sizeX,
  sizeZ
) {
  const positions =
    new Float32Array(
      resolution *
      resolution *
      3
    );

  for (
    let z = 0;
    z < resolution;
    z++
  ) {
    for (
      let x = 0;
      x < resolution;
      x++
    ) {
      const index =
        z * resolution + x;

      positions[index * 3] =
        (
          x / (resolution - 1) -
          0.5
        ) *
        sizeX;

      positions[index * 3 + 1] =
        heights[index];

      positions[index * 3 + 2] =
        (
          z / (resolution - 1) -
          0.5
        ) *
        sizeZ;
    }
  }

  const indices = new Uint32Array(
    (resolution - 1) * (resolution - 1) * 6
  );

  let cursor = 0;

  for (
    let z = 0;
    z < resolution - 1;
    z++
  ) {
    for (
      let x = 0;
      x < resolution - 1;
      x++
    ) {
      const a =
        z * resolution + x;

      const b =
        a + 1;

      const c =
        a + resolution;

      const d =
        c + 1;

      indices[cursor++] = a;
      indices[cursor++] = c;
      indices[cursor++] = b;
      indices[cursor++] = b;
      indices[cursor++] = c;
      indices[cursor++] = d;
    }
  }

  const geometry =
    new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(
      positions,
      3
    )
  );

  geometry.setAttribute(
    "normal",
    new THREE.BufferAttribute(
      new Float32Array(positions.length),
      3
    )
  );

  geometry.setIndex(
    new THREE.BufferAttribute(indices, 1)
  );
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();

  return geometry;
}


function updateNodeNormal(x, z) {
  const { heights, normals, resolution, sizeX, sizeZ } = terrainState;

  const x0 = Math.max(x - 1, 0);
  const x1 = Math.min(x + 1, resolution - 1);
  const z0 = Math.max(z - 1, 0);
  const z1 = Math.min(z + 1, resolution - 1);

  const nx =
    (heights[z * resolution + x0] - heights[z * resolution + x1]) /
    (((x1 - x0) * sizeX) / (resolution - 1));

  const nz =
    (heights[z0 * resolution + x] - heights[z1 * resolution + x]) /
    (((z1 - z0) * sizeZ) / (resolution - 1));

  const inverse = 1 / Math.sqrt(nx * nx + 1 + nz * nz);
  const n = (z * resolution + x) * 3;

  normals[n] = nx * inverse;
  normals[n + 1] = inverse;
  normals[n + 2] = nz * inverse;
}


function updateAllNormals() {
  const { resolution } = terrainState;

  for (let z = 0; z < resolution; z++) {
    for (let x = 0; x < resolution; x++) {
      updateNodeNormal(x, z);
    }
  }
}


/* -------------------------------------------------------------------------- */
/* Terrain creation and sampling                                              */
/* -------------------------------------------------------------------------- */

function createTerrain(
  heights,
  resolution,
  sizeX,
  sizeZ,
  sourceType = "procedural",
  toFile = proceduralToFile
) {
  if (terrainMesh) {
    scene.remove(terrainMesh);
    terrainMesh.geometry.dispose();
    terrainMesh = null;
  }

  if (originalTerrainMesh) {
    scene.remove(originalTerrainMesh);
    originalTerrainMesh.geometry.dispose();
    originalTerrainMesh = null;
  }

  const geometry =
    buildTerrainGeometry(
      heights,
      resolution,
      sizeX,
      sizeZ
    );

  terrainMesh =
    new THREE.Mesh(
      geometry,
      terrainMaterial
    );

  terrainMesh.receiveShadow = true;
  terrainMesh.castShadow = false;

  scene.add(terrainMesh);

  const originalGeometry =
    new THREE.BufferGeometry();

  originalGeometry.setAttribute(
    "position",
    geometry.getAttribute("position").clone()
  );

  originalGeometry.setIndex(geometry.index);

  originalTerrainMesh =
    new THREE.Mesh(
      originalGeometry,
      originalTerrainMaterial
    );

  originalTerrainMesh.renderOrder = 1;

  originalTerrainMesh.visible =
    params.showOriginalTerrain;

  scene.add(originalTerrainMesh);

  terrainState = {
    heights,
    originalHeights: heights.slice(),

    resolution,
    sizeX,
    sizeZ,
    sourceType,

    // Converts model coordinates back to the coordinates of the file.
    toFile,

    // Shared with the terrain mesh.
    normals: geometry.getAttribute("normal").array,

    pending: new Float32Array(heights.length),
    touched: new Set(),

    // Nodes that differ from the original terrain.
    changed: new Set(),

    evolutionTime: 0
  };

  updateAllNormals();
  createOverlay();
  fitCamera();
  updateSourceVisuals();
  updateTerrainInfo();
}


function proceduralToFile(x, y, z, target) {
  // The app is Y-up, exported files are Z-up.
  target[0] = x;
  target[1] = -z;
  target[2] = y;
}


function updateTerrainInfo() {
  const { resolution, sizeX, sizeZ } = terrainState;
  const metres = (value) =>
    value < 10
      ? value.toFixed(2)
      : Math.round(value).toLocaleString("en-US");

  ui.terrainInfo.textContent =
    `${metres(sizeX)} × ${metres(sizeZ)} m · CELL ` +
    `${(sizeX / (resolution - 1)).toPrecision(3)} × ` +
    `${(sizeZ / (resolution - 1)).toPrecision(3)} m`;
}


function requestedResolution() {
  return Math.round(
    clamp(
      params.terrainResolution,
      MIN_TERRAIN_RESOLUTION,
      MAX_TERRAIN_RESOLUTION
    )
  );
}


// Rebuilds the current terrain after a change of resolution or scale and
// keeps the source at the same place on it.
function rebuildTerrain() {
  const previous = terrainState;

  if (terrainModel) {
    modelToTerrain();
  } else {
    createProceduralTerrain();
  }

  if (previous) {
    const fx = terrainState.sizeX / previous.sizeX;
    const fz = terrainState.sizeZ / previous.sizeZ;

    source.center.set(source.center.x * fx, source.center.y * fz);

    for (const point of source.polygon || []) {
      point.set(point.x * fx, point.y * fz);
    }
  }

  resetSimulation();
}


/*
  Puts the source on a slope from which material can travel far: samples a
  coarse grid, follows the steepest descent for up to 1500 m and keeps the
  start point with the largest drop. A starting suggestion, not an
  assessment of where debris flows are released.
*/
function placeSourceOnSlope() {
  const { resolution, sizeX, sizeZ } = terrainState;
  const step = Math.max(sizeX, sizeZ) / (resolution - 1);
  const samples = 28;

  let bestDrop = 0;
  source.polygon = null;
  source.center.set(0, 0);

  for (let row = 0; row < samples; row++) {
    for (let column = 0; column < samples; column++) {
      const startX = (0.1 + (0.8 * column) / (samples - 1) - 0.5) * sizeX;
      const startZ = (0.1 + (0.8 * row) / (samples - 1) - 0.5) * sizeZ;
      const slope =
        THREE.MathUtils.radToDeg(
          Math.acos(clamp(terrainNormalAt(startX, startZ).y, 0, 1))
        );

      if (slope < 25 || slope > 42) {
        continue;
      }

      const startHeight = terrainHeightAt(startX, startZ);
      let x = startX;
      let z = startZ;
      let height = startHeight;

      for (let travelled = 0; travelled < 1500; travelled += step) {
        const normal = terrainNormalAt(x, z);
        const length = Math.hypot(normal.x, normal.z);

        if (length < 0.02) {
          break;
        }

        x += (normal.x / length) * step;
        z += (normal.z / length) * step;

        const next = terrainHeightAt(x, z);

        if (
          next >= height ||
          Math.abs(x) > sizeX * 0.48 ||
          Math.abs(z) > sizeZ * 0.48
        ) {
          break;
        }

        height = next;
      }

      if (startHeight - height > bestDrop) {
        bestDrop = startHeight - height;
        source.center.set(startX, startZ);
      }
    }
  }
}


function createProceduralTerrain() {
  const resolution =
    requestedResolution();

  const sizeX =
    TERRAIN_SIZE *
    params.modelScale;

  const sizeZ =
    TERRAIN_SIZE *
    params.modelScale *
    params.depthScale;

  const heights =
    buildHeightfield(
      resolution,
      sizeX,
      sizeZ
    );

  createTerrain(
    heights,
    resolution,
    sizeX,
    sizeZ,
    "procedural"
  );
}


function terrainGridCoordinates(x, z) {
  if (!terrainState) {
    return null;
  }

  const {
    resolution,
    sizeX,
    sizeZ
  } = terrainState;

  const normalizedX =
    clamp(
      x / sizeX + 0.5,
      0,
      1
    );

  const normalizedZ =
    clamp(
      z / sizeZ + 0.5,
      0,
      1
    );

  const gridX =
    normalizedX *
    (resolution - 1);

  const gridZ =
    normalizedZ *
    (resolution - 1);

  const x0 =
    Math.floor(gridX);

  const z0 =
    Math.floor(gridZ);

  const x1 =
    Math.min(
      x0 + 1,
      resolution - 1
    );

  const z1 =
    Math.min(
      z0 + 1,
      resolution - 1
    );

  return {
    x0,
    z0,
    x1,
    z1,
    tx: gridX - x0,
    tz: gridZ - z0
  };
}


function terrainCoordinates(x, z) {
  return terrainGridCoordinates(x, z);
}


function terrainHeightAt(x, z) {
  if (!terrainState) {
    return 0;
  }

  const {
    heights,
    resolution
  } = terrainState;

  const coordinates =
    terrainGridCoordinates(
      x,
      z
    );

  if (!coordinates) {
    return 0;
  }

  const {
    x0,
    z0,
    x1,
    z1,
    tx,
    tz
  } = coordinates;

  const h00 =
    heights[
      z0 * resolution + x0
    ];

  const h10 =
    heights[
      z0 * resolution + x1
    ];

  const h01 =
    heights[
      z1 * resolution + x0
    ];

  const h11 =
    heights[
      z1 * resolution + x1
    ];

  const h0 =
    THREE.MathUtils.lerp(
      h00,
      h10,
      tx
    );

  const h1 =
    THREE.MathUtils.lerp(
      h01,
      h11,
      tx
    );

  return THREE.MathUtils.lerp(
    h0,
    h1,
    tz
  );
}


/* -------------------------------------------------------------------------- */
/* Terrain change overlay                                                     */
/* -------------------------------------------------------------------------- */

function createOverlay() {
  if (overlayMesh) {
    scene.remove(overlayMesh);

    if (overlayGeometry) {
      overlayGeometry.dispose();
    }

    if (overlayMaterial) {
      overlayMaterial.dispose();
    }

    overlayMesh = null;
    overlayGeometry = null;
    overlayMaterial = null;
  }

  const {
    heights,
    resolution,
    sizeX,
    sizeZ
  } = terrainState;

  const positions =
    new Float32Array(
      heights.length * 3
    );

  const colors =
    new Float32Array(
      heights.length * 3
    );

  const alpha =
    new Float32Array(
      heights.length
    );

  for (
    let z = 0;
    z < resolution;
    z++
  ) {
    for (
      let x = 0;
      x < resolution;
      x++
    ) {
      const index =
        z * resolution + x;

      positions[index * 3] =
        (
          x / (resolution - 1) -
          0.5
        ) *
        sizeX;

      positions[index * 3 + 1] =
        heights[index] + 0.08;

      positions[index * 3 + 2] =
        (
          z / (resolution - 1) -
          0.5
        ) *
        sizeZ;
    }
  }

  overlayGeometry =
    new THREE.BufferGeometry();

  overlayGeometry.setIndex(
    terrainMesh.geometry.index
  );

  overlayGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(
      positions,
      3
    )
  );

  overlayGeometry.setAttribute(
    "overlayColor",
    new THREE.BufferAttribute(
      colors,
      3
    )
  );

  overlayGeometry.setAttribute(
    "overlayAlpha",
    new THREE.BufferAttribute(
      alpha,
      1
    )
  );

  overlayMaterial =
    new THREE.ShaderMaterial({
      vertexShader: `
        attribute vec3 overlayColor;
        attribute float overlayAlpha;

        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vColor = overlayColor;
          vAlpha = overlayAlpha;

          gl_Position =
            projectionMatrix *
            modelViewMatrix *
            vec4(position, 1.0);
        }
      `,

      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          if (vAlpha < 0.001) {
            discard;
          }

          gl_FragColor =
            vec4(vColor, vAlpha);
        }
      `,

      transparent: true,
      depthTest: true,
      depthWrite: false,

      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,

      side: THREE.DoubleSide
    });

  overlayMesh =
    new THREE.Mesh(
      overlayGeometry,
      overlayMaterial
    );

  overlayMesh.renderOrder = 2;

  overlayMesh.visible =
    params.showChangeOverlay;

  scene.add(overlayMesh);

  updateOverlay();
}


function updateOverlay(nodes = null) {
  // Hidden overlays are brought up to date when they are switched on.
  if (!overlayGeometry || !terrainState || !params.showChangeOverlay) {
    return;
  }

  const position = overlayGeometry.getAttribute("position");
  const color = overlayGeometry.getAttribute("overlayColor");
  const alpha = overlayGeometry.getAttribute("overlayAlpha");
  const { heights, originalHeights, sizeX, sizeZ } = terrainState;

  const scale = Math.max(params.changeOverlayScale, 0.000001);
  const offset = Math.max(0.08, Math.max(sizeX, sizeZ) * 0.0001);

  function updateNode(i) {
    const delta = heights[i] - originalHeights[i];
    const c = i * 3;

    position.array[c + 1] = heights[i] + offset;

    if (Math.abs(delta) < 0.0001) {
      alpha.array[i] = 0;
      return;
    }

    color.array[c] = delta > 0 ? 0.05 : 1;
    color.array[c + 1] = delta > 0 ? 0.35 : 0.06;
    color.array[c + 2] = delta > 0 ? 1 : 0.03;
    alpha.array[i] =
      0.1 + clamp(Math.abs(delta) / scale, 0, 1) * 0.7;
  }

  if (nodes) {
    for (const node of nodes) {
      updateNode(node);
    }
  } else {
    for (let i = 0; i < heights.length; i++) {
      updateNode(i);
    }
  }

  position.needsUpdate = true;
  color.needsUpdate = true;
  alpha.needsUpdate = true;
}


function updateOverlayVisibility() {
  params.showChangeOverlay =
    ui.showChangeOverlay.checked;

  ui.changeLegend.classList.toggle(
    "hidden",
    !params.showChangeOverlay
  );

  if (overlayMesh) {
    overlayMesh.visible =
      params.showChangeOverlay;
  }

  updateOverlay();
}


/* -------------------------------------------------------------------------- */
/* Camera                                                                     */
/* -------------------------------------------------------------------------- */

function fitCamera() {
  if (!terrainMesh) {
    return;
  }

  const box =
    terrainMesh.geometry.boundingBox;

  const size =
    box.getSize(
      new THREE.Vector3()
    );

  const center =
    box.getCenter(
      new THREE.Vector3()
    );

  const dimension =
    Math.max(
      size.x,
      size.y,
      size.z
    );

  camera.near =
    Math.max(
      0.1,
      dimension / 10000
    );

  camera.far =
    Math.max(
      10000,
      dimension * 20
    );

  camera.updateProjectionMatrix();

  camera.position.set(
    center.x + dimension * 0.72,
    center.y + dimension * 0.62,
    center.z + dimension * 0.72
  );

  controls.maxDistance =
    Math.max(5000, dimension * 8);

  controls.target.copy(center);

  controls.target.y +=
    dimension * 0.08;

  controls.update();
}


/* -------------------------------------------------------------------------- */
/* Terrain sampling                                                           */
/* -------------------------------------------------------------------------- */

function terrainNormalAt(x, z) {
  if (!terrainState) {
    return scratchNormal.set(0, 1, 0);
  }

  const { resolution, normals } = terrainState;
  const { x0, z0, x1, z1, tx, tz } = terrainGridCoordinates(x, z);

  const a = (z0 * resolution + x0) * 3;
  const b = (z0 * resolution + x1) * 3;
  const c = (z1 * resolution + x0) * 3;
  const d = (z1 * resolution + x1) * 3;

  const wa = (1 - tx) * (1 - tz);
  const wb = tx * (1 - tz);
  const wc = (1 - tx) * tz;
  const wd = tx * tz;

  return scratchNormal
    .set(
      normals[a] * wa + normals[b] * wb + normals[c] * wc + normals[d] * wd,
      normals[a + 1] * wa + normals[b + 1] * wb +
        normals[c + 1] * wc + normals[d + 1] * wd,
      normals[a + 2] * wa + normals[b + 2] * wb +
        normals[c + 2] * wc + normals[d + 2] * wd
    )
    .normalize();
}


// Updates mesh, normals and overlay for the given nodes only.
function updateTerrainNodes(nodes) {
  const { heights, resolution } = terrainState;
  const position = terrainMesh.geometry.getAttribute("position");

  for (const node of nodes) {
    position.array[node * 3 + 1] = heights[node];
  }

  for (const node of nodes) {
    const x = node % resolution;
    const z = (node - x) / resolution;

    updateNodeNormal(x, z);
    if (x > 0) updateNodeNormal(x - 1, z);
    if (x < resolution - 1) updateNodeNormal(x + 1, z);
    if (z > 0) updateNodeNormal(x, z - 1);
    if (z < resolution - 1) updateNodeNormal(x, z + 1);
  }

  position.needsUpdate = true;
  terrainMesh.geometry.getAttribute("normal").needsUpdate = true;

  updateOverlay(nodes);
}


// Restores a stored terrain state: changed nodes and their heights.
function setChangedHeights(nodes, values) {
  const { heights, originalHeights, changed } = terrainState;
  const affected = new Set(changed);

  for (const node of changed) {
    heights[node] = originalHeights[node];
  }

  changed.clear();

  for (let i = 0; i < nodes.length; i++) {
    heights[nodes[i]] = values[i];
    changed.add(nodes[i]);
    affected.add(nodes[i]);
  }

  updateTerrainNodes(affected);
}


/* -------------------------------------------------------------------------- */
/* Source visualisation                                                       */
/* -------------------------------------------------------------------------- */

function rectangularSourcePolygon() {
  const side =
    Math.sqrt(
      Math.max(
        params.sourceArea,
        1
      )
    );

  const half =
    side * 0.5;

  return [
    new THREE.Vector2(
      source.center.x - half,
      source.center.y - half
    ),

    new THREE.Vector2(
      source.center.x + half,
      source.center.y - half
    ),

    new THREE.Vector2(
      source.center.x + half,
      source.center.y + half
    ),

    new THREE.Vector2(
      source.center.x - half,
      source.center.y + half
    )
  ];
}


function sourcePolygon() {
  if (
    source.polygon &&
    source.polygon.length >= 3
  ) {
    return source.polygon;
  }

  return rectangularSourcePolygon();
}


function polygonArea(polygon) {
  let area = 0;

  for (
    let i = 0;
    i < polygon.length;
    i++
  ) {
    const a = polygon[i];

    const b =
      polygon[
        (i + 1) %
        polygon.length
      ];

    area +=
      a.x * b.y -
      b.x * a.y;
  }

  return Math.abs(area) * 0.5;
}


function polygonCentroid(polygon) {
  let area2 = 0;
  let x = 0;
  let y = 0;

  for (
    let i = 0;
    i < polygon.length;
    i++
  ) {
    const a = polygon[i];

    const b =
      polygon[
        (i + 1) %
        polygon.length
      ];

    const cross =
      a.x * b.y -
      b.x * a.y;

    area2 += cross;

    x +=
      (a.x + b.x) *
      cross;

    y +=
      (a.y + b.y) *
      cross;
  }

  if (
    Math.abs(area2) < 0.000001
  ) {
    return polygon[0].clone();
  }

  return new THREE.Vector2(
    x / (3 * area2),
    y / (3 * area2)
  );
}


function pointInPolygon(
  point,
  polygon
) {
  let inside = false;

  for (
    let i = 0,
      j = polygon.length - 1;
    i < polygon.length;
    j = i++
  ) {
    const a = polygon[i];
    const b = polygon[j];

    const denominator =
      b.y - a.y;

    const safeDenominator =
      Math.abs(denominator) < 0.0000001
        ? (
            denominator < 0
              ? -0.0000001
              : 0.0000001
          )
        : denominator;

    const intersects =
      (
        a.y > point.y
      ) !== (
        b.y > point.y
      ) &&
      point.x <
        (
          b.x - a.x
        ) *
        (
          point.y - a.y
        ) /
        safeDenominator +
        a.x;

    if (intersects) {
      inside = !inside;
    }
  }

  return inside;
}


function disposeObject(object) {
  if (!object) {
    return;
  }

  sourceGroup.remove(object);

  if (object.geometry) {
    object.geometry.dispose();
  }

  if (object.material) {
    object.material.dispose();
  }
}


function updateSourceVisuals() {
  if (!terrainState) {
    return;
  }

  disposeObject(sourceOutline);
  disposeObject(sourceVolumeWire);

  const polygon =
    sourcePolygon();

  const outlinePoints =
    polygon.map(
      (point) =>
        new THREE.Vector3(
          point.x,
          terrainHeightAt(
            point.x,
            point.y
          ) + 0.15,
          point.y
        )
    );

  const outlineGeometry =
    new THREE.BufferGeometry()
      .setFromPoints(
        outlinePoints
      );

  sourceOutline =
    new THREE.LineLoop(
      outlineGeometry,
      new THREE.LineBasicMaterial({
        color: 0xffffff
      })
    );

  sourceGroup.add(sourceOutline);

  const activeArea =
    Math.max(
      polygonArea(polygon),
      1
    );

  const height =
    Math.max(
      params.sourceVolume /
      activeArea,
      particles
        ? particles.stackHeight
        : 5
    );

  const linePoints = [];

  for (
    let i = 0;
    i < polygon.length;
    i++
  ) {
    const a = polygon[i];

    const b =
      polygon[
        (i + 1) %
        polygon.length
      ];

    const ay =
      terrainHeightAt(
        a.x,
        a.y
      ) + 0.08;

    const by =
      terrainHeightAt(
        b.x,
        b.y
      ) + 0.08;

    linePoints.push(
      new THREE.Vector3(
        a.x,
        ay,
        a.y
      ),

      new THREE.Vector3(
        b.x,
        by,
        b.y
      ),

      new THREE.Vector3(
        a.x,
        ay + height,
        a.y
      ),

      new THREE.Vector3(
        b.x,
        by + height,
        b.y
      ),

      new THREE.Vector3(
        a.x,
        ay,
        a.y
      ),

      new THREE.Vector3(
        a.x,
        ay + height,
        a.y
      )
    );
  }

  const volumeGeometry =
    new THREE.BufferGeometry()
      .setFromPoints(
        linePoints
      );

  sourceVolumeWire =
    new THREE.LineSegments(
      volumeGeometry,
      new THREE.LineBasicMaterial({
        color: 0x9eaca5,
        transparent: true,
        opacity: 0.45
      })
    );

  sourceGroup.add(sourceVolumeWire);

  sourceGroup.visible =
    !params.running;
}


/* -------------------------------------------------------------------------- */
/* Particle generation                                                        */
/* -------------------------------------------------------------------------- */

function startDirection(x, z) {
  let dx = 0;
  let dz = 1;

  if (
    params.startDirectionMode ===
    "downhill"
  ) {
    const normal =
      terrainNormalAt(
        x,
        z
      );

    dx = -normal.x;
    dz = -normal.z;
  }

  if (
    params.startDirectionMode ===
    "fixed"
  ) {
    const angle =
      THREE.MathUtils.degToRad(
        params.directionAngle
      );

    dx = Math.sin(angle);
    dz = Math.cos(angle);
  }

  if (
    params.startDirectionMode ===
    "radial"
  ) {
    dx =
      x -
      source.center.x;

    dz =
      z -
      source.center.y;

    if (
      Math.hypot(
        dx,
        dz
      ) < 0.001
    ) {
      dx = 0;
      dz = 1;
    }
  }

  const length =
    Math.hypot(
      dx,
      dz
    ) || 1;

  return new THREE.Vector2(
    dx / length,
    dz / length
  );
}


function sourceParticlePoints(count, diameter) {
  const polygon =
    sourcePolygon();

  if (
    !source.polygon ||
    source.polygon.length < 3
  ) {
    const side =
      Math.sqrt(
        Math.max(
          params.sourceArea,
          1
        )
      );

    // Never place parcels closer than one diameter; the rest is stacked.
    const grid = Math.max(
      1,
      Math.min(
        Math.ceil(Math.sqrt(count)),
        Math.floor(side / diameter)
      )
    );

    const spacing = side / grid;

    const points = [];

    for (
      let row = 0;
      row < grid;
      row++
    ) {
      for (
        let column = 0;
        column < grid;
        column++
      ) {
        if (
          points.length >= count
        ) {
          break;
        }

        points.push(
          new THREE.Vector2(
            source.center.x -
              side * 0.5 +
              spacing *
                (column + 0.5),

            source.center.y -
              side * 0.5 +
              spacing *
                (row + 0.5)
          )
        );
      }
    }

    return points;
  }

  const box =
    new THREE.Box2();

  for (const point of polygon) {
    box.expandByPoint(point);
  }

  const extent = Math.max(
    box.max.x - box.min.x,
    box.max.y - box.min.y
  );

  const grid = Math.max(
    1,
    Math.min(
      Math.ceil(Math.sqrt(count)),
      Math.floor(extent / diameter)
    )
  );

  const spacing = extent / grid;

  const points = [];

  for (
    let row = 0;
    row < grid;
    row++
  ) {
    for (
      let column = 0;
      column < grid;
      column++
    ) {
      if (
        points.length >= count
      ) {
        break;
      }

      const point =
        new THREE.Vector2(
          box.min.x +
            spacing *
              (column + 0.5),

          box.min.y +
            spacing *
              (row + 0.5)
        );

      if (
        pointInPolygon(
          point,
          polygon
        )
      ) {
        points.push(point);
      }
    }
  }

  if (
    points.length === 0
  ) {
    points.push(
      polygonCentroid(polygon)
    );
  }

  return points;
}


function generateParticles() {
  const count =
    Math.min(
      requestedParticleCount(),
      MAX_PARTICLES
    );

  const parcelVolume =
    params.sourceVolume /
    count;

  const radius =
    Math.cbrt(
      parcelVolume * 3 /
      (4 * Math.PI)
    );

  const positions =
    new Float32Array(
      count * 3
    );

  const velocities =
    new Float32Array(
      count * 3
    );

  // Last place at which the particle was seen moving.
  const anchors =
    new Float32Array(
      count * 3
    );

  const distances =
    new Float32Array(count);

  const settled =
    new Float32Array(count);

  // Sediment carried by each particle in m³.
  const volumes =
    new Float32Array(count).fill(parcelVolume);

  // Part of that volume that can stay on the terrain; the rest is water.
  const solids =
    new Float32Array(count).fill(
      parcelVolume * params.sedimentShare / 100
    );

  const states =
    new Float32Array(count);

  const sourcePoints =
    sourceParticlePoints(count, radius * 2);

  let index = 0;
  let stackHeight = 0;

  for (
    let layer = 0;
    index < count;
    layer++
  ) {
    for (
      let pointIndex = 0;
      pointIndex < sourcePoints.length &&
      index < count;
      pointIndex++
    ) {
      const x =
        sourcePoints[pointIndex].x;

      const z =
        sourcePoints[pointIndex].y;

      const terrainY =
        terrainHeightAt(
          x,
          z
        );

      const y =
        terrainY +
        radius +
        PARTICLE_CLEARANCE +
        layer *
        radius *
        2.05;

      const p =
        index * 3;

      positions[p] = x;
      positions[p + 1] = y;
      positions[p + 2] = z;

      const direction =
        startDirection(
          x,
          z
        );

      velocities[p] =
        direction.x *
        params.startVelocity;

      velocities[p + 1] = 0;

      velocities[p + 2] =
        direction.y *
        params.startVelocity;

      anchors[p] = x;
      anchors[p + 1] = y;
      anchors[p + 2] = z;

      index++;

      stackHeight =
        Math.max(
          stackHeight,
          layer *
          radius *
          2.05
        );
    }
  }

  particles = {
    count,
    positions,
    velocities,
    anchors,
    distances,
    settled,
    volumes,
    solids,
    states,
    radius,
    parcelVolume,
    stackHeight
  };

  sediment.released = params.sourceVolume;
  sediment.eroded = 0;
  sediment.deposited = 0;
  sediment.drained = 0;
  sediment.outflow = 0;

  updateParticleCountReadout();
  updateSedimentReadout();
}


function updateSedimentReadout() {
  let moving = 0;

  for (let i = 0; i < particles.count; i++) {
    if (particles.states[i] === PARTICLE_ACTIVE) {
      moving += particles.volumes[i];
    }
  }

  const cubicMetres = (value) =>
    `${Math.round(value).toLocaleString("en-US")} m³`;

  ui.sedimentReleased.textContent = cubicMetres(sediment.released);
  ui.sedimentEroded.textContent = cubicMetres(sediment.eroded);
  ui.sedimentDeposited.textContent = cubicMetres(sediment.deposited);
  ui.sedimentDrained.textContent = cubicMetres(sediment.drained);
  ui.sedimentOutflow.textContent = cubicMetres(sediment.outflow);
  ui.sedimentMoving.textContent = cubicMetres(moving);
}


/* -------------------------------------------------------------------------- */
/* Particle rendering                                                         */
/* -------------------------------------------------------------------------- */

function createParticleVisual() {
  if (particlePoints) {
    scene.remove(particlePoints);

    particleGeometry.dispose();
    particleMaterial.dispose();

    particlePoints = null;
    particleGeometry = null;
    particleMaterial = null;
  }

  particleGeometry =
    new THREE.BufferGeometry();

  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(
      particles.positions,
      3
    )
  );

  particleGeometry.setAttribute(
    "color",
    new THREE.BufferAttribute(
      new Float32Array(
        particles.count * 3
      ),
      3
    )
  );

  particleGeometry.setAttribute(
    "state",
    new THREE.BufferAttribute(particles.states, 1)
  );

  particleMaterial = new THREE.ShaderMaterial({
    uniforms: {
      size: { value: 1 },
      viewportHeight: { value: renderer.domElement.height },
      minimumPixels: { value: 3 * renderer.getPixelRatio() }
    },

    vertexShader: `
      attribute vec3 color;
      attribute float state;
      varying vec3 vColor;
      uniform float size;
      uniform float viewportHeight;
      uniform float minimumPixels;

      void main() {
        vColor = color;

        // Particles that left the model are not drawn.
        if (state > 1.5) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }

        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);

        // World-space diameter projected to pixels.
        gl_PointSize = clamp(
          size * 0.5 * viewportHeight * projectionMatrix[1][1] /
            max(0.1, -mvPosition.z),
          minimumPixels,
          40.0 * minimumPixels
        );

        gl_Position = projectionMatrix * mvPosition;
      }
    `,

    fragmentShader: `
      varying vec3 vColor;

      void main() {
        if (length(gl_PointCoord - vec2(0.5)) > 0.5) {
          discard;
        }

        gl_FragColor = vec4(vColor, 0.96);
        #include <colorspace_fragment>
      }
    `,

    transparent: true,
    depthWrite: false
  });


  particlePoints =
    new THREE.Points(
      particleGeometry,
      particleMaterial
    );

  particlePoints.frustumCulled = false;

  scene.add(particlePoints);

  updateParticleColours();
}


function colourFromMap(value, target) {
  const t =
    clamp(
      value,
      0,
      1
    );

  const scaled =
    t *
    (COLOR_MAP.length - 1);

  const index =
    Math.min(
      COLOR_MAP.length - 2,
      Math.floor(scaled)
    );

  const fraction =
    scaled - index;

  target.copy(
    COLOR_MAP[index]
  ).lerp(
    COLOR_MAP[index + 1],
    fraction
  );
}


function updateParticleColours() {
  if (!particles || !particleGeometry || !particleMaterial) {
    return;
  }

  const { count, positions, velocities, distances, volumes, states } =
    particles;

  const colours = particleGeometry.getAttribute("color");
  const maximum = COLOR_SCALES[params.colorMode].max;
  const cell = Math.max(particles.radius * 4, 5);
  const thickness = new Map();

  const cellKey = (p) =>
    Math.floor(positions[p] / cell) * 100003 +
    Math.floor(positions[p + 2] / cell);

  if (params.colorMode === "thickness") {
    for (let i = 0; i < count; i++) {
      if (states[i] === PARTICLE_ACTIVE) {
        const key = cellKey(i * 3);
        thickness.set(key, (thickness.get(key) || 0) + volumes[i]);
      }
    }
  }

  const colour = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const p = i * 3;
    let value = 0;

    if (params.colorMode === "distance") {
      value = distances[i];
    } else if (params.colorMode === "thickness") {
      value = (thickness.get(cellKey(p)) || 0) / (cell * cell);
    } else {
      value = Math.hypot(
        velocities[p],
        velocities[p + 1],
        velocities[p + 2]
      );
    }

    colourFromMap(value / maximum, colour);

    colours.array[p] = colour.r;
    colours.array[p + 1] = colour.g;
    colours.array[p + 2] = colour.b;
  }

  colours.needsUpdate = true;
  particleGeometry.getAttribute("position").needsUpdate = true;
  particleGeometry.getAttribute("state").needsUpdate = true;

  particleMaterial.uniforms.size.value =
    Math.max(particles.radius * 2 * params.particleSize, 0.15);
}


function updateColorLegend() {
  const { label, unit, max } = COLOR_SCALES[params.colorMode];

  ui.colorLegendTitle.textContent = `${label} (${unit})`;
  ui.colorLegendBar.style.background =
    `linear-gradient(90deg, ${COLOR_STOPS.join(", ")})`;
  ui.colorLegendMid.textContent = formatNumber(max / 2);
  ui.colorLegendMax.textContent = `≥ ${formatNumber(max)}`;

  ui.colorScaleMax.value = String(max);
  ui.colorScaleUnit.textContent = unit;
}


/* -------------------------------------------------------------------------- */
/* Physics                                                                    */
/* -------------------------------------------------------------------------- */

function particleSurface(x, z) {
  return (
    terrainHeightAt(
      x,
      z
    ) +
    particles.radius +
    PARTICLE_CLEARANCE
  );
}


function isNearTerrain(x, y, z) {
  return (
    y <=
    particleSurface(
      x,
      z
    ) +
    CONTACT_TOLERANCE
  );
}


// Hashed uniform grid: only particles in adjacent cells are compared.
const GRID_BUCKETS = 16384;
const gridHead = new Int32Array(GRID_BUCKETS);
let gridNext = new Int32Array(0);
let gridCells = new Int32Array(0);
let gridSize = 1;

function gridBucket(cx, cy, cz) {
  return (
    Math.imul(cx, 73856093) ^
    Math.imul(cy, 19349663) ^
    Math.imul(cz, 83492791)
  ) & (GRID_BUCKETS - 1);
}

function buildParticleGrid(size) {
  const { count, positions } = particles;

  if (gridNext.length < count) {
    gridNext = new Int32Array(count);
    gridCells = new Int32Array(count * 3);
  }

  gridSize = size;
  gridHead.fill(-1);

  for (let i = count - 1; i >= 0; i--) {
    if (particles.states[i] !== PARTICLE_ACTIVE) {
      continue;
    }

    const p = i * 3;
    const cx = Math.floor(positions[p] / size);
    const cy = Math.floor(positions[p + 1] / size);
    const cz = Math.floor(positions[p + 2] / size);
    const bucket = gridBucket(cx, cy, cz);

    gridCells[p] = cx;
    gridCells[p + 1] = cy;
    gridCells[p + 2] = cz;
    gridNext[i] = gridHead[bucket];
    gridHead[bucket] = i;
  }
}

// Calls visit(i, j) once per candidate pair, with j > i.
function forEachNeighbourPair(size, visit) {
  buildParticleGrid(size);

  for (let i = 0; i < particles.count; i++) {
    if (particles.states[i] !== PARTICLE_ACTIVE) {
      continue;
    }

    const p = i * 3;
    const cx = gridCells[p];
    const cy = gridCells[p + 1];
    const cz = gridCells[p + 2];

    for (let x = cx - 1; x <= cx + 1; x++) {
      for (let y = cy - 1; y <= cy + 1; y++) {
        for (let z = cz - 1; z <= cz + 1; z++) {
          let j = gridHead[gridBucket(x, y, z)];

          while (j !== -1) {
            const q = j * 3;

            if (
              j > i &&
              gridCells[q] === x &&
              gridCells[q + 1] === y &&
              gridCells[q + 2] === z
            ) {
              visit(i, j);
            }

            j = gridNext[j];
          }
        }
      }
    }
  }
}


function applyCohesion(dt) {
  if (
    params.particleCohesion <= 0
  ) {
    return;
  }

  const radius =
    particles.radius;

  const restDistance =
    radius *
    INTERNAL_COHESION_REST_DISTANCE;

  const range =
    radius *
    INTERNAL_COHESION_RANGE;

  forEachNeighbourPair(range, (i, j) => {
      const pi = i * 3;
      const pj = j * 3;

      const dx =
        particles.positions[pj] -
        particles.positions[pi];

      const dy =
        particles.positions[pj + 1] -
        particles.positions[pi + 1];

      const dz =
        particles.positions[pj + 2] -
        particles.positions[pi + 2];

      const distance =
        Math.hypot(
          dx,
          dy,
          dz
        );

      if (
        distance <= restDistance ||
        distance >= range ||
        distance < 0.000001
      ) {
        return;
      }

      const amount =
        (
          distance -
          restDistance
        ) /
        (
          range -
          restDistance
        );

      const impulse =
        params.particleCohesion *
        INTERNAL_COHESION_STRENGTH *
        amount *
        dt;

      const nx =
        dx / distance;

      const ny =
        dy / distance;

      const nz =
        dz / distance;

      particles.velocities[pi] +=
        nx * impulse;

      particles.velocities[pi + 1] +=
        ny * impulse;

      particles.velocities[pi + 2] +=
        nz * impulse;

      particles.velocities[pj] -=
        nx * impulse;

      particles.velocities[pj + 1] -=
        ny * impulse;

      particles.velocities[pj + 2] -=
        nz * impulse;
  });
}


/*
  Flow depth: particle volumes are spread over a plan grid (cloud in cell).
  Depth controls turbulent friction and yield stress, its gradient is the
  hydrostatic pressure that spreads the flow.
*/
const flow = {
  depth: new Float32Array(0),
  touched: [],
  columns: 0,
  rows: 0,
  cell: 1,
  value: 0,
  slopeX: 0,
  slopeZ: 0
};


function updateFlowDepth() {
  const { sizeX, sizeZ } = terrainState;

  for (const node of flow.touched) {
    flow.depth[node] = 0;
  }

  flow.touched.length = 0;

  flow.cell = Math.max(
    particles.radius * 4,
    Math.max(sizeX, sizeZ) / 1500
  );

  flow.columns = Math.ceil(sizeX / flow.cell) + 3;
  flow.rows = Math.ceil(sizeZ / flow.cell) + 3;

  if (flow.depth.length < flow.columns * flow.rows) {
    flow.depth = new Float32Array(flow.columns * flow.rows);
  }

  const area = flow.cell * flow.cell;

  for (let i = 0; i < particles.count; i++) {
    if (particles.states[i] !== PARTICLE_ACTIVE) {
      continue;
    }

    const gx = (particles.positions[i * 3] + sizeX * 0.5) / flow.cell + 1;
    const gz = (particles.positions[i * 3 + 2] + sizeZ * 0.5) / flow.cell + 1;
    const x0 = Math.floor(gx);
    const z0 = Math.floor(gz);
    const tx = gx - x0;
    const tz = gz - z0;
    const node = z0 * flow.columns + x0;
    const depth = particles.volumes[i] / area;

    flow.depth[node] += depth * (1 - tx) * (1 - tz);
    flow.depth[node + 1] += depth * tx * (1 - tz);
    flow.depth[node + flow.columns] += depth * (1 - tx) * tz;
    flow.depth[node + flow.columns + 1] += depth * tx * tz;

    flow.touched.push(
      node,
      node + 1,
      node + flow.columns,
      node + flow.columns + 1
    );
  }
}


// Writes depth and depth gradient at a position into flow.
function sampleFlowDepth(x, z) {
  const { depth, columns, cell } = flow;
  const gx = (x + terrainState.sizeX * 0.5) / cell + 1;
  const gz = (z + terrainState.sizeZ * 0.5) / cell + 1;
  const x0 = Math.floor(gx);
  const z0 = Math.floor(gz);
  const tx = gx - x0;
  const tz = gz - z0;
  const node = z0 * columns + x0;

  const a = depth[node];
  const b = depth[node + 1];
  const c = depth[node + columns];
  const d = depth[node + columns + 1];

  flow.value =
    (a * (1 - tx) + b * tx) * (1 - tz) + (c * (1 - tx) + d * tx) * tz;
  flow.slopeX = ((b - a) * (1 - tz) + (d - c) * tz) / cell;
  flow.slopeZ = ((c - a) * (1 - tx) + (d - b) * tx) / cell;
}


/*
  Voellmy friction with yield stress, per unit mass:

    μ g cos(θ) + g v² / (ξ h) + τ / (ρ h)
*/
function integrateParticles(dt) {
  for (
    let i = 0;
    i < particles.count;
    i++
  ) {
    if (particles.states[i] !== PARTICLE_ACTIVE) {
      continue;
    }

    const p =
      i * 3;

    const x =
      particles.positions[p];

    const y =
      particles.positions[p + 1];

    const z =
      particles.positions[p + 2];

    let vx =
      particles.velocities[p];

    let vy =
      particles.velocities[p + 1];

    let vz =
      particles.velocities[p + 2];

    const contact =
      isNearTerrain(
        x,
        y,
        z
      );

    let nx = 0;
    let ny = 1;
    let nz = 0;

    if (contact) {
      const normal =
        terrainNormalAt(
          x,
          z
        );

      nx = normal.x;
      ny = normal.y;
      nz = normal.z;
    }

    let gx = 0;
    let gy = -GRAVITY;
    let gz = 0;

    if (contact) {
      const normalGravity =
        gy * ny;

      gx -=
        normalGravity * nx;

      gy -=
        normalGravity * ny;

      gz -=
        normalGravity * nz;
    }

    /*
      Particles riding on others are part of the same flow. The whole column
      shares the resistance at the ground; only material that has left the
      ground, for example over a cliff, falls freely.
    */
    sampleFlowDepth(x, z);

    const depth = Math.max(flow.value, MIN_FLOW_DEPTH);

    const inFlow =
      contact ||
      y - particleSurface(x, z) <
        Math.max(2 * depth, 2 * particles.radius);

    let constantResistance = 0;

    if (inFlow && !contact) {
      const normal = terrainNormalAt(x, z);

      nx = normal.x;
      ny = normal.y;
      nz = normal.z;
    }

    if (inFlow) {

      // Pressure acts along the surface.
      const px = -GRAVITY * flow.slopeX;
      const pz = -GRAVITY * flow.slopeZ;
      const pn = px * nx + pz * nz;

      gx += px - pn * nx;
      gy -= pn * ny;
      gz += pz - pn * nz;

      constantResistance =
        params.particleTerrainFriction *
          GRAVITY *
          Math.max(ny, 0.1) +
        params.yieldStress / (params.bulkDensity * depth);
    }

    // Tangential speed before gravity decides whether static friction holds.
    let resting = false;

    if (contact) {
      const vn = vx * nx + vy * ny + vz * nz;
      const speedBefore = Math.hypot(
        vx - nx * vn,
        vy - ny * vn,
        vz - nz * vn
      );

      resting =
        speedBefore < SETTLE_SPEED &&
        Math.hypot(gx, gy, gz) <=
          constantResistance *
          INTERNAL_STATIC_FRICTION_MULTIPLIER;
    }

    vx += gx * dt;
    vy += gy * dt;
    vz += gz * dt;

    if (inFlow) {
      const normalVelocity =
        vx * nx +
        vy * ny +
        vz * nz;

      let tx =
        vx -
        nx * normalVelocity;

      let ty =
        vy -
        ny * normalVelocity;

      let tz =
        vz -
        nz * normalVelocity;

      const tangentSpeed =
        Math.hypot(
          tx,
          ty,
          tz
        );

      if (
        tangentSpeed > 0.000001
      ) {
        const drag =
          GRAVITY *
          tangentSpeed *
          tangentSpeed /
          (params.turbulentFriction * depth);

        const factor = resting
          ? 0
          : Math.max(
              0,
              1 - ((drag + constantResistance) * dt) / tangentSpeed
            );

        tx *= factor;
        ty *= factor;
        tz *= factor;

        vx =
          tx +
          nx * normalVelocity;

        vy =
          ty +
          ny * normalVelocity;

        vz =
          tz +
          nz * normalVelocity;
      }
    }

    particles.positions[p] =
      x + vx * dt;

    particles.positions[p + 1] =
      y + vy * dt;

    particles.positions[p + 2] =
      z + vz * dt;

    particles.velocities[p] = vx;
    particles.velocities[p + 1] = vy;
    particles.velocities[p + 2] = vz;
  }
}


function resolveTerrainContacts() {
  // Position projection and removal of inward velocity only.
  // Friction is applied in integrateParticles().
  for (let i = 0; i < particles.count; i++) {
    if (particles.states[i] !== PARTICLE_ACTIVE) {
      continue;
    }

    const p = i * 3;
    const x = particles.positions[p];
    const z = particles.positions[p + 2];
    const surface = particleSurface(x, z);

    if (particles.positions[p + 1] > surface) {
      continue;
    }

    particles.positions[p + 1] = surface;

    const normal = terrainNormalAt(x, z);

    const normalVelocity =
      particles.velocities[p] * normal.x +
      particles.velocities[p + 1] * normal.y +
      particles.velocities[p + 2] * normal.z;

    if (normalVelocity < 0) {
      particles.velocities[p] -= normal.x * normalVelocity;
      particles.velocities[p + 1] -= normal.y * normalVelocity;
      particles.velocities[p + 2] -= normal.z * normalVelocity;
    }
  }
}


function resolveParticleContacts() {
  const diameter =
    Math.max(
      particles.radius * 2,
      0.1
    );

  forEachNeighbourPair(diameter, (i, j) => {
      const pi = i * 3;
      const pj = j * 3;

      const dx =
        particles.positions[pj] -
        particles.positions[pi];

      const dy =
        particles.positions[pj + 1] -
        particles.positions[pi + 1];

      const dz =
        particles.positions[pj + 2] -
        particles.positions[pi + 2];

      const distance =
        Math.hypot(
          dx,
          dy,
          dz
        );

      if (
        distance >= diameter ||
        distance < 0.000001
      ) {
        return;
      }

      const nx =
        dx / distance;

      const ny =
        dy / distance;

      const nz =
        dz / distance;

      const overlap =
        diameter - distance;

      const correction =
        overlap * 0.5 * 0.9;

      particles.positions[pi] -=
        nx * correction;

      particles.positions[pi + 1] -=
        ny * correction;

      particles.positions[pi + 2] -=
        nz * correction;

      particles.positions[pj] +=
        nx * correction;

      particles.positions[pj + 1] +=
        ny * correction;

      particles.positions[pj + 2] +=
        nz * correction;

      const rvx =
        particles.velocities[pi] -
        particles.velocities[pj];

      const rvy =
        particles.velocities[pi + 1] -
        particles.velocities[pj + 1];

      const rvz =
        particles.velocities[pi + 2] -
        particles.velocities[pj + 2];

      const normalVelocity =
        rvx * nx +
        rvy * ny +
        rvz * nz;

      if (
        normalVelocity > 0
      ) {
        const impulse =
          normalVelocity * 0.5;

        particles.velocities[pi] -=
          nx * impulse;

        particles.velocities[pi + 1] -=
          ny * impulse;

        particles.velocities[pi + 2] -=
          nz * impulse;

        particles.velocities[pj] +=
          nx * impulse;

        particles.velocities[pj + 1] +=
          ny * impulse;

        particles.velocities[pj + 2] +=
          nz * impulse;
      }

      const tx =
        rvx -
        nx * normalVelocity;

      const ty =
        rvy -
        ny * normalVelocity;

      const tz =
        rvz -
        nz * normalVelocity;

      const tangentSpeed =
        Math.hypot(
          tx,
          ty,
          tz
        );

      if (
        tangentSpeed > 0.000001
      ) {
        const friction =
          Math.min(
            tangentSpeed * 0.5,
            params.particleParticleFriction *
            Math.abs(normalVelocity) *
            0.5
          );

        const damping =
          tangentSpeed *
          INTERNAL_CONTACT_DAMPING *
          0.5;

        const impulse =
          Math.min(
            tangentSpeed * 0.5,
            friction + damping
          );

        const ux =
          tx / tangentSpeed;

        const uy =
          ty / tangentSpeed;

        const uz =
          tz / tangentSpeed;

        particles.velocities[pi] -=
          ux * impulse;

        particles.velocities[pi + 1] -=
          uy * impulse;

        particles.velocities[pi + 2] -=
          uz * impulse;

        particles.velocities[pj] +=
          ux * impulse;

        particles.velocities[pj + 1] +=
          uy * impulse;

        particles.velocities[pj + 2] +=
          uz * impulse;
      }
  });
}


/* -------------------------------------------------------------------------- */
/* Terrain evolution                                                          */
/* -------------------------------------------------------------------------- */

function addTerrainChange(
  x,
  z,
  volume
) {
  if (!terrainState) {
    return;
  }

  const coordinates =
    terrainCoordinates(
      x,
      z
    );

  if (!coordinates) {
    return;
  }

  const {
    resolution,
    sizeX,
    sizeZ
  } = terrainState;

  const cellArea =
    (
      sizeX /
      (resolution - 1)
    ) *
    (
      sizeZ /
      (resolution - 1)
    );

  const delta =
    volume /
    Math.max(
      cellArea,
      0.000001
    );

  const indices = [
    [
      coordinates.z0 *
        resolution +
        coordinates.x0,

      (
        1 - coordinates.tx
      ) *
      (
        1 - coordinates.tz
      )
    ],

    [
      coordinates.z0 *
        resolution +
        coordinates.x1,

      coordinates.tx *
      (
        1 - coordinates.tz
      )
    ],

    [
      coordinates.z1 *
        resolution +
        coordinates.x0,

      (
        1 - coordinates.tx
      ) *
      coordinates.tz
    ],

    [
      coordinates.z1 *
        resolution +
        coordinates.x1,

      coordinates.tx *
      coordinates.tz
    ]
  ];

  for (const [
    index,
    weight
  ] of indices) {
    if (weight <= 0) {
      continue;
    }

    terrainState.pending[index] +=
      delta * weight;

    terrainState.touched.add(index);
  }
}


// Moves sediment from a particle to the terrain.
function depositFromParticle(i, volume) {
  const p = i * 3;

  if (volume <= 0) {
    return;
  }

  const solid =
    volume * particles.solids[i] / particles.volumes[i];

  addTerrainChange(
    particles.positions[p],
    particles.positions[p + 2],
    solid
  );

  sediment.deposited += solid;
  sediment.drained += volume - solid;
  particles.solids[i] -= solid;
  particles.volumes[i] -= volume;
}


function markParticleDeposited(i) {
  const p = i * 3;

  depositFromParticle(i, particles.volumes[i]);

  particles.volumes[i] = 0;
  particles.solids[i] = 0;
  particles.states[i] = PARTICLE_DEPOSITED;
  particles.velocities[p] = 0;
  particles.velocities[p + 1] = 0;
  particles.velocities[p + 2] = 0;
}


/*
  Transfers pending change to the heightfield. The rate limit keeps the
  surface stable; whatever exceeds it stays pending and is applied later, so
  no volume is lost.
*/
function applyPendingTerrainChange(limit = MAX_TERRAIN_CHANGE_PER_UPDATE) {
  const { heights, pending, touched, changed } = terrainState;

  if (touched.size === 0) {
    return;
  }

  const nodes = Array.from(touched);

  for (const node of nodes) {
    const before = heights[node];

    heights[node] += clamp(pending[node], -limit, limit);

    // Subtract what was really added: heights are stored with limited
    // precision, and the remainder must not be lost.
    pending[node] -= heights[node] - before;
    changed.add(node);

    if (Math.abs(pending[node]) < 0.0005) {
      touched.delete(node);
    }
  }

  updateTerrainNodes(nodes);

  // Deposited particles stay visible on top of the deposit.
  for (let i = 0; i < particles.count; i++) {
    if (particles.states[i] === PARTICLE_DEPOSITED) {
      const p = i * 3;

      particles.positions[p + 1] = particleSurface(
        particles.positions[p],
        particles.positions[p + 2]
      );
    }
  }
}


// Depth already eroded at the nearest node, including pending change.
function erosionDepthAt(x, z) {
  const { heights, originalHeights, pending, resolution } = terrainState;
  const { x0, z0, x1, z1, tx, tz } = terrainGridCoordinates(x, z);
  const node =
    (tz < 0.5 ? z0 : z1) * resolution + (tx < 0.5 ? x0 : x1);

  return originalHeights[node] - heights[node] - pending[node];
}


function terrainEvolution(dt) {
  if (!params.terrainEvolutionEnabled || !terrainState) {
    return;
  }

  const { positions, velocities, volumes, states, parcelVolume } =
    particles;

  for (let i = 0; i < particles.count; i++) {
    const p = i * 3;
    const x = positions[p];
    const z = positions[p + 2];

    if (
      states[i] !== PARTICLE_ACTIVE ||
      !isNearTerrain(x, positions[p + 1], z)
    ) {
      continue;
    }

    const normal = terrainNormalAt(x, z);
    const vx = velocities[p];
    const vy = velocities[p + 1];
    const vz = velocities[p + 2];
    const vn = vx * normal.x + vy * normal.y + vz * normal.z;

    const speed = Math.hypot(
      vx - normal.x * vn,
      vy - normal.y * vn,
      vz - normal.z * vn
    );

    const slope = Math.sqrt(
      Math.max(0, 1 - normal.y * normal.y)
    );

    if (
      speed > params.erosionStartSpeed &&
      slope > MIN_EROSION_SLOPE &&
      erosionDepthAt(x, z) < params.maxErosionDepth
    ) {
      const speedFactor = clamp(
        (speed - params.erosionStartSpeed) / EROSION_SPEED_SCALE,
        0,
        1
      );

      const slopeFactor = clamp(
        (slope - MIN_EROSION_SLOPE) / 0.6,
        0,
        1
      );

      const volume =
        parcelVolume *
        (params.erosionRate / 100) *
        speedFactor *
        (0.25 + 0.75 * slopeFactor) *
        dt *
        2;

      // Eroded material joins the flow.
      addTerrainChange(x, z, -volume);
      volumes[i] += volume;
      particles.solids[i] += volume;
      sediment.eroded += volume;
    } else if (
      particles.distances[i] > 0.5 &&
      particles.settled[i] > 0.1 &&
      speed < params.depositionSpeed
    ) {
      const activity =
        1 - speed / Math.max(params.depositionSpeed, 0.000001);

      const amount =
        parcelVolume *
        (params.depositionRate / 100) *
        activity *
        dt *
        2;

      if (volumes[i] - amount < parcelVolume * 0.01) {
        markParticleDeposited(i);
      } else {
        depositFromParticle(i, amount);
      }
    }
  }

  terrainState.evolutionTime += dt;

  if (terrainState.evolutionTime >= TERRAIN_UPDATE_INTERVAL) {
    terrainState.evolutionTime = 0;
    applyPendingTerrainChange();
  }
}


/* -------------------------------------------------------------------------- */
/* Physics update                                                             */
/* -------------------------------------------------------------------------- */

// Particles that cross the edge of the terrain are counted as outflow.
function removeOutflow() {
  const halfX = terrainState.sizeX * 0.5;
  const halfZ = terrainState.sizeZ * 0.5;

  for (let i = 0; i < particles.count; i++) {
    const p = i * 3;

    if (
      particles.states[i] === PARTICLE_ACTIVE &&
      (
        Math.abs(particles.positions[p]) > halfX ||
        Math.abs(particles.positions[p + 2]) > halfZ
      )
    ) {
      sediment.outflow += particles.volumes[i];

      particles.volumes[i] = 0;
      particles.solids[i] = 0;
      particles.states[i] = PARTICLE_OUTFLOW;
      particles.velocities[p] = 0;
      particles.velocities[p + 1] = 0;
      particles.velocities[p + 2] = 0;
    }
  }
}


function finishSimulation() {
  // The flow has stopped: place what the particles still carry.
  if (params.terrainEvolutionEnabled && params.depositionRate > 0) {
    for (let i = 0; i < particles.count; i++) {
      if (
        particles.states[i] === PARTICLE_ACTIVE &&
        particles.distances[i] > 0.5
      ) {
        markParticleDeposited(i);
      }
    }
  }

  applyPendingTerrainChange(Infinity);

  params.running = false;
  ui.playButton.textContent = "PLAY";
  setStatus("FINISHED");
  captureSimulationFrame(true);
}


function updatePhysics(dt) {
  if (!particles) {
    return;
  }

  const { positions, velocities, anchors, settled, distances, states } =
    particles;

  applyCohesion(dt);
  updateFlowDepth();
  integrateParticles(dt);
  resolveParticleContacts();
  resolveTerrainContacts();
  removeOutflow();
  terrainEvolution(dt);

  const settleDistance = particles.radius * SETTLE_DISTANCE;
  let allSettled = true;

  for (let i = 0; i < particles.count; i++) {
    if (states[i] !== PARTICLE_ACTIVE) {
      continue;
    }

    const p = i * 3;

    const speed = Math.hypot(
      velocities[p],
      velocities[p + 1],
      velocities[p + 2]
    );

    const moved = Math.hypot(
      positions[p] - anchors[p],
      positions[p + 1] - anchors[p + 1],
      positions[p + 2] - anchors[p + 2]
    );

    // Jitter around the same spot counts neither as travel nor as motion.
    if (moved > settleDistance) {
      distances[i] += moved;
      settled[i] = 0;
      anchors[p] = positions[p];
      anchors[p + 1] = positions[p + 1];
      anchors[p + 2] = positions[p + 2];
    } else if (speed < SETTLE_MAX_SPEED) {
      settled[i] += dt;
    } else {
      settled[i] = 0;
    }

    if (settled[i] < SETTLE_TIME) {
      allSettled = false;
    }
  }

  simulationTime += dt;

  if (simulationTime > 0.7 && allSettled) {
    finishSimulation();
  }
}


/* -------------------------------------------------------------------------- */
/* Simulation history                                                         */
/* -------------------------------------------------------------------------- */

function updateSimCacheSlider() {
  if (!ui.historySlider) {
    return;
  }

  const maxIndex =
    Math.max(
      simulationCache.length - 1,
      0
    );

  ui.historySlider.min = "0";
  ui.historySlider.max =
    String(maxIndex);

  ui.historySlider.value =
    String(
      clamp(
        cacheCursor,
        0,
        maxIndex
      )
    );

  ui.historySlider.disabled =
    simulationCache.length < 2;

  const currentFrame =
    simulationCache[cacheCursor];

  if (
    currentFrame &&
    Number.isFinite(
      currentFrame.simulationTime
    )
  ) {
    ui.timelineTime.textContent =
      `${currentFrame.simulationTime.toFixed(1)} s`;
  } else {
    ui.timelineTime.textContent =
      "0.0 s";
  }
}


function captureSimulationFrame(
  force = false
) {
  if (
    !force &&
    cacheAccumulator <
      historyInterval
  ) {
    return;
  }

  if (
    !particles ||
    !terrainState
  ) {
    return;
  }

  cacheAccumulator = 0;

  /*
    If the user scrubbed backward and then
    resumes the simulation, remove frames
    that are now in the future.
  */
  if (
    cacheCursor >= 0 &&
    cacheCursor <
      simulationCache.length - 1
  ) {
    simulationCache.splice(
      cacheCursor + 1
    );
  }

  /*
    When the history is full, every second frame is dropped and the interval
    doubles. The slider then still covers the whole run.
  */
  if (simulationCache.length >= SIM_CACHE_MAX_FRAMES) {
    simulationCache = simulationCache.filter(
      (frame, index) => index % 2 === 0
    );

    historyInterval *= 2;
  }

  // Terrain is stored as changed nodes only.
  const changedNodes = Uint32Array.from(terrainState.changed);
  const touchedNodes = Uint32Array.from(terrainState.touched);

  simulationCache.push({
    simulationTime,
    simulationAccumulator,
    terrainEvolutionTime: terrainState.evolutionTime,

    positions: particles.positions.slice(),
    velocities: particles.velocities.slice(),
    anchors: particles.anchors.slice(),
    distances: particles.distances.slice(),
    settled: particles.settled.slice(),
    volumes: particles.volumes.slice(),
    solids: particles.solids.slice(),
    states: Uint8Array.from(particles.states),

    changedNodes,
    changedHeights: Float32Array.from(
      changedNodes,
      (node) => terrainState.heights[node]
    ),

    touchedNodes,
    pending: Float32Array.from(
      touchedNodes,
      (node) => terrainState.pending[node]
    ),

    sediment: { ...sediment }
  });

  cacheCursor = simulationCache.length - 1;

  updateSimCacheSlider();
}


function applyCachedFrame(index) {
  const frame = simulationCache[index];

  if (!frame || !particles || !terrainState) {
    return;
  }

  simulationTime = frame.simulationTime;
  simulationAccumulator = frame.simulationAccumulator;

  for (const key of [
    "positions",
    "velocities",
    "anchors",
    "distances",
    "settled",
    "volumes",
    "solids",
    "states"
  ]) {
    particles[key].set(frame[key]);
  }

  terrainState.pending.fill(0);
  terrainState.touched = new Set(frame.touchedNodes);
  terrainState.evolutionTime = frame.terrainEvolutionTime;

  frame.touchedNodes.forEach((node, i) => {
    terrainState.pending[node] = frame.pending[i];
  });

  setChangedHeights(frame.changedNodes, frame.changedHeights);

  Object.assign(sediment, frame.sediment);

  cacheCursor = index;

  updateParticleColours();
  updateSedimentReadout();
  updateSimCacheSlider();
}


function resetSimulation() {
  params.running = false;

  simulationTime = 0;
  simulationAccumulator = 0;

  simulationCache.length = 0;

  cacheCursor = -1;
  cacheAccumulator = 0;
  historyInterval = SIM_CACHE_INTERVAL;
  cachePlaybackAccumulator = 0;
  playbackMode = "live";

  if (terrainState) {

    terrainState.pending.fill(0);
    terrainState.touched.clear();
    terrainState.evolutionTime = 0;

    setChangedHeights([], []);
  }

  generateParticles();
  createParticleVisual();
  updateSourceVisuals();

  ui.playButton.textContent = "PLAY";
  setStatus("PAUSED");

  captureSimulationFrame(true);
  updateSimCacheSlider();
}


function startSimulation() {
  if (!particles) {
    resetSimulation();
  }

  /*
    Continue from the selected frame.
    Any old future history is discarded
    by captureSimulationFrame().
  */
  playbackMode = "live";
  cacheAccumulator = 0;

  params.running = true;

  sourceGroup.visible = false;

  ui.playButton.textContent = "PAUSE";
  setStatus("RUNNING");
}


function pauseSimulation() {
  params.running = false;
  ui.playButton.textContent = "PLAY";
  setStatus("PAUSED");
}


function beginCachedPlayback(direction) {
  if (
    simulationCache.length < 2
  ) {
    setStatus(
      "NO SIMULATION CACHE"
    );

    return;
  }

  params.running = false;

  playbackMode =
    direction === "reverse"
      ? "reverse"
      : "forward";

  cachePlaybackAccumulator = 0;

  cacheCursor =
    direction === "reverse"
      ? simulationCache.length - 1
      : 0;

  applyCachedFrame(
    cacheCursor
  );

  setStatus(
    direction === "reverse"
      ? "REVERSE"
      : "REPLAY"
  );
}


function advanceCachedPlayback(realDelta) {
  if (
    playbackMode === "live"
  ) {
    return false;
  }

  cachePlaybackAccumulator +=
    Math.min(
      realDelta,
      0.1
    ) *
    params.simulationSpeed;

  while (
    cachePlaybackAccumulator >=
    historyInterval
  ) {
    cachePlaybackAccumulator -=
      historyInterval;

    if (
      playbackMode === "forward"
    ) {
      cacheCursor++;
    } else {
      cacheCursor--;
    }

    if (
      cacheCursor < 0 ||
      cacheCursor >=
        simulationCache.length
    ) {
      playbackMode = "live";
      setStatus("PAUSED");
      return false;
    }

    applyCachedFrame(
      cacheCursor
    );
  }

  return true;
}


function animateSimulation(realDelta) {
  if (
    playbackMode !== "live"
  ) {
    advanceCachedPlayback(
      realDelta
    );

    return;
  }

  if (!params.running) {
    return;
  }

  simulationAccumulator +=
    Math.min(
      realDelta,
      0.1
    ) *
    params.simulationSpeed;

  let steps = 0;

  while (
    simulationAccumulator >=
      PHYSICS_STEP &&
    steps < MAX_SUBSTEPS &&
    params.running
  ) {
    updatePhysics(
      PHYSICS_STEP
    );

    cacheAccumulator +=
      PHYSICS_STEP;

    captureSimulationFrame();

    simulationAccumulator -=
      PHYSICS_STEP;

    steps++;
  }

  updateParticleColours();
  updateSedimentReadout();
}


/* -------------------------------------------------------------------------- */
/* Pointer interaction                                                        */
/* -------------------------------------------------------------------------- */

function updateDraftSourceVisual() {
  if (sourceDraftOutline) {
    sourceGroup.remove(
      sourceDraftOutline
    );

    sourceDraftOutline.geometry.dispose();
    sourceDraftOutline.material.dispose();

    sourceDraftOutline = null;
  }

  if (
    sourceDraftPoints.length < 2
  ) {
    return;
  }

  const points =
    sourceDraftPoints.map(
      (point) =>
        new THREE.Vector3(
          point.x,
          terrainHeightAt(
            point.x,
            point.y
          ) + 0.3,
          point.y
        )
    );

  const geometry =
    new THREE.BufferGeometry()
      .setFromPoints(
        points
      );

  sourceDraftOutline =
    new THREE.Line(
      geometry,
      new THREE.LineBasicMaterial({
        color: 0xffff00
      })
    );

  sourceGroup.add(
    sourceDraftOutline
  );
}


function beginSourcePolygonDrawing() {
  if (params.running) {
    return;
  }

  cancelCropDrawing();

  sourceDrawing = true;
  sourceDraftPoints = [];

  updateDraftSourceVisual();
  updateSourceDrawingHint();

  setStatus(
    "DRAW SOURCE POLYGON"
  );
}


function finishSourcePolygonDrawing() {
  if (
    sourceDraftPoints.length < 3
  ) {
    setStatus(
      "NEED AT LEAST 3 POINTS"
    );

    return;
  }

  const polygon =
    sourceDraftPoints.map(
      (point) =>
        point.clone()
    );

  const area =
    polygonArea(polygon);

  if (area <= 0) {
    setStatus(
      "INVALID POLYGON"
    );

    return;
  }

  source.polygon = polygon;

  source.center.copy(
    polygonCentroid(polygon)
  );

  params.sourceArea =
    clamp(
      area,
      100,
      100000
    );

  setPair(
    ui.sourceArea,
    ui.sourceAreaNumber,
    params.sourceArea
  );

  sourceDrawing = false;
  sourceDraftPoints = [];

  updateDraftSourceVisual();
  updateSourceDrawingHint();

  resetSimulation();

  setStatus(
    "POLYGON SOURCE READY"
  );
}


function cancelSourcePolygonDrawing() {
  sourceDrawing = false;
  sourceDraftPoints = [];

  updateDraftSourceVisual();
  updateSourceDrawingHint();

  setStatus("PAUSED");
}


function clearSourcePolygon() {
  sourceDrawing = false;
  sourceDraftPoints = [];

  source.polygon = null;

  updateDraftSourceVisual();
  updateSourceDrawingHint();
  updateSourceVisuals();

  resetSimulation();

  setStatus(
    "RECTANGULAR SOURCE"
  );
}


function updateCropOutline(corner) {
  if (cropOutline) {
    sourceGroup.remove(cropOutline);
    cropOutline.geometry.dispose();
    cropOutline.material.dispose();
    cropOutline = null;
  }

  if (!cropStart || !corner) {
    return;
  }

  // Follow the terrain along the four sides.
  const corners = [
    [cropStart.x, cropStart.y],
    [corner.x, cropStart.y],
    [corner.x, corner.y],
    [cropStart.x, corner.y]
  ];

  const lift = Math.max(terrainState.sizeX, terrainState.sizeZ) * 0.002;
  const points = [];

  for (let side = 0; side < 4; side++) {
    const [ax, az] = corners[side];
    const [bx, bz] = corners[(side + 1) % 4];

    for (let i = 0; i < 40; i++) {
      const x = ax + ((bx - ax) * i) / 40;
      const z = az + ((bz - az) * i) / 40;

      points.push(
        new THREE.Vector3(x, terrainHeightAt(x, z) + lift, z)
      );
    }
  }

  cropOutline = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(points),
    new THREE.LineBasicMaterial({ color: 0xffff00 })
  );

  sourceGroup.add(cropOutline);
}


function beginCropDrawing() {
  if (params.running) {
    setStatus("PAUSE BEFORE CROPPING");
    return;
  }

  if (!terrainModel) {
    setStatus("LOAD A TERRAIN TO CROP");
    return;
  }

  if (sourceDrawing) {
    cancelSourcePolygonDrawing();
  }

  cropDrawing = true;
  cropStart = null;
  sourceGroup.visible = true;

  updateSourceDrawingHint();
  setStatus("DRAW CROP AREA");
}


function cancelCropDrawing() {
  if (!cropDrawing) {
    return;
  }

  cropDrawing = false;
  cropStart = null;

  updateCropOutline(null);
  updateSourceDrawingHint();
  setStatus("PAUSED");
}


function finishCropDrawing(corner) {
  const { sizeX, sizeZ } = terrainState;

  if (
    Math.abs(corner.x - cropStart.x) < sizeX * 0.02 ||
    Math.abs(corner.y - cropStart.y) < sizeZ * 0.02
  ) {
    setStatus("CROP AREA TOO SMALL");
    return;
  }

  const area = terrainModel.crop || terrainModel.bounds;
  const toX = (x) =>
    area.minX + (x / sizeX + 0.5) * (area.maxX - area.minX);
  const toZ = (z) =>
    area.minZ + (z / sizeZ + 0.5) * (area.maxZ - area.minZ);

  const crop = {
    minX: toX(Math.min(cropStart.x, corner.x)),
    maxX: toX(Math.max(cropStart.x, corner.x)),
    minZ: toZ(Math.min(cropStart.y, corner.y)),
    maxZ: toZ(Math.max(cropStart.y, corner.y))
  };

  cancelCropDrawing();
  setCrop(crop, "TERRAIN CROPPED");
}


function setCrop(crop, status) {
  terrainModel.crop = crop;

  modelToTerrain();
  placeSourceOnSlope();
  resetSimulation();
  setStatus(status);
}


function terrainPointFromPointer(event) {
  const rectangle =
    renderer.domElement
      .getBoundingClientRect();

  pointer.x =
    (
      (
        event.clientX -
        rectangle.left
      ) /
      rectangle.width
    ) *
    2 -
    1;

  pointer.y =
    -(
      (
        event.clientY -
        rectangle.top
      ) /
      rectangle.height
    ) *
    2 +
    1;

  raycaster.setFromCamera(
    pointer,
    camera
  );

  const hits =
    raycaster.intersectObject(
      terrainMesh,
      false
    );

  if (!hits.length) {
    return null;
  }

  return new THREE.Vector2(
    hits[0].point.x,
    hits[0].point.z
  );
}


renderer.domElement.addEventListener(
  "pointerdown",
  (event) => {
    if (
      event.button !== 0 ||
      params.running
    ) {
      return;
    }

    const point =
      terrainPointFromPointer(
        event
      );

    if (!point) {
      return;
    }

    event.preventDefault();

    if (cropDrawing) {
      if (cropStart) {
        finishCropDrawing(point);
      } else {
        cropStart = point.clone();
      }

      return;
    }

    if (sourceDrawing) {
      sourceDraftPoints.push(
        point.clone()
      );

      updateDraftSourceVisual();

      return;
    }

    if (event.shiftKey) {
      source.polygon = null;

      source.center.copy(point);

      updateSourceVisuals();
      resetSimulation();

      setStatus(
        "SOURCE MOVED"
      );
    }
  },
  true
);


renderer.domElement.addEventListener(
  "pointermove",
  (event) => {
    if (cropDrawing && cropStart) {
      const point = terrainPointFromPointer(event);

      if (point) {
        updateCropOutline(point);
      }
    }
  }
);


renderer.domElement.addEventListener(
  "dblclick",
  (event) => {
    if (!sourceDrawing) {
      return;
    }

    event.preventDefault();

    finishSourcePolygonDrawing();
  }
);


window.addEventListener(
  "keydown",
  (event) => {
    if (event.key === "Escape") {
      cancelCropDrawing();
    }

    if (
      event.key === "Escape" &&
      sourceDrawing
    ) {
      cancelSourcePolygonDrawing();
    }
  }
);


/* -------------------------------------------------------------------------- */
/* Imported terrain                                                           */
/* -------------------------------------------------------------------------- */

function modelFromObject(object) {
  const parts = [];
  let length = 0;

  object.updateMatrixWorld(true);

  object.traverse((child) => {
    if (!child.isMesh || !child.geometry) {
      return;
    }

    const geometry = child.geometry.index
      ? child.geometry.toNonIndexed()
      : child.geometry.clone();

    geometry.applyMatrix4(child.matrixWorld);

    const array = geometry.getAttribute("position").array;

    parts.push(array);
    length += array.length;
  });

  const positions = new Float32Array(length);
  let offset = 0;

  for (const part of parts) {
    positions.set(part, offset);
    offset += part.length;
  }

  return { positions, index: null, isCloud: false };
}


function modelFromGeometry(geometry, isCloud = false) {
  return {
    positions: geometry.getAttribute("position").array,
    index: geometry.index ? geometry.index.array : null,
    isCloud
  };
}


// Height grid: 16-bit values, rows from south to north.
function modelFromGrid(header, values) {
  const { columns, rows, cell, x0, y0, z0, zStep } = header;
  const positions = new Float32Array(columns * rows * 3);
  const index = new Uint32Array((columns - 1) * (rows - 1) * 6);

  let p = 0;
  let t = 0;

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const node = row * columns + column;

      positions[p++] = x0 + column * cell;
      positions[p++] = y0 + row * cell;
      positions[p++] = z0 + values[node] * zStep;

      if (row < rows - 1 && column < columns - 1) {
        index[t++] = node;
        index[t++] = node + 1;
        index[t++] = node + columns;
        index[t++] = node + 1;
        index[t++] = node + columns + 1;
        index[t++] = node + columns;
      }
    }
  }

  return { positions, index, isCloud: false };
}


// Rotates the model into the Y-up coordinates of the app.
function rotateModel(model) {
  const key = [
    params.rotationX,
    params.rotationY,
    params.rotationZ
  ].join();

  if (model.rotationKey === key) {
    return;
  }

  const e = new THREE.Matrix4().makeRotationFromEuler(
    new THREE.Euler(
      THREE.MathUtils.degToRad(-90 + params.rotationX),
      THREE.MathUtils.degToRad(params.rotationY),
      THREE.MathUtils.degToRad(params.rotationZ),
      "XYZ"
    )
  ).elements;

  const { positions } = model;
  const rotated = model.rotated || new Float32Array(positions.length);

  const bounds = {
    minX: Infinity,
    maxX: -Infinity,
    minZ: Infinity,
    maxZ: -Infinity
  };

  for (let p = 0; p < positions.length; p += 3) {
    const x = positions[p];
    const y = positions[p + 1];
    const z = positions[p + 2];

    const rx = e[0] * x + e[4] * y + e[8] * z;
    const rz = e[2] * x + e[6] * y + e[10] * z;

    rotated[p] = rx;
    rotated[p + 1] = e[1] * x + e[5] * y + e[9] * z;
    rotated[p + 2] = rz;

    if (rx < bounds.minX) bounds.minX = rx;
    if (rx > bounds.maxX) bounds.maxX = rx;
    if (rz < bounds.minZ) bounds.minZ = rz;
    if (rz > bounds.maxZ) bounds.maxZ = rz;
  }

  model.rotated = rotated;
  model.rotation = e;
  model.bounds = bounds;
  model.rotationKey = key;
  model.crop = null;
}


/*
  Samples the model at the grid nodes. Triangles are interpolated, so large
  faces and small crops give a continuous surface. The highest surface wins
  where faces overlap. Nodes without data stay NaN.
*/
function sampleModel(model, area, resolution) {
  const { rotated, index } = model;
  const heights = new Float32Array(resolution * resolution).fill(NaN);
  const last = resolution - 1;
  const scaleX = last / (area.maxX - area.minX);
  const scaleZ = last / (area.maxZ - area.minZ);

  if (model.isCloud) {
    const counts = new Uint32Array(heights.length);

    for (let p = 0; p < rotated.length; p += 3) {
      const x = Math.round((rotated[p] - area.minX) * scaleX);
      const z = Math.round((rotated[p + 2] - area.minZ) * scaleZ);

      if (x < 0 || x > last || z < 0 || z > last) {
        continue;
      }

      const node = z * resolution + x;
      const count = ++counts[node];

      heights[node] = count === 1
        ? rotated[p + 1]
        : heights[node] + (rotated[p + 1] - heights[node]) / count;
    }

    return heights;
  }

  const tolerance = 0.0005;
  const corners = index ? index.length : rotated.length / 3;

  for (let t = 0; t + 2 < corners; t += 3) {
    const a = (index ? index[t] : t) * 3;
    const b = (index ? index[t + 1] : t + 1) * 3;
    const c = (index ? index[t + 2] : t + 2) * 3;

    const ax = (rotated[a] - area.minX) * scaleX;
    const bx = (rotated[b] - area.minX) * scaleX;
    const cx = (rotated[c] - area.minX) * scaleX;

    const x0 = Math.max(0, Math.ceil(Math.min(ax, bx, cx) - tolerance));
    const x1 = Math.min(last, Math.floor(Math.max(ax, bx, cx) + tolerance));

    if (x0 > x1) {
      continue;
    }

    const az = (rotated[a + 2] - area.minZ) * scaleZ;
    const bz = (rotated[b + 2] - area.minZ) * scaleZ;
    const cz = (rotated[c + 2] - area.minZ) * scaleZ;

    const z0 = Math.max(0, Math.ceil(Math.min(az, bz, cz) - tolerance));
    const z1 = Math.min(last, Math.floor(Math.max(az, bz, cz) + tolerance));

    if (z0 > z1) {
      continue;
    }

    const determinant =
      (bz - cz) * (ax - cx) + (cx - bx) * (az - cz);

    if (Math.abs(determinant) < 1e-9) {
      continue;
    }

    for (let z = z0; z <= z1; z++) {
      for (let x = x0; x <= x1; x++) {
        const wa =
          ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / determinant;
        const wb =
          ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / determinant;
        const wc = 1 - wa - wb;

        if (wa < -tolerance || wb < -tolerance || wc < -tolerance) {
          continue;
        }

        const height =
          wa * rotated[a + 1] +
          wb * rotated[b + 1] +
          wc * rotated[c + 1];

        const node = z * resolution + x;

        if (!(heights[node] >= height)) {
          heights[node] = height;
        }
      }
    }
  }

  return heights;
}


// Closes small gaps from their neighbours; larger ones become the low point.
function fillGaps(heights, resolution, lowest) {
  let gaps = [];

  heights.forEach((height, node) => {
    if (Number.isNaN(height)) {
      gaps.push(node);
    }
  });

  for (let pass = 0; pass < 12 && gaps.length > 0; pass++) {
    const filled = [];

    for (const node of gaps) {
      const x = node % resolution;
      const z = (node - x) / resolution;
      let total = 0;
      let count = 0;

      for (let nz = Math.max(z - 1, 0); nz <= Math.min(z + 1, resolution - 1); nz++) {
        for (let nx = Math.max(x - 1, 0); nx <= Math.min(x + 1, resolution - 1); nx++) {
          const height = heights[nz * resolution + nx];

          if (!Number.isNaN(height)) {
            total += height;
            count++;
          }
        }
      }

      if (count > 0) {
        filled.push([node, total / count]);
      }
    }

    if (filled.length === 0) {
      break;
    }

    for (const [node, height] of filled) {
      heights[node] = height;
    }

    gaps = gaps.filter((node) => Number.isNaN(heights[node]));
  }

  for (const node of gaps) {
    heights[node] = lowest;
  }
}


function modelToTerrain() {
  const model = terrainModel;

  rotateModel(model);

  const { bounds } = model;
  const area = model.crop || bounds;
  const width = area.maxX - area.minX;
  const depth = area.maxZ - area.minZ;

  if (!(width > 0 && depth > 0)) {
    throw new Error("The model has no horizontal extent");
  }

  const unitScale = params.importUnits === "fit"
    ? TERRAIN_SIZE /
      Math.max(bounds.maxX - bounds.minX, bounds.maxZ - bounds.minZ)
    : IMPORT_UNIT_SCALE[params.importUnits];

  const scaleX = unitScale * params.modelScale;
  const scaleY = scaleX * params.verticalExaggeration;
  const scaleZ = scaleX * params.depthScale;

  const resolution = requestedResolution();
  const heights = sampleModel(model, area, resolution);

  let lowest = Infinity;

  for (const height of heights) {
    if (height < lowest) {
      lowest = height;
    }
  }

  if (lowest === Infinity) {
    throw new Error("The model has no surface in this area");
  }

  fillGaps(heights, resolution, lowest);

  for (let i = 0; i < heights.length; i++) {
    heights[i] = (heights[i] - lowest) * scaleY;
  }

  const e = model.rotation.slice();

  function toFile(x, y, z, target) {
    const mx = area.minX + width * 0.5 + x / scaleX;
    const my = lowest + y / scaleY;
    const mz = area.minZ + depth * 0.5 + z / scaleZ;

    // The inverse of a rotation is its transpose.
    target[0] = e[0] * mx + e[1] * my + e[2] * mz;
    target[1] = e[4] * mx + e[5] * my + e[6] * mz;
    target[2] = e[8] * mx + e[9] * my + e[10] * mz;
  }

  createTerrain(
    heights,
    resolution,
    width * scaleX,
    depth * scaleZ,
    "imported",
    toFile
  );
}


function applyModelRotation() {
  if (!terrainModel || params.running) {
    return;
  }

  modelToTerrain();
  placeSourceOnSlope();
  resetSimulation();
}


function useTerrainModel(model, status) {
  const previous = terrainModel;

  cancelCropDrawing();

  if (sourceDrawing) {
    cancelSourcePolygonDrawing();
  }

  if (params.terrainResolution < IMPORT_TERRAIN_RESOLUTION) {
    params.terrainResolution = IMPORT_TERRAIN_RESOLUTION;

    setPair(
      ui.terrainResolution,
      ui.terrainResolutionNumber,
      params.terrainResolution
    );
  }

  terrainModel = model;

  try {
    modelToTerrain();
  } catch (error) {
    terrainModel = previous;
    throw error;
  }

  placeSourceOnSlope();
  resetSimulation();

  const longestSide = Math.max(terrainState.sizeX, terrainState.sizeZ);

  setStatus(
    longestSide < 50
      ? `ONLY ${formatNumber(longestSide)} m WIDE · CHECK IMPORT UNITS`
      : status
  );
}


async function loadTerrainFile(file) {
  if (!file) {
    return;
  }

  try {
    const extension = file.name.split(".").pop().toLowerCase();
    let model;

    if (extension === "obj") {
      model = modelFromObject(new OBJLoader().parse(await file.text()));
    } else if (extension === "ply") {
      const geometry = new PLYLoader().parse(await file.arrayBuffer());

      model = modelFromGeometry(geometry, !geometry.index);
    } else {
      model = modelFromGeometry(
        new STLLoader().parse(await file.arrayBuffer())
      );
    }

    useTerrainModel(model, `IMPORTED ${extension.toUpperCase()}`);
  } catch (error) {
    console.error(error);
    setStatus("MODEL IMPORT FAILED");
  }
}


async function fetchFile(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Could not load ${url}`);
  }

  return response;
}


async function loadExampleModel() {
  try {
    const header = await (await fetchFile(EXAMPLE_GRID_URL)).json();
    const url = new URL(
      header.file,
      new URL(EXAMPLE_GRID_URL, window.location.href)
    );
    const buffer = await (await fetchFile(url)).arrayBuffer();

    return modelFromGrid(header, new Uint16Array(buffer));
  } catch (error) {
    // Fall back to the original STL.
    console.warn(error);

    const buffer = await (
      await fetchFile(EXAMPLE_TERRAIN_URL)
    ).arrayBuffer();

    return modelFromGeometry(new STLLoader().parse(buffer));
  }
}


async function loadExampleTerrain() {
  try {
    setStatus("LOADING KANDERSTEG");

    const model = await loadExampleModel();

    // The example is in metres.
    params.importUnits = "m";
    ui.importUnits.value = "m";

    useTerrainModel(model, "KANDERSTEG LOADED");
  } catch (error) {
    console.error(error);
    setStatus("EXAMPLE TERRAIN FAILED");
  }
}


/*
  Binary STL, Z-up. Imported terrain is written in the coordinates of its
  original file, without scale factors, so it lines up with the source model.
*/
function terrainToSTL(heights) {
  const { resolution, sizeX, sizeZ, toFile } = terrainState;
  const triangles = (resolution - 1) * (resolution - 1) * 2;
  const buffer = new ArrayBuffer(84 + triangles * 50);
  const view = new DataView(buffer);
  const vertices = new Float32Array(heights.length * 3);
  const target = [0, 0, 0];

  for (let z = 0; z < resolution; z++) {
    for (let x = 0; x < resolution; x++) {
      const node = z * resolution + x;

      toFile(
        (x / (resolution - 1) - 0.5) * sizeX,
        heights[node],
        (z / (resolution - 1) - 0.5) * sizeZ,
        target
      );

      vertices.set(target, node * 3);
    }
  }

  const index = terrainMesh.geometry.index.array;
  let offset = 84;

  view.setUint32(80, triangles, true);

  for (let t = 0; t < index.length; t += 3) {
    const a = index[t] * 3;
    const b = index[t + 1] * 3;
    const c = index[t + 2] * 3;

    const ux = vertices[b] - vertices[a];
    const uy = vertices[b + 1] - vertices[a + 1];
    const uz = vertices[b + 2] - vertices[a + 2];
    const vx = vertices[c] - vertices[a];
    const vy = vertices[c + 1] - vertices[a + 1];
    const vz = vertices[c + 2] - vertices[a + 2];

    const nx = uy * vz - uz * vy;
    const ny = uz * vx - ux * vz;
    const nz = ux * vy - uy * vx;
    const length = Math.hypot(nx, ny, nz) || 1;

    view.setFloat32(offset, nx / length, true);
    view.setFloat32(offset + 4, ny / length, true);
    view.setFloat32(offset + 8, nz / length, true);
    offset += 12;

    for (const corner of [a, b, c]) {
      view.setFloat32(offset, vertices[corner], true);
      view.setFloat32(offset + 4, vertices[corner + 1], true);
      view.setFloat32(offset + 8, vertices[corner + 2], true);
      offset += 12;
    }

    offset += 2;
  }

  return buffer;
}


function downloadTerrain(heights, filename, statusMessage) {
  try {
    const blob = new Blob(
      [terrainToSTL(heights)],
      { type: "model/stl" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    setStatus(statusMessage);
  } catch (error) {
    console.error("Terrain export failed:", error);
    setStatus("TERRAIN EXPORT FAILED");
  }
}


function exportOriginalTerrain() {
  downloadTerrain(
    terrainState.originalHeights,
    "debris-flow-terrain-original.stl",
    "ORIGINAL TERRAIN EXPORTED"
  );
}


function exportUpdatedTerrain() {
  downloadTerrain(
    terrainState.heights,
    "debris-flow-terrain-updated.stl",
    "UPDATED TERRAIN EXPORTED"
  );
}


/* -------------------------------------------------------------------------- */
/* UI bindings                                                                */
/* -------------------------------------------------------------------------- */

bindRangeAndNumber(
  ui.particleTerrainFriction,
  ui.particleTerrainFrictionNumber,
  "particleTerrainFriction"
);

bindRangeAndNumber(
  ui.turbulentFriction,
  ui.turbulentFrictionNumber,
  "turbulentFriction"
);

bindRangeAndNumber(
  ui.yieldStress,
  ui.yieldStressNumber,
  "yieldStress"
);

bindRangeAndNumber(
  ui.bulkDensity,
  ui.bulkDensityNumber,
  "bulkDensity"
);

bindRangeAndNumber(
  ui.sedimentShare,
  ui.sedimentShareNumber,
  "sedimentShare",
  () => {},
  resetSimulation
);

bindRangeAndNumber(
  ui.maxErosionDepth,
  ui.maxErosionDepthNumber,
  "maxErosionDepth"
);

ui.materialPreset.addEventListener(
  "change",
  () => {
    if (ui.materialPreset.value === "custom") {
      params.materialPreset = "custom";
      updateMaterialPresetNote();
      return;
    }

    applyMaterialPreset(ui.materialPreset.value);
    syncInterface();
    resetSimulation();
    setStatus(
      ui.materialPreset.selectedOptions[0].textContent.trim()
    );
  }
);

bindRangeAndNumber(
  ui.particleParticleFriction,
  ui.particleParticleFrictionNumber,
  "particleParticleFriction"
);

bindRangeAndNumber(
  ui.particleCohesion,
  ui.particleCohesionNumber,
  "particleCohesion"
);

bindRangeAndNumber(
  ui.startVelocity,
  ui.startVelocityNumber,
  "startVelocity",
  () => {},
  resetSimulation
);

bindRangeAndNumber(
  ui.simulationSpeed,
  ui.simulationSpeedNumber,
  "simulationSpeed"
);

bindRangeAndNumber(
  ui.directionAngle,
  ui.directionAngleNumber,
  "directionAngle",
  () => {},
  resetSimulation
);

bindRangeAndNumber(
  ui.changeOverlayScale,
  ui.changeOverlayScaleNumber,
  "changeOverlayScale",
  updateOverlay
);

bindRangeAndNumber(
  ui.erosionRate,
  ui.erosionRateNumber,
  "erosionRate"
);

bindRangeAndNumber(
  ui.depositionRate,
  ui.depositionRateNumber,
  "depositionRate"
);

bindRangeAndNumber(
  ui.erosionStartSpeed,
  ui.erosionStartSpeedNumber,
  "erosionStartSpeed"
);

bindRangeAndNumber(
  ui.depositionSpeed,
  ui.depositionSpeedNumber,
  "depositionSpeed"
);

bindRangeAndNumber(
  ui.terrainResolution,
  ui.terrainResolutionNumber,
  "terrainResolution",
  () => {},
  () => {
    if (!params.running) {
      rebuildTerrain();
    }
  }
);

bindRangeAndNumber(
  ui.modelScale,
  ui.modelScaleNumber,
  "modelScale",
  () => {},
  () => {
    if (!params.running) {
      rebuildTerrain();
    }
  }
);

bindRangeAndNumber(
  ui.verticalExaggeration,
  ui.verticalExaggerationNumber,
  "verticalExaggeration",
  () => {},
  () => {
    if (!params.running) {
      rebuildTerrain();
    }
  }
);

bindRangeAndNumber(
  ui.depthScale,
  ui.depthScaleNumber,
  "depthScale",
  () => {},
  () => {
    if (!params.running) {
      rebuildTerrain();
    }
  }
);

bindRangeAndNumber(
  ui.sourceArea,
  ui.sourceAreaNumber,
  "sourceArea",
  updateSourceVisuals,
  resetSimulation
);

bindRangeAndNumber(
  ui.sourceVolume,
  ui.sourceVolumeNumber,
  "sourceVolume",
  () => {
    updateSourceVisuals();
    updateParticleCountReadout();
  },
  resetSimulation
);

bindRangeAndNumber(
  ui.particleDensity,
  ui.particleDensityNumber,
  "particleDensity",
  updateParticleCountReadout,
  resetSimulation
);

bindRangeAndNumber(
  ui.particleSize,
  ui.particleSizeNumber,
  "particleSize",
  updateParticleColours
);

bindRangeAndNumber(
  ui.rotationX,
  ui.rotationXNumber,
  "rotationX",
  () => {},
  applyModelRotation
);

bindRangeAndNumber(
  ui.rotationY,
  ui.rotationYNumber,
  "rotationY",
  () => {},
  applyModelRotation
);

bindRangeAndNumber(
  ui.rotationZ,
  ui.rotationZNumber,
  "rotationZ",
  () => {},
  applyModelRotation
);


ui.startDirectionMode.addEventListener(
  "change",
  () => {
    params.startDirectionMode =
      ui.startDirectionMode.value;

    updateDirectionVisibility();
    resetSimulation();
  }
);


ui.terrainEvolutionEnabled.addEventListener(
  "change",
  () => {
    params.terrainEvolutionEnabled =
      ui.terrainEvolutionEnabled.checked;
  }
);


ui.showChangeOverlay.addEventListener(
  "change",
  updateOverlayVisibility
);


ui.showOriginalTerrain.addEventListener(
  "change",
  () => {
    params.showOriginalTerrain =
      ui.showOriginalTerrain.checked;

    updateOriginalTerrainVisibility();
  }
);


ui.historySlider.addEventListener(
  "input",
  () => {
    params.running = false;
    playbackMode = "live";

    ui.playButton.textContent =
      "PLAY";

    applyCachedFrame(
      Number(
        ui.historySlider.value
      )
    );

    setStatus("PAUSED");
  }
);


ui.exportOriginalTerrainButton.addEventListener(
  "click",
  exportOriginalTerrain
);


ui.exportUpdatedTerrainButton.addEventListener(
  "click",
  exportUpdatedTerrain
);


ui.colorMode.addEventListener(
  "change",
  () => {
    params.colorMode =
      ui.colorMode.value;

    updateColorLegend();

    updateParticleColours();
  }
);


ui.playButton.addEventListener(
  "click",
  () => {
    if (params.running) {
      pauseSimulation();
    } else {
      startSimulation();
    }
  }
);


ui.resetButton.addEventListener(
  "click",
  resetSimulation
);


ui.drawSourcePolygonButton.addEventListener(
  "click",
  beginSourcePolygonDrawing
);


ui.clearSourcePolygonButton.addEventListener(
  "click",
  clearSourcePolygon
);


ui.addButton.addEventListener(
  "click",
  () => {
    params.sourceVolume =
      clamp(
        params.sourceVolume + 1000,
        MIN_VOLUME,
        MAX_VOLUME
      );

    setPair(
      ui.sourceVolume,
      ui.sourceVolumeNumber,
      params.sourceVolume
    );

    updateParticleCountReadout();
    updateSourceVisuals();
    resetSimulation();
  }
);


ui.terrainButton.addEventListener(
  "click",
  () => {
    terrainModel = null;
    terrainSeed = 1 + Math.floor(Math.random() * 9999);

    createProceduralTerrain();
    placeSourceOnSlope();
    resetSimulation();

    setStatus(`NEW TERRAIN #${terrainSeed}`);
  }
);


ui.colorScaleMax.addEventListener(
  "change",
  () => {
    const value = Number(ui.colorScaleMax.value);

    if (value > 0) {
      COLOR_SCALES[params.colorMode].max = value;
    }

    updateColorLegend();
    updateParticleColours();
  }
);


ui.importUnits.addEventListener(
  "change",
  () => {
    params.importUnits = ui.importUnits.value;

    if (terrainModel) {
      rebuildTerrain();
    }
  }
);


ui.cropButton.addEventListener(
  "click",
  beginCropDrawing
);


ui.clearCropButton.addEventListener(
  "click",
  () => {
    if (terrainModel && terrainModel.crop) {
      cancelCropDrawing();
      setCrop(null, "FULL TERRAIN");
    }
  }
);


ui.exampleTerrainButton.addEventListener(
  "click",
  loadExampleTerrain
);


ui.resetOrientationButton.addEventListener(
  "click",
  () => {
    params.rotationX = 0;
    params.rotationY = 0;
    params.rotationZ = 0;

    setPair(
      ui.rotationX,
      ui.rotationXNumber,
      0
    );

    setPair(
      ui.rotationY,
      ui.rotationYNumber,
      0
    );

    setPair(
      ui.rotationZ,
      ui.rotationZNumber,
      0
    );

    applyModelRotation();
  }
);


ui.chooseModelButton.addEventListener(
  "click",
  () => {
    ui.modelFileInput.click();
  }
);


ui.dropZone.addEventListener(
  "click",
  () => {
    ui.modelFileInput.click();
  }
);


ui.modelFileInput.addEventListener(
  "change",
  () => {
    loadTerrainFile(
      ui.modelFileInput.files[0]
    );
  }
);


ui.dropZone.addEventListener(
  "dragover",
  (event) => {
    event.preventDefault();

    ui.dropZone.classList.add(
      "dragover"
    );
  }
);


ui.dropZone.addEventListener(
  "dragleave",
  () => {
    ui.dropZone.classList.remove(
      "dragover"
    );
  }
);


ui.dropZone.addEventListener(
  "drop",
  (event) => {
    event.preventDefault();

    ui.dropZone.classList.remove(
      "dragover"
    );

    loadTerrainFile(
      event.dataTransfer.files[0]
    );
  }
);


/* -------------------------------------------------------------------------- */
/* Read Me dialog                                                             */
/* -------------------------------------------------------------------------- */

const descriptionDialog =
  $("descriptionDialog");


$("openDescription").addEventListener(
  "click",
  () => {
    if (
      typeof descriptionDialog.showModal ===
      "function"
    ) {
      descriptionDialog.showModal();
    } else {
      descriptionDialog.setAttribute(
        "open",
        ""
      );
    }
  }
);


$("closeDescription").addEventListener(
  "click",
  () => {
    if (
      typeof descriptionDialog.close ===
      "function"
    ) {
      descriptionDialog.close();
    } else {
      descriptionDialog.removeAttribute(
        "open"
      );
    }
  }
);


descriptionDialog.addEventListener(
  "click",
  (event) => {
    if (
      event.target ===
      descriptionDialog
    ) {
      if (
        typeof descriptionDialog.close ===
        "function"
      ) {
        descriptionDialog.close();
      } else {
        descriptionDialog.removeAttribute(
          "open"
        );
      }
    }
  }
);


/* -------------------------------------------------------------------------- */
/* Resize and animation                                                       */
/* -------------------------------------------------------------------------- */

function resize() {
  const width =
    ui.viewer.clientWidth;

  const height =
    ui.viewer.clientHeight;

  if (
    width <= 0 ||
    height <= 0
  ) {
    return;
  }

  renderer.setSize(
    width,
    height,
    false
  );

  camera.aspect =
    width / height;

  camera.updateProjectionMatrix();

  if (particleMaterial) {
    particleMaterial.uniforms.viewportHeight.value =
      renderer.domElement.height;
  }
}


window.addEventListener(
  "resize",
  resize
);


const clock =
  new THREE.Clock();


function animate() {
  requestAnimationFrame(
    animate
  );

  const delta =
    clock.getDelta();

  controls.update();

  animateSimulation(delta);

  renderer.render(
    scene,
    camera
  );
}


/* -------------------------------------------------------------------------- */
/* Initialisation                                                             */
/* -------------------------------------------------------------------------- */

applyMaterialPreset(params.materialPreset);
syncInterface();
resize();
createProceduralTerrain();
resetSimulation();

requestAnimationFrame(
  animate
);
