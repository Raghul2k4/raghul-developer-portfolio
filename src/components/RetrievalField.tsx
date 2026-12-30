import type { BufferAttribute, Material } from 'three'
import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../lib/scroll'

/**
 * Hero-only Three.js accent: an embedding point-field. The pointer acts as
 * the query vector — nearby points brighten and connect to it, the way a
 * retrieval step surfaces the closest records. Lazy-loaded, paused while
 * off-screen, and replaced by a static gradient if WebGL is unavailable.
 * Text is never rendered inside the canvas, so SEO copy stays readable.
 */
export default function RetrievalField() {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const host = hostRef.current
    if (!host || failed) return
    let disposed = false
    let cleanup: (() => void) | undefined

    ;(async () => {
      try {
        const THREE = await import('three')
        if (disposed || !hostRef.current) return

        const reduced = prefersReducedMotion()
        const width = () => host.clientWidth || 1
        const height = () => host.clientHeight || 1

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        renderer.setSize(width(), height())
        renderer.domElement.setAttribute('aria-hidden', 'true')
        host.appendChild(renderer.domElement)

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(55, width() / height(), 0.1, 200)
        camera.position.set(0, 0, 62)

        // Embedding points, denser toward the right where the field lives.
        // Fewer on small screens so mobile GPUs stay comfortable.
        const COUNT = window.innerWidth < 768 ? 420 : 850
        const positions = new Float32Array(COUNT * 3)
        const colors = new Float32Array(COUNT * 3)
        const bone = new THREE.Color('#ede8da')
        const signal = new THREE.Color('#c8f04a')
        for (let i = 0; i < COUNT; i++) {
          const x = (Math.random() - 0.38) * 92
          const y = (Math.random() - 0.5) * 52
          const z = (Math.random() - 0.5) * 18
          positions.set([x, y, z], i * 3)
          const c = Math.random() < 0.16 ? signal : bone
          const dim = 0.32 + Math.random() * 0.5
          colors.set([c.r * dim, c.g * dim, c.b * dim], i * 3)
        }
        const geometry = new THREE.BufferGeometry()
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))
        // Round soft sprite so points read as embeddings, not squares.
        const spriteCanvas = document.createElement('canvas')
        spriteCanvas.width = spriteCanvas.height = 64
        const ctx = spriteCanvas.getContext('2d')
        if (ctx) {
          const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
          grad.addColorStop(0, 'rgba(255,255,255,1)')
          grad.addColorStop(0.4, 'rgba(255,255,255,0.9)')
          grad.addColorStop(1, 'rgba(255,255,255,0)')
          ctx.fillStyle = grad
          ctx.fillRect(0, 0, 64, 64)
        }
        const sprite = new THREE.CanvasTexture(spriteCanvas)
        const points = new THREE.Points(
          geometry,
          new THREE.PointsMaterial({
            size: 1.15,
            map: sprite,
            vertexColors: true,
            transparent: true,
            opacity: 0.9,
            sizeAttenuation: true,
            depthWrite: false,
          }),
        )
        scene.add(points)

        // Query links: at most 48 segments from cursor-projected point.
        const MAX_LINKS = 48
        const linkPositions = new Float32Array(MAX_LINKS * 6)
        const linkGeometry = new THREE.BufferGeometry()
        linkGeometry.setAttribute('position', new THREE.BufferAttribute(linkPositions, 3))
        const links = new THREE.LineSegments(
          linkGeometry,
          new THREE.LineBasicMaterial({
            color: new THREE.Color('#c8f04a'),
            transparent: true,
            opacity: 0.55,
            depthWrite: false,
          }),
        )
        links.frustumCulled = false
        scene.add(links)

        // Constellation mesh: precomputed neighbour pairs (the cloud rotates
        // as one group, so pairs stay valid). Faint bone web under the
        // brighter pointer-to-point query links above.
        const pairPositions: number[] = []
        const probe = new THREE.Vector3()
        const other = new THREE.Vector3()
        for (let i = 0; i < COUNT && pairPositions.length < 240 * 6; i++) {
          probe.fromArray(positions, i * 3)
          for (let j = i + 1; j < COUNT && pairPositions.length < 240 * 6; j++) {
            other.fromArray(positions, j * 3)
            if (probe.distanceTo(other) < 7.5) {
              pairPositions.push(probe.x, probe.y, probe.z, other.x, other.y, other.z)
            }
          }
        }
        const meshGeometry = new THREE.BufferGeometry()
        meshGeometry.setAttribute(
          'position',
          new THREE.BufferAttribute(new Float32Array(pairPositions), 3),
        )
        const mesh = new THREE.LineSegments(
          meshGeometry,
          new THREE.LineBasicMaterial({
            color: new THREE.Color('#ede8da'),
            transparent: true,
            opacity: 0.1,
            depthWrite: false,
          }),
        )
        mesh.frustumCulled = false
        scene.add(mesh)

        const pointer = new THREE.Vector2(10, 10) // parked off-field until first move
        const pointerTarget = new THREE.Vector2(10, 10)
        const hasPointer = { value: false }

        const onPointerMove = (event: PointerEvent) => {
          if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
          hasPointer.value = true
          pointerTarget.set(
            (event.clientX / window.innerWidth) * 2 - 1,
            -(event.clientY / window.innerHeight) * 2 + 1,
          )
        }
        window.addEventListener('pointermove', onPointerMove, { passive: true })

        const vector = new THREE.Vector3()
        function updateLinks() {
          linkGeometry.setDrawRange(0, 0)
          if (!hasPointer.value) return
          vector.set(pointer.x, pointer.y, 0.5).unproject(camera)
          const dir = vector.sub(camera.position).normalize()
          const dist = -camera.position.z / dir.z
          const query = camera.position.clone().add(dir.multiplyScalar(dist))

          let written = 0
          const pos = geometry.getAttribute('position') as BufferAttribute
          const p = new THREE.Vector3()
          for (let i = 0; i < COUNT && written < MAX_LINKS; i++) {
            p.fromBufferAttribute(pos, i)
            if (p.distanceTo(query) < 17) {
              linkPositions.set([p.x, p.y, p.z, query.x, query.y, query.z], written * 6)
              written++
            }
          }
          linkGeometry.setDrawRange(0, written * 2)
          ;(linkGeometry.getAttribute('position') as BufferAttribute).needsUpdate = true
        }

        let raf = 0
        let visible = true
        const renderFrame = () => {
          pointer.lerp(pointerTarget, 0.08)
          points.rotation.z += 0.0004
          points.rotation.y += (pointer.x * 0.06 - points.rotation.y) * 0.03
          mesh.rotation.copy(points.rotation)
          mesh.position.y = points.position.y = Math.sin(performance.now() * 0.0004) * 0.7
          updateLinks()
          renderer.render(scene, camera)
        }
        const loop = () => {
          raf = requestAnimationFrame(loop)
          if (visible && !document.hidden) renderFrame()
        }

        const onResize = () => {
          camera.aspect = width() / height()
          camera.updateProjectionMatrix()
          renderer.setSize(width(), height())
          if (reduced) renderFrame()
        }
        window.addEventListener('resize', onResize)

        const io = new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting
          },
          { threshold: 0 },
        )
        io.observe(host)

        if (reduced) {
          pointer.copy(pointerTarget.set(0.45, 0.25))
          hasPointer.value = true
          renderFrame()
        } else {
          loop()
        }

        cleanup = () => {
          cancelAnimationFrame(raf)
          io.disconnect()
          window.removeEventListener('pointermove', onPointerMove)
          window.removeEventListener('resize', onResize)
          geometry.dispose()
          linkGeometry.dispose()
          meshGeometry.dispose()
          sprite.dispose()
          ;(points.material as Material).dispose()
          ;(links.material as Material).dispose()
          ;(mesh.material as Material).dispose()
          renderer.dispose()
          renderer.domElement.remove()
        }
      } catch {
        if (!disposed) setFailed(true)
      }
    })()

    return () => {
      disposed = true
      cleanup?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [failed])

  return (
    <div ref={hostRef} aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {/* Static gradient fallback (also underlays the canvas). */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_78%_38%,rgba(200,240,74,0.13),transparent_70%),radial-gradient(ellipse_60%_50%_at_50%_110%,rgba(200,240,74,0.05),transparent_70%)]" />
    </div>
  )
}
