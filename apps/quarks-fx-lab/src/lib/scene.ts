import * as THREE from "three"

export type SceneAnchors = {
  roof: THREE.Vector3
  chimney: THREE.Vector3
  flare: THREE.Vector3
  walkway: THREE.Vector3
  fountain: THREE.Vector3
}

export function buildPropertyScene(scene: THREE.Scene): SceneAnchors {
  scene.background = new THREE.Color("#8aa0a8")
  scene.fog = new THREE.Fog("#8aa0a8", 28, 62)

  const hemi = new THREE.HemisphereLight("#f4efe4", "#3d4a3a", 1.05)
  scene.add(hemi)
  const sun = new THREE.DirectionalLight("#fff4dc", 1.35)
  sun.position.set(10, 16, 8)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.camera.near = 1
  sun.shadow.camera.far = 40
  sun.shadow.camera.left = -16
  sun.shadow.camera.right = 16
  sun.shadow.camera.top = 16
  sun.shadow.camera.bottom = -16
  scene.add(sun)

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(48, 48),
    new THREE.MeshStandardMaterial({ color: "#5d6a58", roughness: 0.95 }),
  )
  ground.rotation.x = -Math.PI / 2
  ground.receiveShadow = true
  scene.add(ground)

  const lot = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 10),
    new THREE.MeshStandardMaterial({ color: "#3f4448", roughness: 0.88 }),
  )
  lot.rotation.x = -Math.PI / 2
  lot.position.set(-8.2, 0.01, 6.4)
  lot.receiveShadow = true
  scene.add(lot)

  addParkingLines(scene)

  const walk = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 12),
    new THREE.MeshStandardMaterial({ color: "#cfc6b4", roughness: 0.8 }),
  )
  walk.rotation.x = -Math.PI / 2
  walk.position.set(0.2, 0.02, 6.6)
  walk.receiveShadow = true
  scene.add(walk)

  const building = new THREE.Mesh(
    new THREE.BoxGeometry(8.4, 4.6, 6.2),
    new THREE.MeshStandardMaterial({ color: "#d8cfc0", roughness: 0.72 }),
  )
  building.position.set(0, 2.3, 0)
  building.castShadow = true
  building.receiveShadow = true
  scene.add(building)

  addWindows(scene)

  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(8.8, 0.28, 6.6),
    new THREE.MeshStandardMaterial({ color: "#3d4a40", roughness: 0.7 }),
  )
  roof.position.set(0, 4.74, 0)
  roof.castShadow = true
  scene.add(roof)

  const chimney = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 1.5, 0.7),
    new THREE.MeshStandardMaterial({ color: "#8a5a45", roughness: 0.8 }),
  )
  chimney.position.set(2.4, 5.55, -1.4)
  chimney.castShadow = true
  scene.add(chimney)

  const vent = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.22, 0.45, 12),
    new THREE.MeshStandardMaterial({ color: "#6d736c", metalness: 0.3, roughness: 0.45 }),
  )
  vent.position.set(-1.8, 5.05, 1.5)
  scene.add(vent)

  const beacon = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.16, 0.28, 10),
    new THREE.MeshStandardMaterial({
      color: "#c45a2a",
      emissive: "#7a2208",
      roughness: 0.4,
    }),
  )
  beacon.position.set(-3.6, 5.05, 2.6)
  scene.add(beacon)

  addFountain(scene)
  addCars(scene)
  addShrubs(scene)

  return {
    roof: new THREE.Vector3(0, 5.1, 0.2),
    chimney: new THREE.Vector3(2.4, 6.4, -1.4),
    flare: new THREE.Vector3(-3.6, 5.3, 2.6),
    walkway: new THREE.Vector3(0.2, 0.7, 6.4),
    fountain: new THREE.Vector3(2.6, 0.55, 5.4),
  }
}

function addWindows(scene: THREE.Scene) {
  const glass = new THREE.MeshStandardMaterial({
    color: "#7f9aa3",
    roughness: 0.2,
    metalness: 0.15,
  })
  for (const z of [3.12, -3.12]) {
    for (let i = -2; i <= 2; i++) {
      for (const y of [1.5, 3.15]) {
        const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.05), glass)
        pane.position.set(i * 1.45, y, z)
        if (z < 0) pane.rotation.y = Math.PI
        scene.add(pane)
      }
    }
  }
}

function addParkingLines(scene: THREE.Scene) {
  const paint = new THREE.MeshStandardMaterial({ color: "#d9d3c4", roughness: 0.7 })
  for (let i = 0; i < 5; i++) {
    const line = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 3.4), paint)
    line.rotation.x = -Math.PI / 2
    line.position.set(-13.4 + i * 2.5, 0.02, 6.4)
    scene.add(line)
  }
}

function addFountain(scene: THREE.Scene) {
  const basin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.85, 0.95, 0.28, 20),
    new THREE.MeshStandardMaterial({ color: "#9aa39a", roughness: 0.55 }),
  )
  basin.position.set(2.6, 0.16, 5.4)
  basin.castShadow = true
  scene.add(basin)
  const water = new THREE.Mesh(
    new THREE.CylinderGeometry(0.7, 0.7, 0.08, 20),
    new THREE.MeshStandardMaterial({
      color: "#7aa0a8",
      roughness: 0.15,
      metalness: 0.2,
    }),
  )
  water.position.set(2.6, 0.3, 5.4)
  scene.add(water)
}

function addCars(scene: THREE.Scene) {
  const colors = ["#2f3d4a", "#6b3a32", "#cfc6b0"]
  colors.forEach((color, index) => {
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, 0.55, 0.85),
      new THREE.MeshStandardMaterial({ color, roughness: 0.45 }),
    )
    body.position.set(-12.2 + index * 2.5, 0.4, 6.4)
    body.castShadow = true
    scene.add(body)
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.4, 0.78),
      new THREE.MeshStandardMaterial({ color: "#8aa0a8", roughness: 0.25 }),
    )
    cabin.position.set(-12.15 + index * 2.5, 0.82, 6.4)
    scene.add(cabin)
  })
}

function addShrubs(scene: THREE.Scene) {
  const leaf = new THREE.MeshStandardMaterial({ color: "#2f5a3c", roughness: 0.85 })
  for (const [x, z] of [
    [-4.6, 4.2],
    [4.6, 4.2],
    [-4.8, -3.6],
    [4.8, -3.6],
  ] as const) {
    const shrub = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), leaf)
    shrub.position.set(x, 0.45, z)
    shrub.castShadow = true
    scene.add(shrub)
  }
}

export function makeSoftSprite(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas")
  canvas.width = 64
  canvas.height = 64
  const ctx = canvas.getContext("2d")
  if (!ctx) throw new Error("2D canvas is unavailable")
  const gradient = ctx.createRadialGradient(32, 32, 2, 32, 32, 30)
  gradient.addColorStop(0, "rgba(255,255,255,1)")
  gradient.addColorStop(0.45, "rgba(255,255,255,0.7)")
  gradient.addColorStop(1, "rgba(255,255,255,0)")
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 64, 64)
  const texture = new THREE.CanvasTexture(canvas)
  texture.needsUpdate = true
  return texture
}

export function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas")
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"))
  } catch {
    return false
  }
}
