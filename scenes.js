const $ = (s) => document.querySelector(s),
  cv = $("canvas"),
  g = cv.getContext("2d"),
  reduce = matchMedia("(prefers-reduced-motion: reduce)");
let hold = null,
  offset = 0;
let W,
  H,
  R,
  clock = 0,
  cam = 0,
  yaw = 0,
  tilt = 0,
  phase = 0,
  scene = 0,
  paused = reduce.matches,
  last = 0,
  raf = 0;
const { cos, sin, PI } = Math;
function size() {
  W = cv.clientWidth;
  H = cv.clientHeight;
  if (!W) return;
  let d = Math.min(2, devicePixelRatio);
  cv.width = W * d;
  cv.height = H * d;
  g.setTransform(d, 0, 0, d, 0, 0);
  R = Math.min(W * 0.229, H * 0.225);
  draw();
}
// The four detail scenes use the same camera and material palette as the cover.
// Geometry is evaluated in object space; a perspective camera maps it to CSS pixels.
function detailScene(which, t) {
  const light = document.body.classList.contains("light");
  const floor = light ? "#f4f1ea" : "#101111",
    line = light ? "#86471c" : "#f9b979",
    shine = light ? "#ab4805" : "#ffce87",
    peak = light ? "#6c2f0f" : "#fff6d8";
  const turn = cam + offset,
    u = which === 1 && innerWidth > 850 ? Math.min(R, W * 0.194) : R;
  const tau = 2 * PI;
  const mix = (a, b, f) => a.map((v, i) => v + (b[i] - v) * f);
  const camera = (az, el) => {
    const a = cos(az),
      b = sin(az),
      c = cos(el),
      d = sin(el);
    return ([x, y, z]) => {
      const nx = x * a - z * b,
        depth = x * b + z * a,
        ny = y * c - depth * d,
        nz = depth * c + y * d,
        m = 7 / (7 - nz);
      return [nx * m * u, -ny * m * u, nz, m];
    };
  };
  const stroke = (pts, color, width = 1, opacity = 1, fill = null) => {
    if (!pts.length) return;
    g.beginPath();
    g.moveTo(pts[0][0], pts[0][1]);
    for (let k = 1; k < pts.length; k++) g.lineTo(pts[k][0], pts[k][1]);
    g.globalAlpha = opacity;
    if (fill) {
      g.closePath();
      g.fillStyle = fill;
      g.fill();
    }
    if (width) {
      g.strokeStyle = color;
      g.lineWidth = width;
      g.stroke();
    }
    g.globalAlpha = 1;
  };
  function pin(p, r, bright = false, col = peak) {
    if (bright) {
      g.shadowColor = "#ff980b";
      g.shadowBlur = 14;
    }
    g.beginPath();
    g.arc(p[0], p[1], r, 0, tau);
    g.fillStyle = col;
    g.fill();
    if (bright) g.shadowBlur = 0;
  }
  const samples = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
  const mat = (p, q, colors) => {
    const gradient = g.createLinearGradient(p[0], p[1], q[0], q[1]);
    colors.forEach((c, i) => gradient.addColorStop(i / (colors.length - 1), c));
    return gradient;
  };
  const glass = ["#3c3028", "#e3b784", "#55402e", "#241b19", "#956036", "#f2d3ac"];
  const fire = ["#ff851c", "#ffd993", "#fff5d5", "#ffae4c", "#d86c16"];
  g.lineJoin = "round";
  g.lineCap = "round";
  if (which === 1) {
    const proj = camera(0.34 + t * 0.15 + turn, 0.34 + tilt);
    const radius = 1.48;
    const sph = (a, b, r = radius) => proj([cos(b) * sin(a) * r, sin(b) * r, cos(b) * cos(a) * r]);
    const outer = (radius * u * 7) / Math.sqrt(49 - radius * radius);
    const gel = g.createRadialGradient(-u * 0.32, -u * 0.35, 0, 0, 0, outer);
    (light
      ? ["#fffbf3", "#ffe8cb", "#fcdbb3", "#e5b075", "#74401e"]
      : ["#422816", "#2d1f17", "#131313", "#4b2d16", "#e69d56"]
    ).forEach((col, k) => gel.addColorStop([0, 0.42, 0.82, 0.97, 1][k], col));
    g.fillStyle = gel;
    g.beginPath();
    g.arc(0, 0, outer, 0, tau);
    g.fill();
    for (let j = 0; j < 20; j++)
      stroke(
        samples(80, (f) => sph((j * PI) / 20, tau * f)),
        line,
        0.55,
        0.3,
      );
    for (let j = 1; j < 22; j++)
      stroke(
        samples(90, (f) => sph(tau * f, (j * PI) / 22 - PI * 0.5)),
        line,
        0.5,
        0.4,
      );
    g.fillStyle = shine;
    for (let j = 1; j < 83; j++) {
      let lat = (j * PI) / 83 - PI * 0.5,
        n = Math.round(164 * cos(lat));
      for (let k = 0; k < n; k++) {
        let lon = ((k + (j % 2) * 0.5) * tau) / n;
        let field =
          sin(lon * 4 + cos(lat * 5)) +
          cos(8 * lat + sin(3 * lon)) +
          0.6 * sin(9 * lon + lat * 8) +
          0.3 * cos(18 * lon - lat * 9);
        if (field < 0.12) continue;
        const p = sph(lon, lat);
        if (p[2] < 0.31) continue;
        const s = Math.max(0.85, u * 0.014) * p[3];
        g.globalAlpha = Math.min(1, 0.17 + field * 0.25 + p[2] * 0.16);
        g.fillRect(p[0], p[1], s, s);
      }
    }
    g.globalAlpha = 1;
    for (let k = 0; k < 8; k++) {
      const arc = (f) =>
        sph(
          k * 2.35 + f * 1.52,
          cos(k * 3.2) * 0.46 * (1 - 2 * f) + 0.25 * sin(f * PI + k),
          radius + 0.54 * sin(PI * f),
        );
      const pts = samples(60, arc);
      const visible = pts.filter((p) => p[2] > 0.29 || Math.hypot(p[0], p[1]) >= outer - 1);
      if (visible.length < 2) continue;
      for (let j = 1; j < visible.length; j++) {
        const a = visible[j - 1],
          b = visible[j];
        if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.15 * u) stroke([a, b], shine, 1, 0.75);
      }
      for (let p of [pts[0], pts.at(-1)]) if (p[2] > 0.3) pin(p, 2.4, true);
      const p = arc((t * 0.21 + k * 0.27) % 1);
      if (p[2] > 0.29 || Math.hypot(p[0], p[1]) > outer) pin(p, 3.8, true);
    }
  } else if (which === 2) {
    const proj = camera(0.16 * sin(t * 0.4) + 0.44 * sin(turn), 0.24 + tilt);
    const anchors = [
      [-1.42, 0.09, 0.18],
      [-0.43, 0.04, -0.2],
      [1.08, 1.08, -0.42],
      [1.1, -0.04, 0.17],
      [0.8, -1.05, 0.48],
    ];
    const links = [
      [0, 1],
      [1, 2],
      [1, 3],
      [1, 4],
    ];
    links.forEach(([a, b], i) => {
      const at = (f, k) => {
        let p = mix(anchors[a], anchors[b], f);
        p[1] = anchors[a][1] + (anchors[b][1] - anchors[a][1]) * f * f * (3 - 2 * f);
        p[1] += k * 0.009 * Math.sin(f * PI);
        p[2] += 0.08 * sin(t + k * 0.26 + f * 6) * sin(f * PI);
        return proj(p);
      };
      for (let k = -8; k <= 8; k++)
        stroke(
          samples(44, (f) => at(f, k)),
          k === 0 ? peak : shine,
          k ? 1 : 1.75,
          k ? 0.38 : 0.95,
        );
      pin(at((t * 0.42 + i * 0.18) % 1, 0), 3, true);
    });
    function cube(center, size, index) {
      const ang = 0.55 + turn + t * 0.22 + index * 0.17;
      const pt = (x, y, z) =>
        proj([
          center[0] + size * (x * cos(ang) - z * sin(ang)),
          center[1] + size * y,
          center[2] + size * (x * sin(ang) + z * cos(ang)),
        ]);
      const ring = (y, k = 1) => [pt(-k, y, -k), pt(k, y, -k), pt(k, y, k), pt(-k, y, k)];
      const base = ring(-1),
        top = ring(1);
      let quads = [top, base];
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4;
        quads.push([base[i], base[j], top[j], top[i]]);
      }
      const avg = (q) => q.reduce((n, p) => n + p[2], 0);
      quads
        .sort((x, y) => avg(x) - avg(y))
        .forEach((q) => stroke(q, peak, 1, 0.95, mat(q[0], q[2], index === 1 ? fire : glass)));
      for (let n = 0; n < 12; n++) stroke([...ring(n / 6 - 1), ring(n / 6 - 1)[0]], peak, 0.7, 0.28);
      const inset = ring(1, 0.66);
      stroke(inset, peak, 1, 0.95, index === 1 ? "#fff5b9" : "#ffad4b");
    }
    anchors.forEach((a, i) => cube(a, [0.29, 0.37, 0.31, 0.23, 0.19][i], i));
  } else if (which === 3) {
    const proj = camera(0.52 * sin(t * 0.46) + turn, 0.08 + tilt);
    const border = [
      [0, 1.55],
      [0.62, 1.27],
      [1.3, 1.1],
      [1.26, 0.06],
      [1.15, -0.43],
      [0.91, -0.9],
      [0.55, -1.25],
      [0, -1.6],
      [-0.55, -1.25],
      [-0.91, -0.9],
      [-1.15, -0.43],
      [-1.26, 0.06],
      [-1.3, 1.1],
      [-0.62, 1.27],
    ];
    const ring = (s, z) => border.map(([x, y]) => proj([x * s, y * s, z]));
    const sign = cos(0.52 * sin(t * 0.46) + turn) >= 0 ? 1 : -1;
    for (let i = 0; i < 15; i++) {
      let edge = ring(1, (i - 7) * 0.043 * sign);
      stroke(edge, shine, i === 14 ? 2 : 0.9, 0.9, i === 0 ? "#372315" : "#47271822");
    }
    const ridge = ring(0.94, 0.38 * sign),
      core = proj([0, 0.05, 0.79 * sign]);
    for (let k = 0; k < ridge.length; k++) {
      const a = ridge[k],
        b = ridge[(k + 1) % ridge.length];
      stroke(
        [a, b, core],
        "#ffe8bd",
        0.65,
        0.78,
        mat(a, core, k % 3 === 0 ? ["#d98a37", "#714223", "#2b1d13"] : ["#9b7955", "#4c321f", "#211612"]),
      );
    }
    for (let i = 0; i < 10; i++) {
      let p = ring(1 - i * 0.012, (0.315 + i * 0.012) * sign);
      stroke([...p, p[0]], peak, 0.9, 0.68);
    }
    const check = [
      [-0.54, 0],
      [-0.13, -0.37],
      [0.61, 0.45],
    ].map(([x, y]) => proj([x * sign, y, 0.8 * sign]));
    g.shadowColor = "#f79836";
    g.shadowBlur = 23;
    stroke(check, "#fff5d2", u * 0.103);
    g.shadowBlur = 0;
  } else {
    const proj = camera(-0.49 + 0.26 * sin(t * 0.28) + turn, 0.54 + tilt);
    const layers = Array.from({ length: 6 }, (_, i) => i);
    if (cos(-0.49 + 0.26 * sin(t * 0.28) + turn) < 0) layers.reverse();
    for (const i of layers) {
      const z = (i - 2.5) * (0.265 + 0.05 * sin(t * 0.63));
      const p = (x, y) => proj([x, y, z]);
      const sheet = [p(-0.97, 1.19), p(0.97, 1.19), p(0.97, -1.19), p(-0.97, -1.19)];
      stroke(sheet, peak, 1.3, 0.94, mat(sheet[0], sheet[2], ["#94704f", "#423324", "#201e1c", "#775336"]));
      for (let j = 0; j < 4; j++)
        stroke(
          [p(-0.82, 1 - j * 0.11), p(j === 0 ? 0.12 : 0.72, 0.99 - j * 0.11)],
          j === 0 ? "#ffbf6a" : "#ffeecc",
          j === 0 ? 4 : 1.5,
          0.87,
        );
      for (let j = 0; j < 12; j++) {
        const k = j * 0.14 - 0.78,
          l = 0.2 + 0.6 * (0.5 + 0.5 * sin(j * 0.95 + i + t * 0.4));
        stroke([p(k, -0.34), p(k, l - 0.34)], "#ffc370", u * 0.06, 0.9);
      }
      for (let j = 0; j < 4; j++)
        stroke(
          [p(-0.82, -0.6 - j * 0.096), p(j === 3 ? 0.18 : 0.72, -0.6 - j * 0.096)],
          "#ffeecc",
          1.3,
          0.74,
        );
    }
  }
}

