const data = window.PORTFOLIO_DATA;

function attachTiltEffect(elements) {
  elements.forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-2px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

function rotate3D([x, y, z], ax, ay, az = 0) {
  // X rotation
  const cy = Math.cos(ax), sy = Math.sin(ax);
  const y1 = y * cy - z * sy;
  const z1 = y * sy + z * cy;
  // Y rotation
  const cx = Math.cos(ay), sx = Math.sin(ay);
  const x2 = x * cx + z1 * sx;
  const z2 = -x * sx + z1 * cx;
  // Z rotation
  if (!az) return [x2, y1, z2];
  const cz = Math.cos(az), sz = Math.sin(az);
  return [x2 * cz - y1 * sz, x2 * sz + y1 * cz, z2];
}

// Custom local profile photo preview
const avatarInput = document.getElementById("avatar-input");
const profileAvatar = document.getElementById("profile-avatar");
if (avatarInput && profileAvatar) {
  avatarInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        profileAvatar.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  });
}

// Render Visual Setups Gallery
const setupsGrid = document.getElementById("setups-grid");
if (setupsGrid && data.setups) {
  setupsGrid.innerHTML = data.setups
    .map(
      (s) => `
      <article class="glass-panel tilt-card setup-card">
        <div class="setup-media">
          <img src="${s.image}" alt="${s.title}" loading="lazy" />
        </div>
        <div class="setup-caption">
          <span class="project-badge">${s.tag}</span>
          <h4>${s.title}</h4>
          <p>${s.caption}</p>
        </div>
      </article>
    `
    )
    .join("");
}

// Render Projects
const projectsGrid = document.getElementById("projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("project-search");
let activeFilter = "all";
let searchQuery = "";

function renderProjects(filter = activeFilter, query = searchQuery) {
  const q = query.trim().toLowerCase();
  const list = data.projects.filter((p) => {
    const matchesCat = filter === "all" || p.category === filter;
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.badge.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  if (!list.length) {
    projectsGrid.innerHTML = `<div class="glass-panel" style="padding:1.5rem;grid-column:1/-1;color:var(--text-muted);">No matching projects found for "${query}". Try clearing the search filter.</div>`;
    return;
  }

  projectsGrid.innerHTML = list
    .map(
      (project) => `
      <article class="glass-panel tilt-card project-card" data-id="${project.id}" tabindex="0">
        <div>
          ${
            project.image
              ? `<div class="project-thumb"><img src="${project.image}" alt="${project.title} visual setup" loading="lazy" /></div>`
              : ""
          }
          <div class="project-meta">
            <span class="project-badge">${project.badge}</span>
            <span class="project-year">${project.year}</span>
          </div>
          <h4>${project.title}</h4>
          <p class="project-summary">${project.summary}</p>
        </div>
        <div class="project-footer">
          <div class="pill-list">
            ${project.stack.map((tech) => `<span class="pill">${tech}</span>`).join("")}
          </div>
          <span class="project-open">Inspect Architecture →</span>
        </div>
      </article>
    `
    )
    .join("");

  const cards = projectsGrid.querySelectorAll(".project-card");
  attachTiltEffect(cards);
  cards.forEach((card) => {
    const open = () => openProjectModal(card.dataset.id);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderProjects(activeFilter, searchQuery);
  });
});

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProjects(activeFilter, searchQuery);
  });
}

const printBtn = document.getElementById("print-btn");
if (printBtn) {
  printBtn.addEventListener("click", () => window.print());
}

// Render Skills, Coursework, Hardware Lab, Research & Leadership
document.getElementById("skills-grid").innerHTML = data.skills
  .map(
    (group) => `
    <article class="glass-panel tilt-card skill-panel">
      <h3>${group.title}</h3>
      <div class="pill-list">
        ${group.items.map((item) => `<span class="pill">${item}</span>`).join("")}
      </div>
    </article>
  `
  )
  .join("");

document.getElementById("coursework-list").innerHTML = data.coursework
  .map((c) => `<li><strong>${c.code} · ${c.title}</strong><span>${c.detail}</span></li>`)
  .join("");

document.getElementById("hardware-list").innerHTML = data.hardwareLab
  .map((h) => `<li><strong>${h.title}</strong><span>${h.detail}</span></li>`)
  .join("");

document.getElementById("research-list").innerHTML = data.research
  .map((r) => `<li><strong>${r.title}</strong><span>${r.meta}</span></li>`)
  .join("");

