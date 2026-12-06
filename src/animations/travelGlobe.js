import {
  BufferGeometry, Color, Float32BufferAttribute, Group, Line, LineBasicMaterial,
  PerspectiveCamera, Points, PointsMaterial, Scene, Vector3, WebGLRenderer,
} from 'three'

function coordinates(latitude, longitude, radius) {
  const lat = latitude * Math.PI / 180
  const lon = longitude * Math.PI / 180
  return new Vector3(radius * Math.cos(lat) * Math.sin(lon), radius * Math.sin(lat), radius * Math.cos(lat) * Math.cos(lon))
}

export function mountGlobe(host, ScrollTrigger) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
  const scene = new Scene()
  const camera = new PerspectiveCamera(37, 1, 0.1, 30)
  camera.position.z = 4.8
  const globe = new Group()
  scene.add(globe)
  const points = []
  for (let index = 0; index < 800; index++) {
    const latitude = Math.asin(1 - 2 * (index + 0.5) / 800) * 180 / Math.PI
    points.push(coordinates(latitude, index * 137.508, 1))
  }
  const geometry = new BufferGeometry().setFromPoints(points)
  const dots = new PointsMaterial({ color: new Color('#e9d6a2'), transparent: true, opacity: 0.68, size: 0.017 })
  globe.add(new Points(geometry, dots))
  const routeMaterial = new LineBasicMaterial({ color: '#f3c16b', transparent: true, opacity: 0.8 })
  const origin = coordinates(28.6, 77.2, 1)
  for (const [latitude, longitude] of [[48.9, 2.4], [35.7, 139.7], [1.35, 103.8], [-8.65, 115.2]]) {
    const destination = coordinates(latitude, longitude, 1)
    const route = Array.from({ length: 42 }, (_, index) => {
      const fraction = index / 41
      return origin.clone().lerp(destination, fraction).normalize().multiplyScalar(1 + 0.26 * Math.sin(Math.PI * fraction))
    })
    globe.add(new Line(new BufferGeometry().setFromPoints(route), routeMaterial))
  }
  const markers = new BufferGeometry()
  markers.setAttribute('position', new Float32BufferAttribute(origin.toArray(), 3))
  const markerMaterial = new PointsMaterial({ color: '#fff3bc', size: 0.072 })
  globe.add(new Points(markers, markerMaterial))
  host.append(renderer.domElement)

  function render(progress) {
    globe.rotation.set(0.13 + progress * 0.18, -1.65 + progress * 1.24, -0.13)
    renderer.render(scene, camera)
  }
  const trigger = ScrollTrigger.create({
    trigger: host.closest('.trust-scene'),
    start: 'top bottom', end: 'bottom top', onUpdate: ({ progress }) => render(progress),
  })
  function resize() {
    const width = host.clientWidth
    const height = host.clientHeight
    if (!width || !height) return
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.setSize(width, height, false)
    render(trigger.progress)
  }
  const observer = new ResizeObserver(resize)
  observer.observe(host)
  resize()
  return () => {
    trigger.kill()
    observer.disconnect()
    globe.traverse((item) => item.geometry?.dispose())
    dots.dispose()
    routeMaterial.dispose()
    markerMaterial.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }
}
