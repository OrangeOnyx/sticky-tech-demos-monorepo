import { useEffect, useRef } from "react"
import * as THREE from "three"
import { OrbitControls } from "three/addons/controls/OrbitControls.js"
import {
  applyParams,
  createBatchRenderer,
  createLabSystems,
  type LabSystems,
} from "@/lib/particles"
import { PRESET_IDS, type LabConfig } from "@/lib/presets"
import { buildPropertyScene, detectWebGL, makeSoftSprite } from "@/lib/scene"

type SceneCanvasProps = {
  config: LabConfig
  replayNonce: number
  onUnavailable: () => void
}

export function SceneCanvas({ config, replayNonce, onUnavailable }: SceneCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const systemsRef = useRef<LabSystems | null>(null)
  const configRef = useRef(config)

  useEffect(() => {
    configRef.current = config
  }, [config])

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    if (!detectWebGL()) {
      onUnavailable()
      return
    }

    const scene = new THREE.Scene()
    const anchors = buildPropertyScene(scene)
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80)
    camera.position.set(10.2, 6.8, 12.4)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        preserveDrawingBuffer: true,
        failIfMajorPerformanceCaveat: false,
        powerPreference: "default",
      })
    } catch {
      onUnavailable()
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.outputColorSpace = THREE.SRGBColorSpace
    host.appendChild(renderer.domElement)
    renderer.domElement.setAttribute("data-testid", "fx-canvas")
    renderer.domElement.style.display = "block"
    renderer.domElement.style.width = "100%"
    renderer.domElement.style.height = "100%"

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.target.set(0, 2.1, 2.2)
    controls.maxPolarAngle = Math.PI / 2.05
    controls.minDistance = 8
    controls.maxDistance = 28

    const sprite = makeSoftSprite()
    const batch = createBatchRenderer()
    scene.add(batch)
    const systems = createLabSystems(anchors, sprite, configRef.current)
    for (const id of PRESET_IDS) {
      scene.add(systems[id].emitter)
      batch.addSystem(systems[id])
      if (id === "confetti") {
        systems[id].stop()
      } else if (!configRef.current.enabled[id]) {
        systems[id].stop()
      }
    }
    systemsRef.current = systems

    const clock = new THREE.Clock()
    let frame = 0
    const resize = () => {
      const width = host.clientWidth || 1
      const height = host.clientHeight || 1
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(host)

    const tick = () => {
      frame = requestAnimationFrame(tick)
      const delta = Math.min(clock.getDelta(), 0.05)
      controls.update()
      batch.update(delta)
      renderer.render(scene, camera)
    }
    tick()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      controls.dispose()
      for (const id of PRESET_IDS) {
        systems[id].dispose()
      }
      sprite.dispose()
      renderer.dispose()
      renderer.domElement.remove()
      systemsRef.current = null
    }
  }, [onUnavailable])

  useEffect(() => {
    const systems = systemsRef.current
    if (!systems) return
    for (const id of PRESET_IDS) {
      applyParams(id, systems[id], config.params[id])
      if (id === "confetti") continue
      if (config.enabled[id]) {
        systems[id].play()
      } else {
        systems[id].stop()
      }
    }
  }, [config])

  useEffect(() => {
    const systems = systemsRef.current
    if (!systems || replayNonce === 0) return
    applyParams("confetti", systems.confetti, config.params.confetti)
    systems.confetti.restart()
  }, [replayNonce, config.params.confetti])

  return <div ref={hostRef} className="absolute inset-0" data-testid="fx-stage" />
}