function draw() {
  if (!W) return;
  g.clearRect(0, 0, W, H);
  g.save();
  g.translate(W * 0.5, H * 0.515);
  let t = clock,
    angle = 0.66 + offset + t * 0.12 + cam + phase * 0.58,
    pitch = 0.46 + 0.08 * sin(t * 0.4) + tilt + 0.12 * cos(phase * 1.6),
    c = cos(pitch),
    s = sin(pitch);
  function proj(x, z, h, a) {
    let u = x * cos(a) - z * sin(a),
      v = x * sin(a) + z * cos(a),
      f = (R * 7) / (7 - v * c - h * s);
    return [u * f, (v * s - h * c) * f];
  }
  function path(pts) {
    let p = new Path2D();
    pts.forEach(([x, y]) => p.lineTo(x, y));
    p.closePath();
    return p;
  }
  function grad(x, y, X, Y, arr) {
    let l = g.createLinearGradient(x, y, X, Y);
    arr.forEach((v, i) => l.addColorStop(i / (arr.length - 1), v));
    return l;
  }
  let halo = g.createRadialGradient(0, 0, 0, 0, 0, 2.25 * R);
  halo.addColorStop(0, "#ff912748");
  halo.addColorStop(1, "#ff812000");
  g.fillStyle = halo;
  g.fillRect(-W, -H, W * 2, H * 2);
  for (let i = 0; i < 130; i++) {
    g.fillStyle = "rgba(255,187,115," + (0.3 + 0.23 * sin(t + i)) + ")";
    g.fillRect(sin(381 * i) * W * 0.47, cos(i * 71 + t * 0.018) * H * 0.43, 1.4, 1.4);
  }
  if (scene > 0) {
    detailScene(scene, t);
    g.restore();
    return;
  }
  let corners = [];
  for (let j = 0; j < 4; j++)
    for (let k = 0; k <= 9; k++) {
      let a = (j * PI) / 2 + (k * PI) / 18;
      corners.push([
        0.9 * Math.sign(cos((j * PI) / 2 + 0.5)) + 0.105 * cos(a),
        0.9 * Math.sign(sin((j * PI) / 2 + 0.5)) + 0.105 * sin(a),
      ]);
    }
  const cross = [
    [-1, -0.32],
    [-0.32, -0.32],
    [-0.32, -1],
    [0.32, -1],
    [0.32, -0.32],
    [1, -0.32],
    [1, 0.32],
    [0.32, 0.32],
    [0.32, 1],
    [-0.32, 1],
    [-0.32, 0.32],
    [-1, 0.32],
  ];
  let twist = 0.075 * sin(t * 0.6),
    spread = 0.278 + 0.046 * sin(t * 0.75);
  for (let i = -3; i <= 3; i++) {
    let h = i * spread,
      a = angle + i * twist,
      hot = i === 0,
      edge = hot ? "#fff5ce" : "#ffce98";
    let pts = (y, k = 1) => corners.map(([x, z]) => proj(x * k, z * k, y, a));
    let top = pts(h + 0.065),
      base = pts(h - 0.065);
    g.fillStyle = hot ? "#ff8b21" : "#271d18b0";
    g.fill(path(base));
    for (let j = 0; j < top.length; j++) {
      let n = (j + 1) % top.length;
      if (top[n][0] > top[j][0]) continue;
      let color = hot
        ? ["#ff7b00", "#fff9bd", "#ff992c", "#ff6703"]
        : ["#75492d", "#201e1c", "#875935", "#ffca8c", "#3d322c", "#161616", "#ffc376"];
      g.fillStyle = grad(-R * 1.5, 0, R * 1.5, 0, color);
      g.fill(path([base[j], base[n], top[n], top[j]]));
    }
    for (let k = 0; k < 5; k++) {
      g.lineWidth = k === 0 ? 1.3 : 0.55;
      g.strokeStyle = hot ? "#ffe9b0" : k % 2 ? "#ffffff5a" : "#ffc485b3";
      g.stroke(path(pts(h - 0.065 + k * 0.026)));
    }
    let face = path(top);
    g.fillStyle = grad(
      -R,
      -R,
      R,
      R,
      hot
        ? ["#ff7200", "#ffb754", "#fff1ac", "#f96400"]
        : ["#fff5dcaa", "#876d5a77", "#191918ab", "#59371688", "#fff1d37a", "#4d3c31aa"],
    );
    g.fill(face);
    g.strokeStyle = edge;
    g.lineWidth = 1.5;
    g.stroke(face);
    for (let k = 0; k < 4; k++) {
      g.strokeStyle = ["#ffffff91", "#ffbd7066", "#ffffff4a", "#ffbd7033"][k];
      g.lineWidth = 0.85;
      g.stroke(path(pts(h + 0.066, 0.987 - k * 0.015)));
    }
    g.save();
    g.clip(face);
    let m = sin(t * 0.56 + i * 0.6) * R * 1.8;
    g.fillStyle = grad(m - R * 0.35, 0, m + R * 0.35, -R * 0.26, ["#ffffff00", "#fff6da30", "#ffffff00"]);
    g.fillRect(-2 * R, -2 * R, 4 * R, 4 * R);
    if (i === 3 || hot) {
      let p = path(cross.map(([x, z]) => proj(x * 0.63, z * 0.63, h + 0.068, a)));
      g.shadowBlur = hot ? 35 : 13;
      g.shadowColor = "#ff8400";
      g.fillStyle = hot ? "#fff9cf" : "#fff4d7ed";
      g.fill(p);
      g.strokeStyle = "#ffbf73";
      g.stroke(p);
    }
    if (i === 3) {
      g.lineWidth = 0.85;
      g.strokeStyle = "#ffefb566";
      for (let q = 0; q < 4; q++) {
        let r = a + (q * PI) / 2;
        for (let k = 0; k < 8; k++) {
          let x = 0.32 + k * 0.07,
            u = 0.81 - k * 0.012;
          let P = proj(x, u, h + 0.067, r),
            Q = proj(x + 0.042, u, h + 0.067, r);
          g.beginPath();
          g.moveTo(...P);
          g.lineTo(...Q);
          g.stroke();
        }
      }
    }
    g.restore();
    if (hot) {
      g.shadowBlur = 26;
      g.shadowColor = "#ff8000";
      g.strokeStyle = "#ffd377";
      g.lineWidth = 4;
      g.stroke(face);
      g.shadowBlur = 0;
    }
  }
  g.restore();
}
function tick(n) {
  raf = 0;
  if (paused || document.hidden || !cv.clientWidth || cv.getBoundingClientRect().bottom < 0) return;
  if (n - last > 30) {
    clock += Math.min(0.06, (n - last) / 1000);
    last = n;
    cam += (yaw - cam) * 0.07;
    draw();
  }
  start();
}
function start() {
  if (!raf && !paused && !document.hidden) raf = requestAnimationFrame(tick);
}
cv.onpointerdown = (e) => {
  hold = [e.clientX, offset];
  cv.setPointerCapture(e.pointerId);
};
cv.onlostpointercapture = () => {
  hold = null;
};
cv.onpointermove = (e) => {
  if (hold) {
    offset = hold[1] + ((e.clientX - hold[0]) / W) * 4;
    if (paused) draw();
    return;
  }
  if (!paused && e.pointerType !== "touch") {
    yaw = (e.offsetX / W - 0.5) * 1.7;
    tilt = (e.offsetY / H - 0.5) * 0.4;
  }
};
cv.onpointerleave = () => {
  yaw = tilt = 0;
};
function updatePlayLabel() {
  $("#play").textContent = paused ? "▶" : "Ⅱ";
  $("#play").setAttribute("aria-label", paused
    ? tr("Play animation", "Animation starten") : tr("Pause animation", "Animation anhalten"));
}
$("#play").onclick = () => {
  paused = !paused;
  updatePlayLabel();
  start();
};
if (paused) $("#play").textContent = "▶";
reduce.addEventListener("change", () => {
  if (reduce.matches) {
    paused = true;
    updatePlayLabel();
  }
});
