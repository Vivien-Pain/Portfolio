import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js"
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader.js"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"

export interface ModelItem {
  id: string
  label: string
  role: string
  url: string
}

export interface StackedLayer {
  id: string
  label: string
  url: string
  targetScale?: number
  gap?: number
}

interface ModelViewer3DProps {
  modelUrl?: string
  title: string
  models?: ModelItem[]
  stackedLayers?: StackedLayer[]
  diorama?: boolean
}

type LoadState = "loading" | "loaded" | "missing"

const UNITY_DIORAMA_ASSETS = [
  {
    id: "cannon",
    url: "/assets/models/unity/Cannon.fbx",
    size: 1.65,
    position: [-0.23, 0, 0.04],
    color: "#b84a3b",
  },
  {
    id: "puddle",
    url: "/assets/models/unity/PuddleModel.fbx",
    size: 1.75,
    position: [0, 0, 0.02],
    color: "#63a8b4",
  },
  {
    id: "knight",
    url: "/assets/models/unity/knight_shield.glb",
    size: 1.55,
    position: [0.23, 0, 0.04],
    color: "#77849b",
  },
  {
    id: "lego",
    url: "/assets/models/unity/lego_figure.glb",
    size: 1.35,
    position: [-0.29, 0, -0.2],
    color: "#e6b842",
  },
  {
    id: "doll",
    url: "/assets/models/unity/russian_doll.glb",
    size: 1.55,
    position: [0.02, 0, -0.23],
    color: "#ca6559",
  },
  {
    id: "car",
    url: "/assets/models/unity/car.fbx",
    size: 1.45,
    position: [0.3, 0, -0.19],
    color: "#d99439",
  },
  {
    id: "airplane",
    url: "/assets/models/unity/PaperAirplane.fbx",
    size: 1.35,
    position: [-0.02, 1.8, 0.25],
    color: "#f3eee4",
  },
  {
    id: "rubik",
    url: "/assets/models/unity/rubik.fbx",
    size: 1.05,
    position: [-0.42, 0, -0.36],
    color: "#4b6091",
  },
  {
    id: "cards",
    url: "/assets/models/unity/cardDeck.fbx",
    size: 1.15,
    position: [0.4, 0, -0.36],
    color: "#b84b49",
  },
  {
    id: "pawn",
    url: "/assets/models/unity/pawn.fbx",
    size: 1.05,
    position: [0.42, 0, 0.36],
    color: "#8a9d6a",
  },
] satisfies Array<{
  id: string
  url: string
  size: number
  position: [number, number, number]
  color: string
}>

