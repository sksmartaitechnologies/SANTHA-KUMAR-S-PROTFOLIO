(() => {
  "use strict";

  const canvas = document.querySelector(".network-canvas");
  if (!canvas || !window.THREE || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const THREE = window.THREE;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(54, 1, 0.1, 100);
  camera.position.z = 17;

  const points = [];
  const count = 50;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [0x38bdf8, 0x22d3ee, 0x818cf8, 0x34d399, 0xf472b6, 0xfbbf24].map((color) => new THREE.Color(color));
  for (let i = 0; i < count; i += 1) {
    const point = {
      x: (Math.random() - 0.5) * 24,
      y: (Math.random() - 0.5) * 15,
      z: (Math.random() - 0.5) * 8,
      phase: Math.random() * Math.PI * 2,
      speed: 0.2 + Math.random() * 0.35,
      color: palette[i % palette.length]
    };
    points.push(point);
    positions.set([point.x, point.y, point.z], i * 3);
    colors.set([point.color.r, point.color.g, point.color.b], i * 3);
  }

  const pointGeometry = new THREE.BufferGeometry();
  pointGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  pointGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const pointMaterial = new THREE.PointsMaterial({ vertexColors: true, size: 0.095, transparent: true, opacity: 0.9, sizeAttenuation: true, depthWrite: false });
  const nodes = new THREE.Points(pointGeometry, pointMaterial);
  const networkGroup = new THREE.Group();
  networkGroup.add(nodes);
  scene.add(networkGroup);

  const maxConnections = count * count;
  const linePositions = new Float32Array(maxConnections * 6);
  const lineColors = new Float32Array(maxConnections * 6);
  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
  lineGeometry.setAttribute("color", new THREE.BufferAttribute(lineColors, 3));
  lineGeometry.setDrawRange(0, 0);
  const lines = new THREE.LineSegments(lineGeometry, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.23, depthWrite: false }));
  networkGroup.add(lines);

  const crystalGeometry = new THREE.IcosahedronGeometry(0.12, 0);
  const crystals = [];
  for (let i = 0; i < count; i += 5) {
    const material = new THREE.MeshBasicMaterial({ color: points[i].color, wireframe: true, transparent: true, opacity: 0.64 });
    const crystal = new THREE.Mesh(crystalGeometry, material);
    crystal.scale.setScalar(1 + (i % 3) * 0.35);
    crystal.position.set(points[i].x, points[i].y, points[i].z);
    crystals.push(crystal);
    networkGroup.add(crystal);
  }

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let scrollTarget = 0;
  let frame = 0;
  let width = 1;
  let height = 1;
  let disposed = false;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / Math.max(height, 1);
    camera.updateProjectionMatrix();
  }

  function onPointerMove(event) {
    pointer.targetX = (event.clientX / Math.max(width, 1) - 0.5) * 0.75;
    pointer.targetY = (0.5 - event.clientY / Math.max(height, 1)) * 0.55;
  }

  function onScroll() {
    scrollTarget = Math.min(window.scrollY / Math.max(document.documentElement.scrollHeight - height, 1), 1);
  }

  function animate() {
    if (disposed) return;
    frame = window.requestAnimationFrame(animate);
    const time = performance.now() * 0.00025;
    const activePositions = pointGeometry.attributes.position.array;
    for (let i = 0; i < count; i += 1) {
      const point = points[i];
      activePositions[i * 3] = point.x + Math.sin(time + point.phase) * 0.13;
      activePositions[i * 3 + 1] = point.y + Math.cos(time * point.speed + point.phase) * 0.16;
      activePositions[i * 3 + 2] = point.z;
    }
    pointGeometry.attributes.position.needsUpdate = true;

    let lineIndex = 0;
    const thresholdSquared = 19;
    for (let i = 0; i < count; i += 1) {
      for (let j = i + 1; j < count; j += 1) {
        const a = i * 3;
        const b = j * 3;
        const dx = activePositions[a] - activePositions[b];
        const dy = activePositions[a + 1] - activePositions[b + 1];
        const dz = activePositions[a + 2] - activePositions[b + 2];
        if (dx * dx + dy * dy + dz * dz < thresholdSquared) {
          linePositions[lineIndex++] = activePositions[a];
          linePositions[lineIndex++] = activePositions[a + 1];
          linePositions[lineIndex++] = activePositions[a + 2];
          linePositions[lineIndex++] = activePositions[b];
          linePositions[lineIndex++] = activePositions[b + 1];
          linePositions[lineIndex++] = activePositions[b + 2];
          const colorIndex = lineIndex - 6;
          lineColors[colorIndex] = points[i].color.r;
          lineColors[colorIndex + 1] = points[i].color.g;
          lineColors[colorIndex + 2] = points[i].color.b;
          lineColors[colorIndex + 3] = points[j].color.r;
          lineColors[colorIndex + 4] = points[j].color.g;
          lineColors[colorIndex + 5] = points[j].color.b;
        }
      }
    }
    lineGeometry.attributes.position.needsUpdate = true;
    lineGeometry.attributes.color.needsUpdate = true;
    lineGeometry.setDrawRange(0, lineIndex / 3);
    crystals.forEach((crystal, index) => {
      const pointIndex = index * 5;
      crystal.position.set(activePositions[pointIndex * 3], activePositions[pointIndex * 3 + 1], activePositions[pointIndex * 3 + 2]);
      crystal.rotation.x += 0.002;
      crystal.rotation.y += 0.003;
    });

    pointer.x += (pointer.targetX - pointer.x) * 0.035;
    pointer.y += (pointer.targetY - pointer.y) * 0.035;
    networkGroup.rotation.y = Math.sin(time) * 0.045 + pointer.x * 0.09;
    networkGroup.rotation.x = Math.cos(time * 0.75) * 0.025 + pointer.y * 0.06;
    camera.position.x = pointer.x;
    camera.position.y = pointer.y - scrollTarget * 1.2;
    camera.position.z = 17 - scrollTarget * 1.1;
    camera.lookAt(0, -scrollTarget * 1.2, 0);
    renderer.render(scene, camera);
  }

  function cleanup() {
    disposed = true;
    window.cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("scroll", onScroll);
    pointGeometry.dispose();
    lineGeometry.dispose();
    pointMaterial.dispose();
    lines.material.dispose();
    crystalGeometry.dispose();
    crystals.forEach((crystal) => crystal.material.dispose());
    renderer.dispose();
  }

  resize();
  onScroll();
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("pagehide", cleanup, { once: true });
  animate();
})();

