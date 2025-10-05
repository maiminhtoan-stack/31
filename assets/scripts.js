// scripts.js
import * as THREE from "three";

let scene = new THREE.Scene();
let camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
let renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const stars = new THREE.Group();
scene.add(stars);

// 🌟 tạo nền sao
for (let i = 0; i < 200; i++) {
  const star = new THREE.Mesh(
    new THREE.SphereGeometry(Math.random() * 0.05, 8, 8),
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );
  star.position.set((Math.random() - 0.5) * 100, Math.random() * 50, (Math.random() - 0.5) * 100);
  stars.add(star);
}

// 💥 hiệu ứng pháo hoa
const fireworks = [];
function createFirework() {
  const group = new THREE.Group();
  const color = 0xffffff;
  for (let i = 0; i < 100; i++) {
    const p = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 8, 8),
      new THREE.MeshBasicMaterial({ color })
    );
    const theta = Math.random() * 2 * Math.PI;
    const phi = Math.acos(2 * Math.random() - 1);
    p.userData.velocity = new THREE.Vector3(
      Math.sin(phi) * Math.cos(theta),
      Math.cos(phi),
      Math.sin(phi) * Math.sin(theta)
    ).multiplyScalar(Math.random() * 0.6 + 0.2);
    group.add(p);
  }
  group.position.set((Math.random() - 0.5) * 20, Math.random() * 10 + 2, (Math.random() - 0.5) * 20);
  fireworks.push(group);
  scene.add(group);
}

// 💖 tạo trái tim
let heart, heartVisible = false;
function createHeart() {
  const heartPoints = [];
  for (let i = 0; i < 2000; i++) {
    const t = Math.random() * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    const z = (Math.random() - 0.5) * 4;
    heartPoints.push(new THREE.Vector3(x, y, z));
  }
  const geometry = new THREE.BufferGeometry().setFromPoints(heartPoints);
  const material = new THREE.PointsMaterial({ color: 0xff90d0, size: 0.12, opacity: 0.9, transparent: true });
  heart = new THREE.Points(geometry, material);
  heart.scale.set(0.5, 0.5, 0.5);
  scene.add(heart);
  heartVisible = true;
}

// 🎥 hoạt ảnh
camera.position.z = 25;
let startTime = Date.now();

function animate() {
  requestAnimationFrame(animate);
  let elapsed = (Date.now() - startTime) / 1000;
  stars.rotation.y += 0.0005;

  if (elapsed < 5) {
    if (Math.random() < 0.05) createFirework();
    fireworks.forEach(fw => fw.children.forEach(p => {
      p.position.add(p.userData.velocity);
      p.material.opacity -= 0.008;
    }));
  } else {
    if (!heartVisible) createHeart();
    if (heart) {
      heart.rotation.y += 0.01;
      heart.rotation.x += 0.005;
      heart.scale.x = 0.5 + Math.sin(elapsed * 2) * 0.02;
      heart.scale.y = 0.5 + Math.sin(elapsed * 2) * 0.02;
    }
  }

  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