document.getElementById("leadership-list").innerHTML = data.leadership
  .map((l) => `<li><strong>${l.title}</strong><span>${l.meta}</span></li>`)
  .join("");

renderProjects("all", "");
attachTiltEffect(document.querySelectorAll(".tilt-card"));

// Case Study Modal
const modal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");
const modalCover = document.getElementById("modal-cover");

function openProjectModal(id) {
  const project = data.projects.find((p) => p.id === id);
  if (!project) return;
  if (project.image) {
    modalCover.src = project.image;
    modalCover.alt = `${project.title} preview`;
    modalCover.hidden = false;
  } else {
    modalCover.hidden = true;
  }
  document.getElementById("modal-badge").textContent = project.badge;
  document.getElementById("modal-title").textContent = project.title;
  document.getElementById("modal-summary").textContent = project.summary;
  document.getElementById("modal-arch").textContent = project.architecture;
  document.getElementById("modal-impact").textContent = project.impact;
  document.getElementById("modal-stack").innerHTML = project.stack
    .map((tech) => `<span class="pill">${tech}</span>`)
    .join("");
  modal.hidden = false;
}

function closeProjectModal() {
  modal.hidden = true;
}

modalClose.addEventListener("click", closeProjectModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeProjectModal();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeProjectModal();
});

// Mobile Navigation
const mobileBtn = document.getElementById("mobile-menu-btn");
const mobileNav = document.getElementById("mobile-nav");
mobileBtn.addEventListener("click", () => {
  const expanded = mobileBtn.getAttribute("aria-expanded") === "true";
  mobileBtn.setAttribute("aria-expanded", String(!expanded));
  mobileNav.hidden = expanded;
});
mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileBtn.setAttribute("aria-expanded", "false");
    mobileNav.hidden = true;
  });
});

// Copy Phone
const toast = document.getElementById("copy-toast");
document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const val = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(val);
      toast.textContent = `Copied ${val} to clipboard`;
      setTimeout(() => {
        toast.textContent = "";
      }, 2600);
    } catch {
      toast.textContent = `Phone: ${val}`;
    }
  });
});

