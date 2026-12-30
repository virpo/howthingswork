(({ workshop, holdStick, clamp, lerp, approach }) => {
  const W = 1000, H = 520;
  const bucketPath = [[0, -6], [36, -16], [68, 0], [73, 24], [64, 39], [56, 38], [55, 47], [46, 45], [45, 50], [30, 43], [14, 33], [2, 20]];
  const polar = (length, angle) => [length * Math.cos(angle), length * Math.sin(angle)];
  const add = ([x, y], [u, v]) => [x + u, y + v];
  const along = (origin, angle, x, y = 0) => add(add(origin, polar(x, angle)), polar(y, angle + Math.PI / 2));
  const between = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  // Pin positions in the arm's own plane, before the cab is slewed toward either work area.
  function rig(boom, crowd, curl) {
    const base = [0, 285], stick = boom + crowd, bucket = stick + .34 + curl;
    const elbow = along(base, boom, 173), wrist = along(elbow, stick, 127);
    const tooth = along(wrist, bucket, 56, 47);
    const rocker = along(wrist, stick, -24, -3), lug = along(wrist, bucket, 21, -18);
    // The rocker and dogbone locate their shared pin at the intersection of two fixed-radius circles.
    const separation = distance(rocker, lug), rockerLength = 43, linkLength = 55;
    const a = (rockerLength ** 2 - linkLength ** 2 + separation ** 2) / (2 * separation);
    const angle = Math.atan2(lug[1] - rocker[1], lug[0] - rocker[0]);
    const link = along(rocker, angle, a, -Math.sqrt(Math.max(0, rockerLength ** 2 - a ** 2)));
    return {
      base, elbow, wrist, tooth, bucket, rocker, lug, link, stick,
      rams: [
        [[-27, 347], along(base, boom, 97, 17)],
        [along(base, boom, 67, -29), along(elbow, stick, -38, -17)],
        [along(elbow, stick, 29, -38), link]
      ]
    };
  }
  window.MECHANISMS["dig-and-swing"] = {
    title: "Two sticks, one digger",
    folio: 132,
    art: { w: W, h: H, alt: "A working excavator between a dirt pile and a wooden box. The cylinders and bucket linkage move with its two joysticks." },
    intro: "Oil moves the big arm. Try the two sticks, then carry a scoop of dirt from the pile into the green box.",
    steps: [
      { name: "Lift the boom.", text: "Pull the right stick back. Oil pushes the big cylinder's rod out and the boom rises." },
      { name: "Reach and curl.", text: "Push the left stick up to reach. Push the right stick left to curl the bucket around the dirt." },
      { name: "Swing and tip.", text: "The left stick turns the whole cab. Over the box, push the right stick to the right to open the bucket." }
    ],
    know: "The bucket has a little link and a rocker between it and its cylinder. Together they turn the cylinder’s straight push into a big curl.",
    caption: "Drag the handles or tap the arrows. Lift the bucket before swinging to the box.",
    control: { kind: "panel", items: [
      { kind: "stick", id: "left", label: "Left stick", directions: ["Reach out", "Swing left", "Swing right", "Pull stick in"], hint: "Reach · swing" },
      { kind: "stick", id: "right", label: "Right stick", directions: ["Lower boom", "Curl bucket", "Open bucket", "Lift boom"], hint: "Lift · curl" },
      { id: "demo", label: "Show a scoop" }, { id: "reset", label: "Reset" }
    ] },
    setup(st) {
      const { scene, set, palette: p, fill, g, line, shape, rect, circle, ellipse, label, ground, step } = workshop(st);
      ground(427);
      const pile = g();
      ellipse(pile, 209, 441, 125, 14, "#9c7853", { opacity: .20 });
      shape(pile, "M84 438 Q108 422 136 418 Q169 390 206 392 Q253 385 278 413 Q300 416 326 438 Q201 451 84 438Z", fill.sand);
      for (let i = 0; i < 29; i++) {
        ellipse(pile, 128 + (i * 73 % 163), 411 + (i * 13 % 25), 3 + i % 4, 1 + i % 3, "#84664e", { opacity: .45 });
      }
      label(scene, 195, 484, "Dirt pile", { "text-anchor": "middle" });
      ellipse(scene, 756, 444, 89, 15, "#6e7460", { opacity: .2 });
      shape(scene, "M685 405 L819 405 L809 453 L696 453Z", "#718b73");
      ellipse(scene, 752, 406, 67, 13, "#3e5a48", { stroke: p.ink, "stroke-width": 3 });
      const dumped = ellipse(scene, 752, 407, 52, 9, p.sand, { opacity: 0 });
      line(scene, 704, 430, 799, 430, "#b4bc94", 3);
      label(scene, 752, 484, "Box", { "text-anchor": "middle" });
      ellipse(scene, 500, 449, 145, 22, "#695842", { opacity: .2 });
      for (const [dx, dy] of [[22, -13], [0, 0]]) {
        const track = g(scene, { transform: `translate(${dx} ${dy})` });
        rect(track, 369, 367, 259, 73, "#4e4c44", { rx: 33 });
        rect(track, 384, 378, 228, 50, "#858174", { rx: 25 });
        for (let i = 0; i < 6; i++) circle(track, 408 + i * 36, 402, 14, "#57584f");
        for (let i = 0; i < 13; i++) line(track, 393 + i * 17, 369, 389 + i * 17, 378, "#bdad8e", 2);
      }
      ellipse(scene, 500, 363, 90, 14, "#686059", { stroke: p.ink, "stroke-width": 3 });
      const cab = g();
      shape(cab, "M-117 55 Q-129 43 -125 24 L-113 4 Q-101 -6 -76 -4 L91 -4 Q109 -3 115 12 L115 53 Q115 65 96 65 L-93 65Z", fill.brass);
      shape(cab, "M-19 0 L-11 -64 Q-10 -77 7 -77 L68 -77 Q83 -76 88 -63 L93 2 Z", fill.brass);
      shape(cab, "M-7 -7 L2 -61 L66 -62 Q75 -61 77 -51 L81 -7Z", p.glass);
      line(cab, 41, -62, 41, -8, p.ink, 4);
      shape(cab, "M50 -16 L50 -29 Q67 -32 70 -17Z", "#65746e", { "stroke-width": 2 });
      for (let i = 0; i < 5; i++) line(cab, -109, 13 + i * 6, -72, 13 + i * 6, "#80653f", 2.5);
      line(cab, -114, 53, 105, 53, "#916335", 2);
      const rigGroup = g(), arms = g(rigGroup), pistons = g(rigGroup), bucketGroup = g(rigGroup), pins = g(rigGroup);
      const boomArt = shape(arms, "", fill.brass), stickArt = shape(arms, "", fill.brass);
      const cylinders = Array.from({ length: 3 }, () => ({
        rodEdge: line(pistons, 0, 0, 0, 0, p.ink, 11), rod: line(pistons, 0, 0, 0, 0, "#e4e6d9", 7),
        bodyEdge: line(pistons, 0, 0, 0, 0, p.ink, 23), body: line(pistons, 0, 0, 0, 0, "#b3813d", 16)
      }));
      const bucketArt = shape(bucketGroup, "", "#96744f");
      const cargo = shape(bucketGroup, "", p.sand, { "stroke-width": 1.8 });
      const rockerLine = line(bucketGroup, 0, 0, 0, 0, p.ink, 9);
      const linkLine = line(bucketGroup, 0, 0, 0, 0, "#745538", 9);
      const joints = Array.from({ length: 9 }, () => circle(pins, 0, 0, 5, p.paper));
      const activeOil = line(pistons, 0, 0, 0, 0, "#84b9bf", 4, { "stroke-dasharray": "6 6", opacity: 0 });
      const dirtFall = Array.from({ length: 6 }, () => circle(scene, 0, 0, 4, p.sand, { "stroke-width": 1, opacity: 0 }));
      const compass = g(scene, { transform: "translate(807 58)" });
      ellipse(compass, 61, 58, 68, 51, "#e6dcc0", { stroke: "#b9a883", "stroke-width": 2 });
      label(compass, 61, 135, "Swing from above", { class: "wk-note", "text-anchor": "middle" });
      const needle = line(compass, 61, 58, 15, 58, p.clay, 8);
      circle(compass, 61, 58, 7, p.ink);
      const left = holdStick(), right = holdStick();
      const start = () => ({ boom: -.46, crowd: .88, curl: .05, yaw: -1.42, load: false, trips: 0 });
      let s = start(), demo = -1, fall = 0, fallX = 0, fallY = 0, spilled = 0;
      const poses = [
        { boom: -.20, crowd: .92, curl: .03, yaw: -1.42 },
        { boom: -.24, crowd: .92, curl: 1.14, yaw: -1.42 },
        { boom: -.79, crowd: 1.00, curl: 1.14, yaw: -1.42 },
        { boom: -.79, crowd: 1.02, curl: 1.14, yaw: 1.39 },
        { boom: -.16, crowd: 1.07, curl: 1.14, yaw: 1.39 },
        { boom: -.16, crowd: 1.07, curl: .08, yaw: 1.39 }
      ];
      const neutral = () => { left.reset(); right.reset(); };
      const bar = (node, a, b) => set(node, { x1: a[0], y1: a[1], x2: b[0], y2: b[1] });
      const path = pts => "M" + pts.map(point => point.join(" ")).join("L") + "Z";
      const acceptable = t => {
        const r = rig(t.boom, t.crowd, t.curl);
        return bucketPath.every(([x, y]) => along(r.wrist, r.bucket, x, y)[1] <= 429);
      };
      const move = (key, target) => {
        const previous = s[key]; s[key] = target;
        if (acceptable(s)) return;
        if (key === "curl" && target > previous) {
          // A slight lift lets the teeth roll along the ground as the bucket curls.
          const beforeLift = s.boom;
          s.boom -= .014;
          if (acceptable(s)) return;
          s.boom = beforeLift;
        }
        // Stop at the floor, so holding a lever never knocks a pin loose or sinks the teeth.
        let safe = 0, blocked = 1;
        for (let i = 0; i < 12; i++) {
          const fraction = (safe + blocked) / 2;
          s[key] = lerp(previous, target, fraction);
          if (acceptable(s)) safe = fraction; else blocked = fraction;
        }
        s[key] = lerp(previous, target, safe);
      };
      const reset = () => { s = start(); demo = -1; fall = 0; spilled = 0; neutral(); };
      return {
        neutral,
        step: step([[{ cx: 500, cy: 272, rx: 260, ry: 120 }], [{ cx: 286, cy: 358, rx: 205, ry: 116 }], [{ cx: 596, cy: 373, rx: 304, ry: 110 }]]),
        control(c) {
          if (c.reset) reset();
          if (c.demo) { reset(); demo = 0; }
          if (c.left) { demo = -1; left.input(c.left, c.nudge); }
          if (c.right) { demo = -1; right.input(c.right, c.nudge); }
        },
        tick(dt) {
          const [sx, ly] = left.tick(dt), [rx, by] = right.tick(dt);
          const beforeCurl = s.curl;
          if (demo >= 0) {
            const index = Math.min(poses.length - 1, Math.floor(demo));
            for (const [key, value] of Object.entries(poses[index])) {
              const next = approach(s[key], value, 4.5, dt);
              if (key === "yaw") s.yaw = next; else move(key, next);
            }
            demo += dt;
            if (demo >= poses.length) demo = -1;
          } else {
            const yaw = clamp(s.yaw + sx * dt * 1.75, -1.63, 1.63);
            const tooth = rig(s.boom, s.crowd, s.curl).tooth;
            const from = 500 + tooth[0] * Math.sin(s.yaw), to = 500 + tooth[0] * Math.sin(yaw);
            const crossingWall = Math.min(from, to) < 685 && Math.max(from, to) >= 685;
            if (!crossingWall || tooth[1] <= 402) s.yaw = yaw;
            move("boom", clamp(s.boom + by * dt * -.88, -1.20, .14));
            move("crowd", clamp(s.crowd + ly * dt * .99, .33, 1.55));
            move("curl", clamp(s.curl - rx * dt * 1.9, -.06, 1.31));
          }
          const r = rig(s.boom, s.crowd, s.curl), sin = Math.sin(s.yaw), cos = Math.cos(s.yaw);
          const project = ([x, y]) => [500 + x * sin, y - x * cos * .068];
          const scoop = project(r.tooth), mouth = project(along(r.wrist, r.bucket, 34, 24));
          const surface = 385 + Math.abs(scoop[0] - 209) * .19;
          if (!s.load && s.curl > beforeCurl && s.curl > .15 && scoop[0] > 94 && scoop[0] < 322 && scoop[1] > surface) s.load = true;
          if (s.load && s.curl < beforeCurl && s.curl < .48) {
            s.load = false; fall = .75; fallX = mouth[0]; fallY = mouth[1];
            if (fallX > 686 && fallX < 819 && fallY < 411) s.trips++; else spilled = 2.7;
          }
          set(cab, { transform: `translate(500 285) scale(${sin * .78} 1)` });
          const planePath = (a, angle, coords) => path(coords.map(([x, y]) => project(along(a, angle, x, y))));
          set(boomArt, { d: planePath(r.base, s.boom, [[-19,-5], [21,-27], [117,-36], [173,-13], [179,12], [102,4], [27,18]]) });
          set(stickArt, { d: planePath(r.elbow, r.stick, [[-37,-20], [6,-18], [24,-39], [35,-43], [45,-18], [131,-10], [136,9], [42,16], [-4,16]]) });
          set(bucketArt, { d: planePath(r.wrist, r.bucket, bucketPath) });
          set(cargo, { d: planePath(r.wrist, r.bucket, [[8, 1], [29, -7], [58, 3], [60, 16], [40, 28], [20, 23]]), opacity: +s.load });
          r.rams.forEach(([a, b], i) => {
            const cylinder = cylinders[i];
            const barrelLength = [106, 65, 73][i];
            const end = between(a, b, barrelLength / distance(a, b));
            for (const node of [cylinder.rod, cylinder.rodEdge]) bar(node, project(a), project(b));
            for (const node of [cylinder.body, cylinder.bodyEdge]) bar(node, project(a), project(end));
          });
          const motion = by ? 0 : ly ? 1 : rx ? 2 : -1;
          set(activeOil, { opacity: motion < 0 ? 0 : .9, "stroke-dashoffset": -st.sig.time * 40 || 0 });
          if (motion >= 0) bar(activeOil, ...r.rams[motion].map(project));
          bar(rockerLine, project(r.rocker), project(r.link));
          bar(linkLine, project(r.link), project(r.lug));
          [r.base, r.elbow, r.wrist, r.rocker, r.link, r.lug, ...r.rams.map(ram => ram[0])].forEach((pin, i) => {
            const [cx, cy] = project(pin); set(joints[i], { cx, cy });
          });
          set(needle, { x2: 61 + sin * 50, y2: 58 - cos * 34 });
          fall = Math.max(0, fall - dt); spilled = Math.max(0, spilled - dt);
          set(dumped, { opacity: Math.min(1, s.trips * .46) });
          set(pile, { opacity: 1 - Math.min(.22, s.trips * .035) });
          dirtFall.forEach((dot, i) => set(dot, {
            cx: fallX + (i - 2.5) * 4, cy: Math.min(438, fallY + (1 - fall / .75) ** 2 * (430 - fallY) + i * 3), opacity: fall > 0 ? 1 : 0
          }));
          st.status(s.load ? "Bucket full! Lift, swing to the box, then open it." : spilled ? "The dirt fell back onto the ground. Try another scoop." : s.trips ? `${s.trips} ${s.trips === 1 ? "scoop" : "scoops"} in the box.` : "Lower the bucket to the pile, then curl it." );
          Object.assign(st.sig, { ...s, tooth: scoop, rams: r.rams.map(pair => distance(...pair)), links: [distance(r.rocker, r.link), distance(r.lug, r.link)], time: (st.sig.time || 0) + dt });
        }
      };
    }
  };
})(window.MECH_KIT);
