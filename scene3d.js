/* =====================================================================
   WorldBuilding — Interactive Pure-JS 3D Projection Engine (scene3d.js)
   Renders 3D faceted blocks, orbital rings, connected service nodes,
   and warm brown & cream ambient particles with zero external deps.
   ===================================================================== */
(() => {
  const canvas = document.getElementById('sceneCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;

  let autoOrbit = !prefersReducedMotion;
  let theme = document.documentElement.getAttribute('data-theme') || 'espresso';

  // Camera rotation state
  let yaw = 0.25;
  let pitch = -0.14;
  let targetYaw = 0.25;
  let targetPitch = -0.14;
  let pointerX = 0;
  let pointerY = 0;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragYawStart = 0;
  let dragPitchStart = 0;

  // Color palettes strictly in Brown & Cream
  const PALETTES = {
    espresso: {
      particle: ['rgba(253, 246, 236, 0.72)', 'rgba(227, 201, 171, 0.62)', 'rgba(201, 154, 110, 0.52)'],
      ring: 'rgba(218, 178, 134, 0.30)',
      ringHighlight: 'rgba(253, 245, 233, 0.55)',
      line: 'rgba(201, 154, 110, 0.24)',
      nodeCore: '#fdf6ec',
      nodeGlow: 'rgba(212, 166, 120, 0.36)',
      faceLight: [232, 203, 170],
      faceDark: [68, 40, 24],
      edge: 'rgba(246, 231, 212, 0.42)',
      glowBg: 'rgba(201, 154, 110, 0.16)',
    },
    cream: {
      particle: ['rgba(74, 45, 29, 0.42)', 'rgba(138, 92, 56, 0.38)', 'rgba(181, 132, 90, 0.44)'],
      ring: 'rgba(104, 65, 41, 0.24)',
      ringHighlight: 'rgba(59, 35, 22, 0.44)',
      line: 'rgba(125, 80, 54, 0.2)',
      nodeCore: '#3a2215',
      nodeGlow: 'rgba(168, 116, 76, 0.26)',
      faceLight: [168, 116, 76],
      faceDark: [55, 32, 19],
      edge: 'rgba(253, 246, 236, 0.5)',
      glowBg: 'rgba(168, 116, 76, 0.14)',
    },
  };

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(320, rect.width);
    height = Math.max(420, rect.height);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Build reusable 3D Octahedron & Cube geometry
  function createOctahedron(size) {
    const v = [
      [0, size, 0], [size, 0, 0], [0, 0, size],
      [-size, 0, 0], [0, 0, -size], [0, -size, 0],
    ];
    const f = [
      [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1],
      [5, 2, 1], [5, 3, 2], [5, 4, 3], [5, 1, 4],
    ];
    return { vertices: v, faces: f };
  }

  function createCube(size) {
    const s = size;
    const v = [
      [-s, -s, -s], [s, -s, -s], [s, s, -s], [-s, s, -s],
      [-s, -s,  s], [s, -s,  s], [s, s,  s], [-s, s,  s],
    ];
    const f = [
      [0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7],
      [1, 5, 6, 2], [4, 5, 1, 0], [3, 2, 6, 7],
    ];
    return { vertices: v, faces: f };
  }

  // 8 orbital floating polyhedra symbolizing the 8 WorldBuilding services
  const nodes = Array.from({ length: 8 }, (_, i) => {
    const angle = (i / 8) * Math.PI * 2;
    const ringRadius = i % 2 === 0 ? 340 : 410;
    const elevation = (i % 2 === 0 ? 1 : -1) * (58 + (i % 3) * 34);
    return {
      angle,
      radius: ringRadius,
      yBase: elevation,
      bobPhase: i * 0.85,
      bobAmp: 12 + (i % 3) * 6,
      spinX: 0.35 + (i % 3) * 0.14,
      spinY: 0.48 + (i % 2) * 0.18,
      geo: i % 2 === 0 ? createCube(20) : createOctahedron(28),
      size: i % 2 === 0 ? 20 : 28,
    };
  });

  // 100 ambient dust motes in 3D space
  const particles = Array.from({ length: 100 }, (_, i) => ({
    x: (Math.random() - 0.5) * 1150,
    y: (Math.random() - 0.5) * 700,
    z: (Math.random() - 0.5) * 850,
    r: 1.2 + Math.random() * 2.4,
    speed: 0.12 + Math.random() * 0.28,
    colorIdx: i % 3,
    phase: Math.random() * Math.PI * 2,
  }));

  function rotatePoint(p, rx, ry, rz = 0) {
    let [x, y, z] = p;
    // Rotate X
    const cx = Math.cos(rx), sx = Math.sin(rx);
    let y1 = y * cx - z * sx;
    let z1 = y * sx + z * cx;
    y = y1; z = z1;
    // Rotate Y
    const cy = Math.cos(ry), sy = Math.sin(ry);
    let x1 = x * cy + z * sy;
    let z2 = -x * sy + z * cy;
    x = x1; z = z2;
    // Rotate Z
    if (rz) {
      const cz = Math.cos(rz), sz = Math.sin(rz);
      const x2 = x * cz - y * sz;
      const y2 = x * sz + y * cz;
      x = x2; y = y2;
    }
    return [x, y, z];
  }

  function project(x, y, z, scaleFactor) {
    const fov = 760;
    const dist = fov + z;
    if (dist < 40) return null;
    const s = (fov / dist) * scaleFactor;
    return {
      x: width * 0.5 + x * s,
      y: height * 0.46 + y * s,
      s,
      z,
    };
  }

  function drawRing(radius, tiltX, tiltZ, segs, camYaw, camPitch, scaleFactor, color) {
    ctx.beginPath();
    let started = false;
    for (let i = 0; i <= segs; i++) {
      const t = (i / segs) * Math.PI * 2;
      let p = [Math.cos(t) * radius, 0, Math.sin(t) * radius];
      p = rotatePoint(p, tiltX, 0, tiltZ);
      p = rotatePoint(p, camPitch, camYaw);
      const proj = project(p[0], p[1], p[2], scaleFactor);
      if (!proj) continue;
      if (!started) {
        ctx.moveTo(proj.x, proj.y);
        started = true;
      } else {
        ctx.lineTo(proj.x, proj.y);
      }
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.4;
    ctx.stroke();
  }

  function drawPolyhedron(node, centerWorld, t, camYaw, camPitch, scaleFactor, pal) {
    const localRx = t * node.spinX;
    const localRy = t * node.spinY;

    const transformedVerts = node.geo.vertices.map((v) => {
      let rv = rotatePoint(v, localRx, localRy);
      rv = [rv[0] + centerWorld[0], rv[1] + centerWorld[1], rv[2] + centerWorld[2]];
      return rotatePoint(rv, camPitch, camYaw);
    });

    const lightDir = normalize([0.45, -0.7, -0.55]);

    const facesToDraw = node.geo.faces.map((idxs) => {
      const pts = idxs.map((idx) => transformedVerts[idx]);
      const avgZ = pts.reduce((acc, p) => acc + p[2], 0) / pts.length;
      // Normal
      const a = sub(pts[1], pts[0]);
      const b = sub(pts[2], pts[0]);
      const n = normalize(cross(a, b));
      const diffuse = Math.max(0, Math.min(1, dot(n, lightDir) * 0.5 + 0.5));
      return { pts, avgZ, diffuse };
    }).sort((a, b) => b.avgZ - a.avgZ);

    facesToDraw.forEach(({ pts, diffuse }) => {
      const projected = pts.map((p) => project(p[0], p[1], p[2], scaleFactor));
      if (projected.some((p) => !p)) return;

      const r = Math.round(pal.faceDark[0] + (pal.faceLight[0] - pal.faceDark[0]) * diffuse);
      const g = Math.round(pal.faceDark[1] + (pal.faceLight[1] - pal.faceDark[1]) * diffuse);
      const b = Math.round(pal.faceDark[2] + (pal.faceLight[2] - pal.faceDark[2]) * diffuse);

      ctx.beginPath();
      ctx.moveTo(projected[0].x, projected[0].y);
      for (let i = 1; i < projected.length; i++) {
        ctx.lineTo(projected[i].x, projected[i].y);
      }
      ctx.closePath();
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.86)`;
      ctx.fill();
      ctx.strokeStyle = pal.edge;
      ctx.lineWidth = 1;
      ctx.stroke();
    });
  }

  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function cross(a, b) {
    return [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0],
    ];
  }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function normalize(v) {
    const l = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / l, v[1] / l, v[2] / l];
  }

  let time = 0;

  function render() {
    time += 0.012;
    const pal = PALETTES[theme] || PALETTES.espresso;

    if (autoOrbit && !isDragging) {
      targetYaw += 0.0028;
    }

    // Smooth camera damping + subtle pointer parallax
    yaw += (targetYaw + pointerX * 0.22 - yaw) * 0.06;
    pitch += (targetPitch + pointerY * 0.12 - pitch) * 0.06;

    ctx.clearRect(0, 0, width, height);

    const scaleFactor = Math.min(width / 1180, height / 700, 1.15);
    const effectiveScale = Math.max(0.68, scaleFactor);

    // Warm radial center aura behind WB monogram
    const cx = width * 0.5;
    const cy = height * 0.46;
    const aura = ctx.createRadialGradient(cx, cy, 20, cx, cy, 340 * effectiveScale);
    aura.addColorStop(0, pal.glowBg);
    aura.addColorStop(1, 'transparent');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy, 340 * effectiveScale, 0, Math.PI * 2);
    ctx.fill();

    // Draw orbital tilted 3D rings
    drawRing(325, 0.36, 0.18, 90, yaw, pitch, effectiveScale, pal.ring);
    drawRing(405, -0.32, -0.22, 100, yaw * 0.85, pitch, effectiveScale, pal.ringHighlight);
    drawRing(250, 0.58, 0.05, 80, yaw * 1.15, pitch, effectiveScale, pal.ring);

    // Ambient 3D floating particles
    particles.forEach((pt) => {
      pt.y -= pt.speed;
      if (pt.y < -360) pt.y = 360;
      const world = rotatePoint([pt.x, pt.y + Math.sin(time + pt.phase) * 8, pt.z], pitch, yaw * 0.4);
      const proj = project(world[0], world[1], world[2], effectiveScale);
      if (!proj) return;
      const radius = Math.max(0.7, pt.r * proj.s);
      ctx.beginPath();
      ctx.arc(proj.x, proj.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = pal.particle[pt.colorIdx];
      ctx.fill();
    });

    // Compute world positions for the 8 floating polyhedra nodes
    const nodePositions = nodes.map((n) => {
      const a = n.angle + time * 0.14;
      const wx = Math.cos(a) * n.radius;
      const wz = Math.sin(a) * n.radius;
      const wy = n.yBase + Math.sin(time * 1.6 + n.bobPhase) * n.bobAmp;
      const camSpace = rotatePoint([wx, wy, wz], pitch, yaw);
      const proj = project(camSpace[0], camSpace[1], camSpace[2], effectiveScale);
      return { node: n, world: [wx, wy, wz], camZ: camSpace[2], proj };
    });

    // Connecting constellation trails between neighboring 3D nodes
    ctx.strokeStyle = pal.line;
    ctx.lineWidth = 1.1;
    nodePositions.forEach((item, i) => {
      const next = nodePositions[(i + 1) % nodePositions.length];
      if (!item.proj || !next.proj) return;
      ctx.beginPath();
      ctx.moveTo(item.proj.x, item.proj.y);
      ctx.lineTo(next.proj.x, next.proj.y);
      ctx.stroke();

      // Subtle line toward center monogram
      ctx.beginPath();
      ctx.moveTo(item.proj.x, item.proj.y);
      ctx.lineTo(cx, cy);
      ctx.stroke();
    });

    // Painter's algorithm sort (far → near)
    nodePositions.sort((a, b) => b.camZ - a.camZ);

    nodePositions.forEach(({ node, world, proj }) => {
      if (proj) {
        const glow = ctx.createRadialGradient(proj.x, proj.y, 2, proj.x, proj.y, 44 * proj.s);
        glow.addColorStop(0, pal.nodeGlow);
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(proj.x, proj.y, 44 * proj.s, 0, Math.PI * 2);
        ctx.fill();
      }
      drawPolyhedron(node, world, time, yaw, pitch, effectiveScale, pal);
    });

    rafId = requestAnimationFrame(render);
  }

  // Pointer parallax & drag-to-orbit on hero section
  const hero = document.getElementById('hero');
  if (hero) {
    hero.addEventListener('pointermove', (e) => {
      const rect = hero.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      if (isDragging) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        targetYaw = dragYawStart + dx * 0.0055;
        targetPitch = Math.max(-0.55, Math.min(0.45, dragPitchStart + dy * 0.004));
      }
    });

    hero.addEventListener('pointerdown', (e) => {
      if (e.target.closest('a, button, input, textarea')) return;
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragYawStart = targetYaw;
      dragPitchStart = targetPitch;
    });

    window.addEventListener('pointerup', () => {
      isDragging = false;
    });
  }

  window.addEventListener('resize', resize);
  resize();
  render();

  window.WorldScene = {
    toggleOrbit() {
      autoOrbit = !autoOrbit;
      return autoOrbit;
    },
    setTheme(nextTheme) {
      theme = nextTheme === 'cream' ? 'cream' : 'espresso';
    },
    isOrbiting() {
      return autoOrbit;
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
    },
  };
})();