// 1. Hero 3D Object Studio (3D Autonomous Drone, Polyhedron, Torus Knot, 3D Mesh)
(function initHero3D() {
  const canvas = document.getElementById("hero-3d");
  const ctx = canvas.getContext("2d");
  const modeButtons = document.querySelectorAll(".mode-btn");
  const modelLabel = document.getElementById("active-model-label");
  const LABELS = {
    drone: "Autonomous Rescue Quadcopter",
    icosahedron: "Geodesic Metallic Polyhedron",
    torus: "Parametric 3D Torus Knot",
    terrain: "Procedural 3D Surface Mesh"
  };
  let activeModel = "drone";

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      modeButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeModel = btn.dataset.model;
      if (modelLabel) modelLabel.textContent = LABELS[activeModel] || activeModel;
    });
  });

  // Icosahedron geometry
  const phi = (1 + Math.sqrt(5)) / 2;
  const icoVerts = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
  ].map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return [x / len, y / len, z / len];
  });
  const icoFaces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
  ];
  const edgeSet = new Set();
  const icoEdges = [];
  icoFaces.forEach(([a, b, c]) => {
    [[a, b], [b, c], [c, a]].forEach(([u, v]) => {
      const k = u < v ? `${u}-${v}` : `${v}-${u}`;
      if (!edgeSet.has(k)) {
        edgeSet.add(k);
        icoEdges.push([u, v]);
      }
    });
  });

  const torusPoints = Array.from({ length: 140 }, (_, i) => {
    const t = (i / 140) * Math.PI * 2;
    const r = 0.62 + 0.28 * Math.cos(3 * t);
    return [r * Math.cos(2 * t), r * Math.sin(2 * t), 0.34 * Math.sin(3 * t)];
  });

  let rotX = 0.32;
  let rotY = 0.55;
  let velX = 0.002;
  let velY = 0.006;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let time = 0;

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  });
  window.addEventListener("pointerup", () => {
    dragging = false;
  });
  window.addEventListener("pointermove", (e) => {
    if (dragging) {
      rotY += (e.clientX - lastX) * 0.008;
      rotX += (e.clientY - lastY) * 0.008;
      lastX = e.clientX;
      lastY = e.clientY;
    } else {
      const rect = canvas.getBoundingClientRect();
      if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        velY = 0.004 + nx * 0.012;
        velX = ny * 0.006;
      }
    }
  });

  function proj(pt, cx, cy, sc, fov = 3.4) {
    const f = fov / (fov - pt[2]);
    return [cx + pt[0] * sc * f, cy + pt[1] * sc * f, pt[2]];
  }

  function drawDrone(cx, cy, sc) {
    const bob = Math.sin(time * 1.4) * 0.04;
    const tiltX = 0.34 + Math.sin(time * 0.6) * 0.08 + (rotX - 0.32) * 0.45;
    const yaw = rotY;
    const p = (v) => {
      const r = rotate3D([v[0], v[1] + bob, v[2]], tiltX, yaw);
      return proj(r, cx, cy, sc);
    };

    // Core faceted fuselage vertices
    const body = [
      [0, -0.09, 0.44],   // 0 nose
      [0.18, -0.04, 0.14], // 1 front-right top
      [-0.18, -0.04, 0.14],// 2 front-left top
      [0.16, -0.03, -0.28],// 3 rear-right top
      [-0.16, -0.03, -0.28],// 4 rear-left top
      [0, 0.09, 0.2],     // 5 belly front
      [0, 0.08, -0.26]    // 6 belly rear
    ];
    const bp = body.map(p);
    const bodyFaces = [
      [0, 1, 2], [1, 3, 4, 2], [0, 1, 5], [0, 2, 5],
      [1, 3, 6, 5], [2, 4, 6, 5], [3, 4, 6]
    ];

    // Arms & Motor mounts
    const motors = [
      [0.64, -0.07, 0.52],
      [-0.64, -0.07, 0.52],
      [0.62, -0.07, -0.5],
      [-0.62, -0.07, -0.5]
    ];
    const armAnchors = [
      [0.14, -0.02, 0.1],
      [-0.14, -0.02, 0.1],
      [0.13, -0.02, -0.22],
      [-0.13, -0.02, -0.22]
    ];

    // Landing skids
    const skids = [
      [[0.16, 0.06, 0.16], [0.22, 0.25, 0.24], [0.22, 0.25, -0.24], [0.16, 0.06, -0.2]],
      [[-0.16, 0.06, 0.16], [-0.22, 0.25, 0.24], [-0.22, 0.25, -0.24], [-0.16, 0.06, -0.2]]
    ];

    // Draw skids
    skids.forEach((sk) => {
      const sp = sk.map(p);
      ctx.beginPath();
      ctx.moveTo(sp[0][0], sp[0][1]);
      sp.slice(1).forEach((q) => ctx.lineTo(q[0], q[1]));
      ctx.strokeStyle = "rgba(148, 163, 184, 0.55)";
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // Draw arms
    motors.forEach((m, idx) => {
      const a = p(armAnchors[idx]);
      const mp = p(m);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(mp[0], mp[1]);
      ctx.strokeStyle = "rgba(226, 232, 240, 0.72)";
      ctx.lineWidth = 3.2;
      ctx.stroke();

      // Motor hub
      ctx.beginPath();
      ctx.arc(mp[0], mp[1], 5.5, 0, Math.PI * 2);
      ctx.fillStyle = "#e2e8f0";
      ctx.fill();

      // Rotor disc + spinning blades
      const rotorRing = [];
      for (let s = 0; s <= 24; s++) {
        const ang = (s / 24) * Math.PI * 2;
        rotorRing.push(p([m[0] + Math.cos(ang) * 0.28, m[1] - 0.03, m[2] + Math.sin(ang) * 0.28]));
      }
      ctx.beginPath();
      ctx.moveTo(rotorRing[0][0], rotorRing[0][1]);
      rotorRing.forEach((pt) => ctx.lineTo(pt[0], pt[1]));
      ctx.strokeStyle = "rgba(226, 232, 240, 0.25)";
      ctx.lineWidth = 1;
      ctx.stroke();

      const bladeAng = time * 14 * (idx % 2 === 0 ? 1 : -1);
      const b1 = p([m[0] + Math.cos(bladeAng) * 0.28, m[1] - 0.03, m[2] + Math.sin(bladeAng) * 0.28]);
      const b2 = p([m[0] - Math.cos(bladeAng) * 0.28, m[1] - 0.03, m[2] - Math.sin(bladeAng) * 0.28]);
      ctx.beginPath();
      ctx.moveTo(b1[0], b1[1]);
      ctx.lineTo(b2[0], b2[1]);
      ctx.strokeStyle = "rgba(248, 250, 252, 0.85)";
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // Draw fuselage facets
    bodyFaces.forEach((face, i) => {
      ctx.beginPath();
      ctx.moveTo(bp[face[0]][0], bp[face[0]][1]);
      face.slice(1).forEach((idx) => ctx.lineTo(bp[idx][0], bp[idx][1]));
      ctx.closePath();
      ctx.fillStyle = i % 2 === 0 ? "rgba(203, 213, 225, 0.24)" : "rgba(51, 65, 85, 0.58)";
      ctx.fill();
      ctx.strokeStyle = "rgba(248, 250, 252, 0.68)";
      ctx.lineWidth = 1.1;
      ctx.stroke();
    });

    // Gimbal optical sensor pod
    const cam = p([0, 0.15, 0.22]);
    ctx.beginPath();
    ctx.arc(cam[0], cam[1], 8.5, 0, Math.PI * 2);
    ctx.fillStyle = "#0f172a";
    ctx.fill();
    ctx.strokeStyle = "#f8fafc";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cam[0], cam[1], 3.2, 0, Math.PI * 2);
    ctx.fillStyle = "#e2e8f0";
    ctx.fill();
  }

  function render() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    time += 0.025;
    if (!dragging) {
      rotX += velX * 0.4;
      rotY += velY;
    }

    const cx = w / 2;
    const cy = h / 2;
    const scale = Math.min(w, h) * 0.32;

    const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, scale * 1.48);
    glow.addColorStop(0, "rgba(255, 255, 255, 0.15)");
    glow.addColorStop(0.55, "rgba(148, 163, 184, 0.05)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    if (activeModel === "drone") {
      drawDrone(cx, cy, scale * 1.05);
    } else if (activeModel === "icosahedron") {
      const rotated = icoVerts.map((v) => rotate3D(v, rotX, rotY));
      const projected = rotated.map((v) => proj(v, cx, cy, scale));

      const sortedFaces = icoFaces
        .map(([a, b, c]) => {
          const va = rotated[a], vb = rotated[b], vc = rotated[c];
          const ux = vb[0] - va[0], uy = vb[1] - va[1], uz = vb[2] - va[2];
          const vx = vc[0] - va[0], vy = vc[1] - va[1], vz = vc[2] - va[2];
          const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
          const nLen = Math.hypot(nx, ny, nz) || 1;
          const light = Math.max(0, (nx * -0.4 + ny * -0.5 + nz * 0.76) / nLen);
          return { indices: [a, b, c], depth: (va[2] + vb[2] + vc[2]) / 3, light, nz };
        })
        .sort((f1, f2) => f1.depth - f2.depth);

      sortedFaces.forEach(({ indices: [a, b, c], light, nz }) => {
        if (nz < -0.15) return;
        ctx.beginPath();
        ctx.moveTo(projected[a][0], projected[a][1]);
        ctx.lineTo(projected[b][0], projected[b][1]);
        ctx.lineTo(projected[c][0], projected[c][1]);
        ctx.closePath();
        const shade = Math.round(32 + light * 130);
        ctx.fillStyle = `rgba(${shade}, ${shade + 4}, ${shade + 12}, ${0.22 + light * 0.3})`;
        ctx.fill();
      });

      icoEdges.forEach(([u, v]) => {
        const avgZ = (rotated[u][2] + rotated[v][2]) / 2;
        const alpha = Math.max(0.14, Math.min(0.86, (avgZ + 1.1) * 0.38));
        ctx.beginPath();
        ctx.moveTo(projected[u][0], projected[u][1]);
        ctx.lineTo(projected[v][0], projected[v][1]);
        ctx.strokeStyle = `rgba(226, 232, 240, ${alpha.toFixed(2)})`;
        ctx.lineWidth = avgZ > 0 ? 1.45 : 0.85;
        ctx.stroke();
      });
    } else if (activeModel === "torus") {
      const pts = torusPoints.map((pt) => proj(rotate3D(pt, rotX, rotY), cx, cy, scale * 1.12));
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.strokeStyle = `rgba(236, 242, 248, ${Math.max(0.18, (a[2] + 0.9) * 0.5).toFixed(2)})`;
        ctx.lineWidth = a[2] > 0 ? 2.4 : 1.1;
        ctx.stroke();
      }
    } else {
      const size = 10;
      const gridPts = [];
      for (let gx = 0; gx <= size; gx++) {
        gridPts[gx] = [];
        for (let gz = 0; gz <= size; gz++) {
          const nx = (gx / size - 0.5) * 1.85;
          const nz = (gz / size - 0.5) * 1.85;
          const ny = 0.24 * Math.sin(nx * 3.1 + time) * Math.cos(nz * 3.1 - time * 0.7);
          gridPts[gx][gz] = proj(rotate3D([nx, ny, nz], 0.65, rotY * 0.45), cx, cy, scale);
        }
      }
      for (let gx = 0; gx <= size; gx++) {
        for (let gz = 0; gz <= size; gz++) {
          const p = gridPts[gx][gz];
          if (gx < size) {
            ctx.beginPath();
            ctx.moveTo(p[0], p[1]);
            ctx.lineTo(gridPts[gx + 1][gz][0], gridPts[gx + 1][gz][1]);
            ctx.strokeStyle = "rgba(226, 232, 240, 0.34)";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
          if (gz < size) {
            ctx.beginPath();
            ctx.moveTo(p[0], p[1]);
            ctx.lineTo(gridPts[gx][gz + 1][0], gridPts[gx][gz + 1][1]);
            ctx.strokeStyle = "rgba(148, 163, 184, 0.3)";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    }

    requestAnimationFrame(render);
  }

  render();
})();

// 2. Half-Wireframe / Half-Solid Split 3D CAD Assembly (Reference Style)
(function initSplitCAD3D() {
  const canvas = document.getElementById("split-cad-3d");
  const range = document.getElementById("cad-split-range");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let splitRatio = 0.5;
  let yaw = 0.4;

  if (range) {
    range.addEventListener("input", () => {
      splitRatio = Number(range.value) / 100;
    });
  }

  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    splitRatio = Math.max(0.08, Math.min(0.92, (e.clientX - rect.left) / rect.width));
    if (range) range.value = String(Math.round(splitRatio * 100));
  });

  // Build 3D gear-turbine ring geometry (outer + inner rings with 16 teeth)
  const teeth = 16;
  const segs = teeth * 2;
  const rings = [];
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const rOuter = i % 2 === 0 ? 0.92 : 0.78;
    const rInner = 0.42;
    rings.push({
      fo: [Math.cos(a) * rOuter, Math.sin(a) * rOuter, 0.24],
      bo: [Math.cos(a) * rOuter, Math.sin(a) * rOuter, -0.24],
      fi: [Math.cos(a) * rInner, Math.sin(a) * rInner, 0.28],
      bi: [Math.cos(a) * rInner, Math.sin(a) * rInner, -0.28]
    });
  }

  function render() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    yaw += 0.008;
    const cx = w / 2;
    const cy = h / 2;
    const sc = Math.min(w, h) * 0.34;
    const splitX = w * splitRatio;

    const proj = (pt) => {
      const r = rotate3D(pt, 0.48, yaw);
      const f = 3.4 / (3.4 - r[2]);
      return [cx + r[0] * sc * f, cy + r[1] * sc * f, r[2]];
    };

    const pRings = rings.map((seg) => ({
      fo: proj(seg.fo),
      bo: proj(seg.bo),
      fi: proj(seg.fi),
      bi: proj(seg.bi)
    }));

    function drawModel(mode) {
      for (let i = 0; i < segs; i++) {
        const cur = pRings[i];
        const nxt = pRings[(i + 1) % segs];
        const quads = [
          [cur.fo, nxt.fo, nxt.bo, cur.bo],
          [cur.fo, nxt.fo, nxt.fi, cur.fi],
          [cur.bo, nxt.bo, nxt.bi, cur.bi]
        ];
        quads.forEach((q, qi) => {
          ctx.beginPath();
          ctx.moveTo(q[0][0], q[0][1]);
          ctx.lineTo(q[1][0], q[1][1]);
          ctx.lineTo(q[2][0], q[2][1]);
          ctx.lineTo(q[3][0], q[3][1]);
          ctx.closePath();
          if (mode === "wireframe") {
            ctx.strokeStyle = "rgba(226, 232, 240, 0.45)";
            ctx.lineWidth = 0.85;
            ctx.stroke();
          } else {
            const zAvg = (q[0][2] + q[2][2]) / 2;
            const lum = Math.round(44 + Math.max(0, zAvg + 0.8) * 70 + qi * 14);
            ctx.fillStyle = `rgba(${lum}, ${lum + 6}, ${lum + 14}, 0.86)`;
            ctx.fill();
            ctx.strokeStyle = "rgba(248, 250, 252, 0.32)";
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        });
      }
    }

    // Left: Wireframe
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, splitX, h);
    ctx.clip();
    drawModel("wireframe");
    ctx.restore();

    // Right: Solid Shaded CAD
    ctx.save();
    ctx.beginPath();
    ctx.rect(splitX, 0, w - splitX, h);
    ctx.clip();
    drawModel("solid");
    ctx.restore();

    // Vertical luminous split line & tags
    ctx.beginPath();
    ctx.moveTo(splitX, 16);
    ctx.lineTo(splitX, h - 16);
    ctx.strokeStyle = "rgba(248, 250, 252, 0.9)";
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.font = "11px ui-monospace, Menlo, monospace";
    ctx.fillStyle = "rgba(203, 213, 225, 0.78)";
    ctx.fillText("CAD WIREFRAME", 16, 26);
    ctx.fillText("SOLID RENDER", Math.max(splitX + 12, w - 105), 26);

    requestAnimationFrame(render);
  }

  render();
})();

