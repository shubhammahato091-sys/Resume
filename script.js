// ==========================================
// 1. THREE.JS 3D BACKGROUND ANIMATION
// ==========================================
const canvas = document.getElementById('webgl-canvas');

// Scene Setup
const scene = new THREE.Scene();

// Camera Setup
const camera = new THREE.PerspectiveCamera(
    75, 
    window.innerWidth / window.innerHeight, 
    0.1, 
    1000
);
camera.position.z = 30;

// Renderer Setup
const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Interactive Floating Particles Setup
const particlesCount = 700;
const posArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 80;
}

const particlesGeometry = new THREE.BufferGeometry();
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

// Particle Material
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.15,
    color: 0x00f2fe,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Add a Central Rotating 3D Geometric Mesh
const torusGeo = new THREE.TorusKnotGeometry(10, 3, 100, 16);
const torusMat = new THREE.MeshBasicMaterial({
    color: 0x7f00ff,
    wireframe: true,
    transparent: true,
    opacity: 0.15
});
const torusKnot = new THREE.Mesh(torusGeo, torusMat);
scene.add(torusKnot);

// Mouse Movement Effect
let mouseX = 0;
let mouseY = 0;

window.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
    mouseY = -(event.clientY / window.innerHeight - 0.5) * 2;
});

// Render Loop
const clock = new THREE.Clock();

function animate() {
    const elapsedTime = clock.getElapsedTime();

    // Rotate 3D Geometry
    torusKnot.rotation.x = elapsedTime * 0.1;
    torusKnot.rotation.y = elapsedTime * 0.15;

    // Gently move particles based on mouse
    particlesMesh.rotation.y = elapsedTime * 0.03 + mouseX * 0.1;
    particlesMesh.rotation.x = -mouseY * 0.1;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}

animate();

// Handle Window Resizing
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// ==========================================
// 2. PARALLAX 3D CARD TILT EFFECT
// ==========================================
const cards = document.querySelectorAll('.float-3d');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; 
        const y = e.clientY - rect.top; 

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    });
});