// Escena básica
const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
document.body.appendChild(renderer.domElement)

const light = new THREE.DirectionalLight(0xffffff, 1)
light.position.set(5, 10, 7.5)
scene.add(light)

const material = new THREE.MeshStandardMaterial({ color: 0xffffff })

// Función para crear un hueso (limb)
function createBone(w, h, d) {
    const geom = new THREE.BoxGeometry(w, h, d)
    const mesh = new THREE.Mesh(geom, material)
    mesh.position.y = -h / 2 // Para rotar desde el extremo superior
    return mesh
}

// Crear un brazo completo
function createArm(side) {
    const shoulder = new THREE.Group()
    shoulder.position.set(side * 1, 3.5, 0)

    const upperArm = new THREE.Group()
    const upperArmBone = createBone(0.3, 1, 0.3)
    upperArm.add(upperArmBone)

    const elbow = new THREE.Group()
    elbow.position.y = -1

    const lowerArm = new THREE.Group()
    const lowerArmBone = createBone(0.3, 1, 0.3)
    lowerArm.add(lowerArmBone)

    elbow.add(lowerArm)
    upperArm.add(elbow)
    shoulder.add(upperArm)

    return {
        shoulder,
        upperArm,
        elbow,
        lowerArm
    }
}

// Crear una pierna completa
function createLeg(side) {
    const hip = new THREE.Group()
    hip.position.set(side * 0.5, 1.5, 0)

    const upperLeg = new THREE.Group()
    const upperLegBone = createBone(0.4, 1.2, 0.4)
    upperLeg.add(upperLegBone)

    const knee = new THREE.Group()
    knee.position.y = -1.2

    const lowerLeg = new THREE.Group()
    const lowerLegBone = createBone(0.4, 1.2, 0.4)
    lowerLeg.add(lowerLegBone)

    knee.add(lowerLeg)
    upperLeg.add(knee)
    hip.add(upperLeg)

    return {
        hip,
        upperLeg,
        knee,
        lowerLeg
    }
}

// Stickman root
const stickman = new THREE.Group()

// Torso
const torso = new THREE.Group()
const chest = createBone(1, 2, 0.5)
torso.add(chest)
torso.position.y = 3
stickman.add(torso)

// Cuello y cabeza
const neck = new THREE.Group()
neck.position.y = 2

const head = new THREE.Group()
const headMesh = createBone(0.8, 0.8, 0.8)
head.add(headMesh)
head.position.y = 0.5

neck.add(head)
torso.add(neck)

// Brazos
const leftArm = createArm(-1)
const rightArm = createArm(1)
stickman.add(leftArm.shoulder)
stickman.add(rightArm.shoulder)

// Piernas
const leftLeg = createLeg(-1)
const rightLeg = createLeg(1)
stickman.add(leftLeg.hip)
stickman.add(rightLeg.hip)

// Añadir al mundo
scene.add(stickman)

// Cámara
camera.position.set(0, 3, 8)

// Animación
const clock = new THREE.Clock()

function animate() {
    requestAnimationFrame(animate)
    const t = clock.getElapsedTime()
    const speed = 3

    // Movimiento de torso y cabeza
    stickman.position.x = Math.sin(t * 1.5) * 0.3
    head.rotation.y = Math.sin(t * 1.2) * 0.3
    neck.rotation.z = Math.sin(t * 0.8) * 0.1

    // Brazos más articulados
    leftArm.shoulder.rotation.z = Math.sin(t * speed) * 0.6
    leftArm.elbow.rotation.z = Math.cos(t * speed) * 0.5

    rightArm.shoulder.rotation.z = -Math.sin(t * speed) * 0.6
    rightArm.elbow.rotation.z = -Math.cos(t * speed) * 0.5

    // Piernas más articuladas
    leftLeg.hip.rotation.x = Math.sin(t * speed) * 0.5
    leftLeg.knee.rotation.x = Math.max(0, -Math.sin(t * speed)) * 0.6

    rightLeg.hip.rotation.x = -Math.sin(t * speed) * 0.5
    rightLeg.knee.rotation.x = Math.max(0, Math.sin(t * speed)) * 0.6

    renderer.render(scene, camera)
}

animate()
