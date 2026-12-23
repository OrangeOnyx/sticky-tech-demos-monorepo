import * as THREE from "three"
import {
  ApplyForce,
  BatchedParticleRenderer,
  Bezier,
  ColorOverLife,
  ColorRange,
  ConeEmitter,
  ConstantColor,
  ConstantValue,
  Gradient,
  IntervalValue,
  ParticleSystem,
  PiecewiseBezier,
  PointEmitter,
  RectangleEmitter,
  RenderMode,
  RotationOverLife,
  SizeOverLife,
  SphereEmitter,
  TurbulenceField,
  Vector3,
  Vector4,
} from "three.quarks"
import {
  hexToRgb,
  type LabConfig,
  type PresetId,
  type PresetParams,
} from "./presets"
import type { SceneAnchors } from "./scene"

export type LabSystems = Record<PresetId, ParticleSystem>

export function createBatchRenderer(): InstanceType<typeof BatchedParticleRenderer> {
  return new BatchedParticleRenderer()
}

export function createLabSystems(
  anchors: SceneAnchors,
  sprite: THREE.Texture,
  config: LabConfig,
): LabSystems {
  return {
    confetti: makeConfetti(anchors.roof, sprite, config.params.confetti),
    flare: makeFlare(anchors.flare, sprite, config.params.flare),
    fireflies: makeFireflies(anchors.walkway, sprite, config.params.fireflies),
    smoke: makeSmoke(anchors.chimney, sprite, config.params.smoke),
    fountain: makeFountain(anchors.fountain, sprite, config.params.fountain),
  }
}

export function applyParams(id: PresetId, system: ParticleSystem, params: PresetParams) {
  const color = hexToRgb(params.color)
  system.startSize = new ConstantValue(params.size)
  system.startLife = new IntervalValue(params.lifetime * 0.75, params.lifetime * 1.15)
  system.startColor = tintFor(id, color)

  if (id === "confetti") {
    system.emissionOverTime = new ConstantValue(0)
    system.emissionBursts = [
      {
        time: 0,
        count: new ConstantValue(params.emissionRate),
        cycle: 1,
        interval: 0.1,
        probability: 1,
      },
    ]
    return
  }

  system.emissionOverTime = new ConstantValue(params.emissionRate)
}

function tintFor(
  id: PresetId,
  color: { r: number; g: number; b: number },
): ConstantColor | ColorRange {
  if (id === "confetti") {
    return new ColorRange(
      new Vector4(color.r, color.g * 0.7, color.b * 0.45, 1),
      new Vector4(Math.min(1, color.r + 0.15), Math.min(1, color.g + 0.2), 0.55, 1),
    )
  }
  const alpha = id === "smoke" ? 0.62 : id === "fountain" ? 0.7 : 0.95
  return new ConstantColor(new Vector4(color.r, color.g, color.b, alpha))
}

function spriteMaterial(
  sprite: THREE.Texture,
  blending: THREE.Blending,
): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({
    map: sprite,
    transparent: true,
    depthWrite: false,
    blending,
  })
}

function makeConfetti(
  origin: THREE.Vector3,
  sprite: THREE.Texture,
  params: PresetParams,
): ParticleSystem {
  const system = new ParticleSystem({
    duration: 2.6,
    looping: false,
    worldSpace: true,
    shape: new ConeEmitter({ radius: 0.35, angle: 0.7, thickness: 1 }),
    startLife: new IntervalValue(params.lifetime * 0.75, params.lifetime * 1.15),
    startSpeed: new IntervalValue(3.2, 6.4),
    startSize: new ConstantValue(params.size),
    startRotation: new IntervalValue(0, Math.PI * 2),
    startColor: tintFor("confetti", hexToRgb(params.color)),
    emissionOverTime: new ConstantValue(0),
    emissionBursts: [
      {
        time: 0,
        count: new ConstantValue(params.emissionRate),
        cycle: 1,
        interval: 0.1,
        probability: 1,
      },
    ],
    material: spriteMaterial(sprite, THREE.NormalBlending),
    renderMode: RenderMode.BillBoard,
    behaviors: [
      new ApplyForce(new Vector3(0, -6.5, 0), new ConstantValue(1)),
      new RotationOverLife(new IntervalValue(-6, 6)),
      new SizeOverLife(new PiecewiseBezier([[new Bezier(1, 1, 0.7, 0.15), 0]])),
    ],
  })
  system.emitter.position.copy(origin)
  system.emitter.rotation.x = -Math.PI / 2
  system.stop()
  return system
}

function makeFlare(
  origin: THREE.Vector3,
  sprite: THREE.Texture,
  params: PresetParams,
): ParticleSystem {
  const system = new ParticleSystem({
    duration: 1.4,
    looping: true,
    worldSpace: true,
    shape: new PointEmitter(),
    startLife: new IntervalValue(params.lifetime * 0.75, params.lifetime * 1.15),
    startSpeed: new IntervalValue(1.4, 3.2),
    startSize: new ConstantValue(params.size),
    startColor: tintFor("flare", hexToRgb(params.color)),
    emissionOverTime: new ConstantValue(params.emissionRate),
    material: spriteMaterial(sprite, THREE.AdditiveBlending),
    renderMode: RenderMode.BillBoard,
    behaviors: [
      new ApplyForce(new Vector3(0, 1.6, 0), new ConstantValue(1)),
      new ColorOverLife(
        new Gradient(
          [
            [new Vector3(1, 0.85, 0.4), 0],
            [new Vector3(1, 0.35, 0.08), 0.55],
            [new Vector3(0.4, 0.05, 0.02), 1],
          ],
          [
            [1, 0],
            [0.7, 0.45],
            [0, 1],
          ],
        ),
      ),
      new SizeOverLife(new PiecewiseBezier([[new Bezier(0.4, 1, 0.6, 0), 0]])),
    ],
  })
  system.emitter.position.copy(origin)
  return system
}

