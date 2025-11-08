const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const hearts = [];

// Yurak shakli
const heartShape = new THREE.Shape();
heartShape.moveTo(0, 0);
heartShape.bezierCurveTo(0, 3, 3, 3, 3, 0);
heartShape.bezierCurveTo(3, -3, 0, -6, 0, -3);
heartShape.bezierCurveTo(0, -6, -3, -3, -3, 0);
heartShape.bezierCurveTo(-3, 3, 0, 3, 0, 0);

const geometry = new THREE.ExtrudeGeometry(heartShape, {
    depth: 0.6,
    bevelEnabled: false
});
const material = new THREE.MeshPhongMaterial({
    color: 0xff0066,
    emissive: 0xff2b7a
});

// Ko‘plab yuraklar yaratamiz
for (let i = 0; i < 25; i++) {
    const heart = new THREE.Mesh(geometry, material);
    heart.position.set(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 25,
        (Math.random() - 0.5) * 30
    );
    heart.rotation.x = Math.random() * Math.PI;
    heart.rotation.y = Math.random() * Math.PI;
    heart.scale.setScalar(Math.random() * 0.6 + 0.3);
    scene.add(heart);
    hearts.push(heart);
}

// Yorug‘liklar
const light = new THREE.PointLight(0xffffff, 1.2);
light.position.set(5, 10, 10);
scene.add(light);

const ambient = new THREE.AmbientLight(0xff88aa, 0.6);
scene.add(ambient);

camera.position.z = 20;

// Animatsiya
function animate() {
    requestAnimationFrame(animate);
    hearts.forEach((h, i) => {
        h.rotation.x += 0.01;
        h.rotation.y += 0.015;
        h.position.y += Math.sin(Date.now() * 0.001 + i) * 0.015;
    });
    renderer.render(scene, camera);
}

animate();

// Responsive
window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