export function ModelViewer3D({
  modelUrl,
  title,
  models,
  stackedLayers,
  diorama,
}: ModelViewer3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [state, setState] = useState<LoadState>("loading")
  const [activeIndex, setActiveIndex] = useState(0)
  const [exploded, setExploded] = useState(false)
  const explodedRef = useRef(false)

  useEffect(() => {
    explodedRef.current = exploded
  }, [exploded])

  const isMultiMode = Boolean(models && models.length > 0)
  const isStackedMode = Boolean(stackedLayers && stackedLayers.length > 0)
  const isDioramaMode = Boolean(diorama)
  const activeModel =
    isMultiMode && models ? models[activeIndex] || models[0] : undefined
  const currentUrl = activeModel ? activeModel.url : modelUrl || ""

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let disposed = false
    let frameId = 0
    setState("loading")

    const width = container.clientWidth || 640
    const height = container.clientHeight || 420

    const scene = new THREE.Scene()
    scene.background = new THREE.Color("#f5efe8")

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100)
    if (isDioramaMode) {
      camera.position.set(0, 9.5, 14)
    } else if (isStackedMode) {
      camera.position.set(0, 2.5, 4.1)
    } else {
      camera.position.set(0, 1.4, 3.8)
    }

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    if (isDioramaMode) {
      renderer.shadowMap.enabled = true
      renderer.shadowMap.type = THREE.PCFShadowMap
    }
    container.innerHTML = ""
    container.appendChild(renderer.domElement)

    const ambientLight = new THREE.AmbientLight(
      "#fff8f2",
      isDioramaMode ? 0.55 : 1.2,
    )
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(
      "#ffffff",
      isDioramaMode ? 0.9 : 1.65,
    )
    keyLight.position.set(4, 6, 4)
    if (isDioramaMode) {
      keyLight.castShadow = true
      keyLight.shadow.mapSize.set(1024, 1024)
      keyLight.shadow.blurSamples = 8
      keyLight.shadow.camera.left = -8
      keyLight.shadow.camera.right = 8
      keyLight.shadow.camera.top = 8
      keyLight.shadow.camera.bottom = -8
      keyLight.shadow.bias = -0.0002
      keyLight.shadow.radius = 4
    }
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(
      "#6d1527",
      isDioramaMode ? 0.12 : 0.7,
    )
    rimLight.position.set(-4, 2, -4)
    scene.add(rimLight)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.enableZoom = false
    controls.autoRotate = true
    controls.autoRotateSpeed = isDioramaMode ? 0.65 : isStackedMode ? 1.2 : 1.6
    controls.target.set(
      0,
      isDioramaMode ? 0.35 : isStackedMode ? 0.55 : 0.45,
      0,
    )

    const loader = new GLTFLoader()

    const layerObjects: Array<{
      object: THREE.Object3D
      baseY: number
      explodeOffset: number
    }> = []

    if (isDioramaMode) {
      const group = new THREE.Group()
      scene.add(group)

      const boardWidth = 12
      const addGround = (texture?: THREE.Texture) => {
        const image = texture?.image as {
          width?: number
          height?: number
        } | undefined
        const aspect =
          image?.width && image.height ? image.width / image.height : 1.5
        const boardDepth = boardWidth / aspect
        const material = texture
          ? new THREE.MeshStandardMaterial({
              map: texture,
              roughness: 0.9,
              metalness: 0,
            })
          : new THREE.MeshStandardMaterial({
              color: "#b78f6c",
              roughness: 0.95,
            })
        const ground = new THREE.Mesh(
          new THREE.PlaneGeometry(boardWidth, boardDepth),
          material,
        )
        ground.rotation.x = -Math.PI / 2
        ground.position.y = -0.025
        ground.receiveShadow = true
        group.add(ground)
        return boardDepth
      }

      const groundPromise = new Promise<number>((resolve) => {
        new THREE.TextureLoader().load(
          "/assets/models/unity/Tapis.jpeg",
          (texture) => {
            if (disposed) {
              texture.dispose()
              resolve(boardWidth / 1.5)
              return
            }
            texture.colorSpace = THREE.SRGBColorSpace
            resolve(addGround(texture))
          },
          undefined,
          (error) => {
            console.error(
              "Impossible de charger le tapis du diorama Unity.",
              error,
            )
            resolve(disposed ? boardWidth / 1.5 : addGround())
          },
        )
      })

      const fbxLoader = new FBXLoader()
      const loadDioramaAsset = (
        asset: typeof UNITY_DIORAMA_ASSETS[number],
      ): Promise<{ asset: typeof asset, root: THREE.Object3D } | null> =>
        new Promise((resolve) => {
          const onLoad = (root: THREE.Object3D) => resolve({ asset, root })
          const onError = (error: unknown) => {
            console.error(
              `Impossible de charger l'asset Unity ${asset.url}.`,
              error,
            )
            resolve(null)
          }
          if (asset.url.toLowerCase().endsWith(".fbx")) {
            fbxLoader.load(asset.url, onLoad, undefined, onError)
          } else {
            loader.load(
              asset.url,
              (gltf) => onLoad(gltf.scene),
              undefined,
              onError,
            )
          }
        })

      Promise.all([
        Promise.all(UNITY_DIORAMA_ASSETS.map(loadDioramaAsset)),
        groundPromise,
      ]).then(([results, boardDepth]) => {
        if (disposed) return

        const loadedAssets = results.filter(
          (entry): entry is {
            asset: typeof UNITY_DIORAMA_ASSETS[number]
            root: THREE.Object3D
          } => entry !== null,
        )

        loadedAssets.forEach(({ asset, root }) => {
          root.rotation.y =
            asset.id === "car"
              ? -Math.PI / 8
              : asset.id === "airplane"
                ? Math.PI / 7
                : 0
          const initialBox = new THREE.Box3().setFromObject(root)
          const initialSize = new THREE.Vector3()
          initialBox.getSize(initialSize)
          const maxDimension =
            Math.max(initialSize.x, initialSize.y, initialSize.z) || 1
          root.scale.setScalar(asset.size / maxDimension)

          const bounds = new THREE.Box3().setFromObject(root)
          const center = new THREE.Vector3()
          bounds.getCenter(center)
          root.position.set(
            asset.position[0] * boardWidth - center.x,
            asset.position[1] - bounds.min.y,
            asset.position[2] * boardDepth - center.z,
          )

          root.traverse((object) => {
            if (object instanceof THREE.Light) {
              object.visible = false
              return
            }
            if (!(object instanceof THREE.Mesh)) return
            object.castShadow = true
            object.receiveShadow = true
            const materials = Array.isArray(object.material)
              ? object.material
              : [object.material]
            const normalizedMaterials = materials.map((material) => {
              const source = material as THREE.Material & {
                color?: THREE.Color
                map?: THREE.Texture | null
              }
              const mapImage = source.map?.image as
                | { width?: number; height?: number }
                | undefined
              const hasTexture = Boolean(mapImage?.width && mapImage.height)
              if (hasTexture || !asset.url.toLowerCase().endsWith(".fbx")) {
                return material
              }
              source.map?.dispose()
              material.dispose()
              return new THREE.MeshStandardMaterial({
                color: asset.color,
                roughness: 0.82,
                metalness: 0.02,
              })
            })
            object.material = Array.isArray(object.material)
              ? normalizedMaterials
              : normalizedMaterials[0]
          })

          group.add(root)
        })

        if (loadedAssets.length === 0) {
          setState("missing")
          return
        }

        const bounds = new THREE.Box3().setFromObject(group)
        const center = new THREE.Vector3()
        bounds.getCenter(center)
        group.position.x -= center.x
        group.position.z -= center.z
        setState("loaded")
      })
    } else if (isStackedMode && stackedLayers) {
      const group = new THREE.Group()
      scene.add(group)

      Promise.all(
        stackedLayers.map(
          (layer) =>
            new Promise<{ layer: StackedLayer, root: THREE.Object3D } | null>(
              (resolve) => {
                loader.load(
                  layer.url,
                  (gltf) => resolve({ layer, root: gltf.scene }),
                  undefined,
                  () => resolve(null),
                )
              },
            ),
        ),
      ).then((results) => {
        if (disposed) return
        const valid = results.filter(
          (entry): entry is { layer: StackedLayer, root: THREE.Object3D } =>
            entry !== null,
        )

        if (valid.length === 0) {
          setState("missing")
          return
        }

        let currentY = 0
        valid.forEach((entry, idx) => {
          const { layer, root } = entry
          const box = new THREE.Box3().setFromObject(root)
          const size = new THREE.Vector3()
          const center = new THREE.Vector3()
          box.getSize(size)
          box.getCenter(center)

          const maxHoriz = Math.max(size.x, size.z) || 1
          const targetW = layer.targetScale ?? 1.8
          const scale = targetW / maxHoriz
          root.scale.setScalar(scale)

          const scaledBox = new THREE.Box3().setFromObject(root)
          const scaledCenter = new THREE.Vector3()
          const scaledSize = new THREE.Vector3()
          scaledBox.getCenter(scaledCenter)
          scaledBox.getSize(scaledSize)

          root.position.x -= scaledCenter.x
          root.position.z -= scaledCenter.z
          const yOffset = currentY - scaledBox.min.y
          root.position.y = yOffset

          const explodeOffset = idx * 0.28
          layerObjects.push({
            object: root,
            baseY: yOffset,
            explodeOffset,
          })

          group.add(root)
          currentY += scaledSize.y * (layer.gap ?? 0.85)
        })

        const groupBox = new THREE.Box3().setFromObject(group)
        const groupCenter = new THREE.Vector3()
        groupBox.getCenter(groupCenter)
        group.position.x -= groupCenter.x
        group.position.z -= groupCenter.z
        group.position.y -= groupCenter.y - 0.55

        setState("loaded")
      })
    } else if (currentUrl) {
      loader.load(
        currentUrl,
        (gltf) => {
          if (disposed) return
          const root = gltf.scene
          const box = new THREE.Box3().setFromObject(root)
          const size = new THREE.Vector3()
          const center = new THREE.Vector3()
          box.getSize(size)
          box.getCenter(center)

          const maxDim = Math.max(size.x, size.y, size.z) || 1
          const scale = 2.2 / maxDim
          root.scale.setScalar(scale)
          root.position.sub(center.multiplyScalar(scale))
          root.position.y += 0.45

          scene.add(root)
          setState("loaded")
        },
        undefined,
        () => {
          if (disposed) return
          setState("missing")
        },
      )
    } else {
      setState("missing")
    }

    const onResize = () => {
      if (!container || disposed) return
      const w = container.clientWidth || 640
      const h = container.clientHeight || 420
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener("resize", onResize)

    const animate = () => {
      if (disposed) return
      frameId = window.requestAnimationFrame(animate)

      if (layerObjects.length > 0) {
        const isExp = explodedRef.current
        for (const item of layerObjects) {
          const targetY = item.baseY + (isExp ? item.explodeOffset : 0)
          item.object.position.y += (targetY - item.object.position.y) * 0.09
        }
      }

      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      disposed = true
      window.removeEventListener("resize", onResize)
      window.cancelAnimationFrame(frameId)
      controls.dispose()
      renderer.dispose()
      if (isDioramaMode) {
        scene.traverse((object) => {
          if (!(object instanceof THREE.Mesh)) return
          object.geometry.dispose()
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material]
          materials.forEach((material) => {
            if ("map" in material && material.map instanceof THREE.Texture)
              material.map.dispose()
            material.dispose()
          })
        })
      }
    }
  }, [currentUrl, isDioramaMode, isStackedMode, stackedLayers])

  return (
    <div className="model-viewer-block">
      <div className="model-viewer-wrap">
        <div
          aria-label={`Aperçu 3D interactif — ${
            activeModel ? activeModel.label : title
          }`}
          className={`model-viewer-canvas ${state === "loaded" ? "is-loaded" : ""}`}
          ref={containerRef}
        />

        <div
          aria-hidden={state !== "loading"}
          className={`model-viewer-overlay model-viewer-overlay--loading ${
            state === "loading" ? "is-visible" : ""
          }`}
        >
          <span className="model-viewer-spinner" aria-hidden="true" />
          <span className="model-viewer-loading-text">Chargement du modèle 3D…</span>
        </div>

        {state === "missing" && (
          <div className="model-viewer-overlay model-viewer-overlay--missing">
            <p>
              Modèle 3D à déposer dans{" "}
              <code>
                {isDioramaMode
                  ? "/public/assets/models/unity/"
                  : isStackedMode
                    ? "/public/assets/models/make-burger/"
                    : isMultiMode
                      ? "/public/assets/models/tower-defense/"
                      : "/public/assets/models/"}
              </code>
            </p>
            {activeModel ? (
              <small>{activeModel.url}</small>
            ) : modelUrl ? (
              <small>{modelUrl}</small>
            ) : null}
          </div>
        )}

        {isStackedMode && (
          <button
            aria-pressed={exploded}
            className={`explode-toggle-btn ${exploded ? "active" : ""}`}
            onClick={() => setExploded((prev) => !prev)}
            type="button"
          >
            {exploded ? "Assembler le burger" : "Vue éclatée"}
          </button>
        )}
      </div>

      {isMultiMode && models && activeModel && (
        <div className="model-switcher-bar">
          <div className="model-switcher-info">
            <strong>{activeModel.label}</strong>
            <span>{activeModel.role}</span>
          </div>
          <div
            className="model-switcher-pills"
            role="tablist"
            aria-label="Choisir un modèle 3D"
          >
            {models.map((item, idx) => (
              <button
                aria-selected={idx === activeIndex}
                className={`model-pill ${idx === activeIndex ? "active" : ""}`}
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                role="tab"
                type="button"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