function makeFireflies(
  origin: THREE.Vector3,
  sprite: THREE.Texture,
  params: PresetParams,
): ParticleSystem {
  const system = new ParticleSystem({
    duration: 6,
    looping: true,
    prewarm: true,
    worldSpace: true,
    shape: new RectangleEmitter({ width: 2.1, height: 10, thickness: 1 }),
    startLife: new IntervalValue(params.lifetime * 0.75, params.lifetime * 1.15),
    startSpeed: new IntervalValue(0.05, 0.22),
    startSize: new ConstantValue(params.size),
    startColor: tintFor("fireflies", hexToRgb(params.color)),
    emissionOverTime: new ConstantValue(params.emissionRate),
    material: spriteMaterial(sprite, THREE.AdditiveBlending),
    renderMode: RenderMode.BillBoard,
    behaviors: [
      new TurbulenceField(
        new Vector3(1.4, 1.4, 1.4),
        2,
        new Vector3(0.35, 0.2, 0.35),
        new Vector3(0.2, 0.15, 0.2),
      ),
      new SizeOverLife(new PiecewiseBezier([[new Bezier(0.2, 1, 1, 0.15), 0]])),
      new ColorOverLife(
        new Gradient(
          [
            [new Vector3(0.85, 1, 0.45), 0],
            [new Vector3(0.7, 0.95, 0.4), 1],
          ],
          [
            [0, 0],
            [1, 0.25],
            [0.15, 0.7],
            [0, 1],
          ],
        ),
      ),
    ],
  })
  system.emitter.position.copy(origin)
  system.emitter.rotation.x = -Math.PI / 2
  return system
}

function makeSmoke(
  origin: THREE.Vector3,
  sprite: THREE.Texture,
  params: PresetParams,
): ParticleSystem {
  const system = new ParticleSystem({
    duration: 4,
    looping: true,
    prewarm: true,
    worldSpace: true,
    shape: new ConeEmitter({ radius: 0.12, angle: 0.18, thickness: 1 }),
    startLife: new IntervalValue(params.lifetime * 0.75, params.lifetime * 1.15),
    startSpeed: new IntervalValue(0.45, 0.9),
    startSize: new ConstantValue(params.size),
    startColor: tintFor("smoke", hexToRgb(params.color)),
    emissionOverTime: new ConstantValue(params.emissionRate),
    material: spriteMaterial(sprite, THREE.NormalBlending),
    renderMode: RenderMode.BillBoard,
    behaviors: [
      new ApplyForce(new Vector3(0.15, 0.55, 0.05), new ConstantValue(1)),
      new SizeOverLife(new PiecewiseBezier([[new Bezier(0.45, 0.8, 1.2, 1.6), 0]])),
      new ColorOverLife(
        new Gradient(
          [
            [new Vector3(0.78, 0.76, 0.72), 0],
            [new Vector3(0.62, 0.62, 0.6), 1],
          ],
          [
            [0.45, 0],
            [0.28, 0.5],
            [0, 1],
          ],
        ),
      ),
    ],
  })
  system.emitter.position.copy(origin)
  system.emitter.rotation.x = -Math.PI / 2
  return system
}

function makeFountain(
  origin: THREE.Vector3,
  sprite: THREE.Texture,
  params: PresetParams,
): ParticleSystem {
  const system = new ParticleSystem({
    duration: 2,
    looping: true,
    prewarm: true,
    worldSpace: true,
    shape: new SphereEmitter({ radius: 0.18, thickness: 1 }),
    startLife: new IntervalValue(params.lifetime * 0.75, params.lifetime * 1.15),
    startSpeed: new IntervalValue(0.8, 1.8),
    startSize: new ConstantValue(params.size),
    startColor: tintFor("fountain", hexToRgb(params.color)),
    emissionOverTime: new ConstantValue(params.emissionRate),
    material: spriteMaterial(sprite, THREE.AdditiveBlending),
    renderMode: RenderMode.BillBoard,
    behaviors: [
      new ApplyForce(new Vector3(0, -1.4, 0), new ConstantValue(1)),
      new SizeOverLife(new PiecewiseBezier([[new Bezier(0.5, 1, 0.8, 0.1), 0]])),
      new ColorOverLife(
        new Gradient(
          [
            [new Vector3(0.85, 0.95, 1), 0],
            [new Vector3(0.7, 0.85, 0.9), 1],
          ],
          [
            [0.7, 0],
            [0.35, 0.6],
            [0, 1],
          ],
        ),
      ),
    ],
  })
  system.emitter.position.copy(origin)
  return system
}