// 3. Exploded 3D Servo/Motor Assembly + Architectural Blueprint (Reference Style)
(function initExplodedCAD3D() {
  const canvas = document.getElementById("exploded-cad-3d");
  const range = document.getElementById("explode-range");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let explode = 0.55;
  let yaw = -0.52;

  if (range) {
    range.addEventListener("input", () => {
      explode = Number(range.value) / 100;
    });
  }

  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    yaw = -0.75 + nx * 0.5;
  });

  function drawCylinderLayer(cx, cy, sc, offsetX, radius, length, ringsCount, yawAngle, shadeBase) {
    const segs = 20;
    const front = [];
    const back = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const y = Math.cos(a) * radius;
      const z = Math.sin(a) * radius;
      const p1 = rotate3D([offsetX - length / 2, y, z], 0.38, yawAngle);
      const p2 = rotate3D([offsetX + length / 2, y, z], 0.38, yawAngle);
      const f1 = 3.5 / (3.5 - p1[2]);
      const f2 = 3.5 / (3.5 - p2[2]);
      front.push([cx + p1[0] * sc * f1, cy + p1[1] * sc * f1, p1[2]]);
      back.push([cx + p2[0] * sc * f2, cy + p2[1] * sc * f2, p2[2]]);
    }

    for (let i = 0; i < segs; i++) {
      const n = (i + 1) % segs;
      ctx.beginPath();
      ctx.moveTo(front[i][0], front[i][1]);
      ctx.lineTo(front[n][0], front[n][1]);
      ctx.lineTo(back[n][0], back[n][1]);
      ctx.lineTo(back[i][0], back[i][1]);
      ctx.closePath();
      const light = Math.max(0.15, (front[i][2] + radius) / (2 * radius));
      const c = Math.round(shadeBase + light * 95);
      ctx.fillStyle = `rgba(${c}, ${c + 5}, ${c + 12}, 0.72)`;
      ctx.fill();
      if (i % ringsCount === 0) {
        ctx.strokeStyle = "rgba(248, 250, 252, 0.32)";
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }

    ctx.beginPath();
    ctx.moveTo(back[0][0], back[0][1]);
    back.forEach((p) => ctx.lineTo(p[0], p[1]));
    ctx.closePath();
    ctx.strokeStyle = "rgba(248, 250, 252, 0.65)";
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  function render() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h * 0.44;
    const sc = Math.min(w, h) * 0.34;

    // Perspective CAD blueprint plane underneath
    const bpVerts = [
      [-1.35, 0.56, -0.78], [1.35, 0.56, -0.78],
      [1.35, 0.56, 0.78], [-1.35, 0.56, 0.78]
    ].map((v) => {
      const r = rotate3D(v, 0.38, yaw);
      const f = 3.5 / (3.5 - r[2]);
      return [cx + r[0] * sc * f, cy + r[1] * sc * f];
    });

    ctx.beginPath();
    ctx.moveTo(bpVerts[0][0], bpVerts[0][1]);
    bpVerts.slice(1).forEach((p) => ctx.lineTo(p[0], p[1]));
    ctx.closePath();
    ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
    ctx.fill();
    ctx.strokeStyle = "rgba(226, 232, 240, 0.3)";
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // Blueprint grid lines
    for (let g = 1; g < 6; g++) {
      const t = g / 6;
      const lx = bpVerts[0][0] + (bpVerts[3][0] - bpVerts[0][0]) * t;
      const ly = bpVerts[0][1] + (bpVerts[3][1] - bpVerts[0][1]) * t;
      const rx = bpVerts[1][0] + (bpVerts[2][0] - bpVerts[1][0]) * t;
      const ry = bpVerts[1][1] + (bpVerts[2][1] - bpVerts[1][1]) * t;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(rx, ry);
      ctx.strokeStyle = "rgba(226, 232, 240, 0.1)";
      ctx.stroke();
    }

    // Center axis guideline
    const axisL = rotate3D([-1.25, 0, 0], 0.38, yaw);
    const axisR = rotate3D([1.25, 0, 0], 0.38, yaw);
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx + axisL[0] * sc, cy + axisL[1] * sc);
    ctx.lineTo(cx + axisR[0] * sc, cy + axisR[1] * sc);
    ctx.strokeStyle = "rgba(226, 232, 240, 0.36)";
    ctx.stroke();
    ctx.setLineDash([]);

    // Exploded hardware assembly layers
    const gap = 0.15 + explode * 0.42;
    drawCylinderLayer(cx, cy, sc, -gap * 1.45, 0.36, 0.28, 2, yaw, 36); // Rear Stator Housing
    drawCylinderLayer(cx, cy, sc, -gap * 0.45, 0.25, 0.36, 1, yaw, 68); // Copper/Silver Rotor Core
    drawCylinderLayer(cx, cy, sc, gap * 0.45, 0.32, 0.12, 2, yaw, 95);  // Cooling Impeller Ring
    drawCylinderLayer(cx, cy, sc, gap * 1.25, 0.38, 0.22, 4, yaw, 55);  // Brushed Aluminum End-Cap
    drawCylinderLayer(cx, cy, sc, gap * 1.9, 0.08, 0.28, 2, yaw, 130);  // Drive Shaft

    requestAnimationFrame(render);
  }

  render();
})();