(() => {
  "use strict";

  const canvas = document.querySelector("#hero-3d-stage");
  if (!canvas || !window.THREE) return;

  const THREE = window.THREE;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch (error) {
    console.error("The interactive 3D hero could not initialize WebGL.", error);
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 100);
  camera.position.set(0, 0, 8.6);
  scene.add(new THREE.AmbientLight(0xffffff, 1.35));

  const cyanLight = new THREE.PointLight(0x22d3ee, 15, 9);
  cyanLight.position.set(-2.6, 2.5, 3.5);
  scene.add(cyanLight);
  const violetLight = new THREE.PointLight(0x818cf8, 10, 8);
  violetLight.position.set(2.4, -1.6, 2.7);
  scene.add(violetLight);

  const colors = [0x0284c7, 0x22d3ee, 0x818cf8, 0x10b981];
  const visual = new THREE.Group();
  scene.add(visual);

  const core = new THREE.Group();
  visual.add(core);
  const coreGeometry = new THREE.IcosahedronGeometry(0.91, 2);
  const coreMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x22d3ee,
    emissive: 0x0284c7,
    emissiveIntensity: 0.22,
    metalness: 0.22,
    roughness: 0.16,
    transparent: true,
    opacity: 0.36,
    transmission: 0.18,
    thickness: 0.6,
    clearcoat: 1,
    depthWrite: false
  });
  core.add(new THREE.Mesh(coreGeometry, coreMaterial));

  const wireGeometry = new THREE.IcosahedronGeometry(1.02, 1);
  const wireMaterial = new THREE.MeshBasicMaterial({
    color: 0x22d3ee,
    wireframe: true,
    transparent: true,
    opacity: 0.58,
    depthWrite: false
  });
  core.add(new THREE.Mesh(wireGeometry, wireMaterial));

  const innerCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 24, 18),
    new THREE.MeshBasicMaterial({ color: 0x818cf8, transparent: true, opacity: 0.72 })
  );
  core.add(innerCore);

  const orbitGroup = new THREE.Group();
  visual.add(orbitGroup);
  const ringSpecs = [
    { radius: 1.52, color: 0x22d3ee, opacity: 0.58, rotation: [0.92, 0.18, 0.12] },
    { radius: 1.88, color: 0x818cf8, opacity: 0.42, rotation: [1.32, 0.72, 0.38] },
    { radius: 2.12, color: 0x10b981, opacity: 0.32, rotation: [0.42, 1.16, 0.16] }
  ];
  const ringMaterials = [];
  ringSpecs.forEach((spec) => {
    const material = new THREE.MeshBasicMaterial({
      color: spec.color,
      transparent: true,
      opacity: spec.opacity,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(spec.radius, 0.012, 8, 120), material);
    ring.rotation.set(spec.rotation[0], spec.rotation[1], spec.rotation[2]);
    orbitGroup.add(ring);
    ringMaterials.push(material);
  });

  const barGeometry = new THREE.BoxGeometry(0.105, 1, 0.105);
  const bars = [];
  const barCount = 32;
  for (let index = 0; index < barCount; index += 1) {
    const angle = (index / barCount) * Math.PI * 2;
    const color = colors[index % colors.length];
    const material = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.34,
      metalness: 0.16,
      roughness: 0.3,
      transparent: true,
      opacity: 0.8,
      depthWrite: false
    });
    const bar = new THREE.Mesh(barGeometry, material);
    bar.position.set(Math.cos(angle) * 2.35, -1.25, Math.sin(angle) * 1.53);
    bar.scale.y = 0.35;
    visual.add(bar);
    bars.push({ mesh: bar, phase: index * 0.43, material });
  }

  const particleCount = 116;
  const particlePositions = new Float32Array(particleCount * 3);
  const particleData = [];
  const particleColors = new Float32Array(particleCount * 3);
  for (let index = 0; index < particleCount; index += 1) {
    const radius = 2.3 + Math.random() * 1.35;
    const azimuth = Math.random() * Math.PI * 2;
    const elevation = (Math.random() - 0.5) * Math.PI * 0.72;
    const point = {
      x: radius * Math.cos(azimuth) * Math.cos(elevation),
      y: radius * Math.sin(elevation),
      z: radius * Math.sin(azimuth) * Math.cos(elevation),
      phase: Math.random() * Math.PI * 2
    };
    particleData.push(point);
    particlePositions.set([point.x, point.y, point.z], index * 3);
    const color = new THREE.Color(colors[index % colors.length]);
    particleColors.set([color.r, color.g, color.b], index * 3);
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
  particleGeometry.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));
  const particleMaterial = new THREE.PointsMaterial({
    vertexColors: true,
    size: 0.055,
    transparent: true,
    opacity: 0.92,
    sizeAttenuation: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  visual.add(new THREE.Points(particleGeometry, particleMaterial));

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, dragX: 0, dragY: 0 };
  let dragging = false;
  let previousX = 0;
  let previousY = 0;
  let frame = 0;
  let resizeObserver;
  let disposed = false;

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    const width = Math.max(bounds.width, 1);
    const height = Math.max(bounds.height, 1);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (reducedMotion) render(performance.now());
  }

  function render(now) {
    if (disposed) return;
    const time = now * 0.001;
    pointer.x += (pointer.targetX - pointer.x) * 0.055;
    pointer.y += (pointer.targetY - pointer.y) * 0.055;

    visual.rotation.y += ((pointer.dragX + pointer.x * 0.24) - visual.rotation.y) * 0.045;
    visual.rotation.x += ((pointer.dragY + pointer.y * 0.2) - visual.rotation.x) * 0.045;
    visual.rotation.z = Math.sin(time * 0.23) * 0.025;
    core.rotation.x += 0.0024;
    core.rotation.y += 0.004;
    const pulse = 1 + Math.sin(time * 1.6) * 0.035;
    core.scale.setScalar(pulse);
    innerCore.scale.setScalar(0.9 + (pulse - 1) * 2.2);
    orbitGroup.rotation.y += 0.0024;
    orbitGroup.rotation.x = Math.sin(time * 0.3) * 0.06;

    bars.forEach((item) => {
      const height = 0.32 + (0.5 + 0.5 * Math.sin(time * 1.75 + item.phase)) * 1.06;
      item.mesh.scale.y = height;
      item.mesh.position.y = -1.3 + height * 0.5;
      item.mesh.material.emissiveIntensity = 0.24 + height * 0.18;
    });

    for (let index = 0; index < particleCount; index += 1) {
      const point = particleData[index];
      particlePositions[index * 3] = point.x + Math.sin(time * 0.55 + point.phase) * 0.08;
      particlePositions[index * 3 + 1] = point.y + Math.cos(time * 0.65 + point.phase) * 0.1;
      particlePositions[index * 3 + 2] = point.z;
    }
    particleGeometry.attributes.position.needsUpdate = true;
    renderer.render(scene, camera);
  }

  function animate(now) {
    if (disposed) return;
    render(now);
    frame = window.requestAnimationFrame(animate);
  }

  function onPointerMove(event) {
    const bounds = canvas.getBoundingClientRect();
    pointer.targetX = ((event.clientX - bounds.left) / Math.max(bounds.width, 1) - 0.5) * 0.62;
    pointer.targetY = (0.5 - (event.clientY - bounds.top) / Math.max(bounds.height, 1)) * 0.48;
    if (dragging) {
      pointer.dragY += (event.clientX - previousX) * 0.008;
      pointer.dragX += (event.clientY - previousY) * 0.008;
      pointer.dragX = Math.max(-0.9, Math.min(0.9, pointer.dragX));
      previousX = event.clientX;
      previousY = event.clientY;
    }
    if (reducedMotion) render(performance.now());
  }

  function onPointerDown(event) {
    if (event.button !== 0) return;
    dragging = true;
    previousX = event.clientX;
    previousY = event.clientY;
    if (canvas.setPointerCapture) canvas.setPointerCapture(event.pointerId);
  }

  function onPointerUp(event) {
    dragging = false;
    if (canvas.hasPointerCapture && canvas.hasPointerCapture(event.pointerId)) {
      canvas.releasePointerCapture(event.pointerId);
    }
  }

  function onPointerLeave() {
    if (!dragging) {
      pointer.targetX = 0;
      pointer.targetY = 0;
    }
  }

  function cleanup() {
    disposed = true;
    window.cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    canvas.removeEventListener("pointermove", onPointerMove);
    canvas.removeEventListener("pointerdown", onPointerDown);
    canvas.removeEventListener("pointerup", onPointerUp);
    canvas.removeEventListener("pointercancel", onPointerUp);
    canvas.removeEventListener("pointerleave", onPointerLeave);
    if (resizeObserver) resizeObserver.disconnect();
    coreGeometry.dispose();
    coreMaterial.dispose();
    wireGeometry.dispose();
    wireMaterial.dispose();
    innerCore.geometry.dispose();
    innerCore.material.dispose();
    orbitGroup.children.forEach((ring) => {
      ring.geometry.dispose();
    });
    ringMaterials.forEach((material) => material.dispose());
    barGeometry.dispose();
    bars.forEach((item) => item.material.dispose());
    particleGeometry.dispose();
    particleMaterial.dispose();
    renderer.dispose();
  }

  resize();
  if ("ResizeObserver" in window) {
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas.parentElement);
  }
  window.addEventListener("resize", resize, { passive: true });
  canvas.addEventListener("pointermove", onPointerMove, { passive: true });
  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointercancel", onPointerUp);
  canvas.addEventListener("pointerleave", onPointerLeave);
  window.addEventListener("pagehide", cleanup, { once: true });
  if (reducedMotion) render(performance.now());
  else animate(performance.now());
})();