// 4. Full-Viewport Glossy 3D Wireframe Architectural Background
(function initAmbient3DBackground() {
  const canvas = document.getElementById("bg-canvas");
  const ctx = canvas.getContext("2d");

  const cubeVerts = [
    [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
    [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
  ];
  const cubeEdges = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7]
  ];

  let angle = 0;
  let scrollY = 0;

  window.addEventListener("scroll", () => {
    scrollY = window.scrollY;
  });

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function drawBg() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    angle += 0.0025;

    // 3D perspective architectural floor grid
    const horizon = h * 0.62;
    ctx.strokeStyle = "rgba(226, 232, 240, 0.045)";
    ctx.lineWidth = 1;
    for (let i = -8; i <= 8; i++) {
      ctx.beginPath();
      ctx.moveTo(w / 2 + i * 38, horizon);
      ctx.lineTo(w / 2 + i * 240, h);
      ctx.stroke();
    }
    for (let r = 1; r <= 7; r++) {
      const y = horizon + Math.pow(r / 7, 1.8) * (h - horizon);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Floating 3D background geometric wireframes
    const bodies = [
      { cx: w * 0.15, cy: h * 0.25 - (scrollY * 0.05) % 140, sc: 115, ax: angle * 0.9, ay: angle * 1.2 },
      { cx: w * 0.85, cy: h * 0.72 - (scrollY * 0.04) % 140, sc: 145, ax: -angle * 0.7, ay: angle * 0.95 }
    ];

    bodies.forEach((b) => {
      const proj = cubeVerts.map((v) => {
        const [x, y, z] = rotate3D(v, b.ax, b.ay);
        const f = 3.6 / (3.6 - z);
        return [b.cx + x * b.sc * f, b.cy + y * b.sc * f];
      });
      ctx.strokeStyle = "rgba(226, 232, 240, 0.08)";
      ctx.lineWidth = 1;
      cubeEdges.forEach(([u, v]) => {
        ctx.beginPath();
        ctx.moveTo(proj[u][0], proj[u][1]);
        ctx.lineTo(proj[v][0], proj[v][1]);
        ctx.stroke();
      });
    });

    requestAnimationFrame(drawBg);
  }

  window.addEventListener("resize", resize);
  resize();
  drawBg();
})();
