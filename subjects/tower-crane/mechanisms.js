(({ workshop, clamp, approach }) => {
  const W = 1000, H = 520;
  window.MECHANISMS["lift-with-a-crane"] = {
    title: "Lift a beam into place",
    folio: 156,
    art: { w: W, h: H, alt: "A tower crane picks up a beam from the ground and places it between two columns." },
    intro: "The trolley rolls along the jib. The winch lowers the rope. The top of the crane can turn while the tower stays still. Use all three to place a beam.",
    steps: [
      { name: "Roll the trolley.", text: "Move the trolley out along the jib to reach farther from the tower." },
      { name: "Wind the rope.", text: "The winch reels the rope in to lift the hook. It pays the rope out to lower it." },
      { name: "Turn the top.", text: "The cab, jib and heavy counterweights turn together. The counterweights stay at the back, behind the tower." }
    ],
    know: "A load pulls harder on the tower when the same weight is farther out. The weights on the short end help balance that pull.",
    caption: "Lower onto the beam, hook it, and lift. Turn and roll the trolley to the green cradle.",
    control: { kind: "panel", items: [
      { kind: "range", id: "reach", label: "Trolley · reach", min: "Near", max: "Far", value: 42 },
      { kind: "range", id: "lift", label: "Winch · hook", min: "Lower", max: "Lift", value: 57 },
      { kind: "range", id: "turn", label: "Slew · turn", min: "Left", max: "Right", value: 13 },
      { id: "hook", label: "Hook / set down" }, { id: "reset", label: "Reset" }
    ] },
    setup(st) {
      const { scene, set, palette: p, fill, g, line, shape, rect, circle, ellipse, label, ground, step } = workshop(st);
      ground(441);
      shape(scene, "M70 440 L150 407 L312 408 L335 438Z", "#e5cda0", { stroke: "#ac956e", "stroke-width": 2 });
      for (let i = 0; i < 13; i++) line(scene, 90 + i * 18, 436, 117 + i * 17, 418, "#c2a878", 2);
      label(scene, 228, 490, "Beam yard", { "text-anchor": "middle" });
      const cradle = g();
      rect(cradle, 670, 444, 213, 11, "#b59d78", { rx: 2 });
      for (const x of [709, 825]) {
        rect(cradle, x - 12, 348, 24, 95, "#c6ba9e");
        rect(cradle, x - 16, 344, 32, 10, "#95a78d", { rx: 2 });
      }
      shape(cradle, "M685 344 L699 324 L838 324 L854 344Z", "#799779", { opacity: .21, "stroke-dasharray": "7 7" });
      label(scene, 767, 490, "Beam cradle", { "text-anchor": "middle" });
      ellipse(scene, 470, 450, 98, 14, "#6e5945", { opacity: .25 });
      shape(scene, "M396 426 L533 426 L548 453 L380 453Z", "#ac9e84");
      const mast = g();
      rect(mast, 441, 125, 55, 305, "#e3c991", { opacity: .48 });
      for (let i = 0; i < 9; i++) {
        const y = 131 + i * 33;
        shape(mast, `M442 ${y} L494 ${y + 27} L442 ${y + 27} L494 ${y}Z`, "none", { stroke: "#a97942", "stroke-width": 3 });
      }
      for (const x of [441, 495]) line(mast, x, 125, x, 433, "#866138", 6);
      ellipse(scene, 468, 124, 36, 11, "#9b7952", { stroke: p.ink, "stroke-width": 3 });
      const rotating = g(), jib = shape(rotating, "", fill.brass), diagonals = g(rotating);
      const braces = Array.from({ length: 10 }, () => line(diagonals, 0, 0, 0, 0, "#96703c", 2.4));
      const ties = [line(rotating, 468, 46, 0, 0, "#6e6251", 2.5), line(rotating, 468, 46, 0, 0, "#6e6251", 2.5)];
      const counter = g(rotating);
      for (let i = 0; i < 3; i++) rect(counter, -19 + i * 9, -18, 8, 24, "#8e9288", { "stroke-width": 2 });
      const spool = g(rotating);
      rect(spool, -13, -17, 26, 19, "#a08e6c", { rx: 5, "stroke-width": 2 });
      const drum = line(spool, -7, -8, 7, -8, "#f1d8a4", 2);
      shape(scene, "M451 104 L466 45 L480 105Z", fill.brass);
      line(scene, 453, 96, 474, 96, "#88633a", 2.5);
      const cab = g(rotating);
      rect(cab, -13, -2, 31, 32, fill.brass, { rx: 4, "stroke-width": 2 });
      rect(cab, -7, 3, 18, 15, p.glass, { rx: 2, "stroke-width": 1.8 });
      const trolley = g();
      rect(trolley, -14, -5, 28, 12, "#786754", { rx: 3, "stroke-width": 2 });
      circle(trolley, -7, -5, 4, "#eadbb5");
      circle(trolley, 7, -5, 4, "#eadbb5");
      const rope = line(scene, 0, 0, 0, 0, p.ink, 2.4);
      const hook = g();
      rect(hook, -8, -12, 16, 14, fill.brass, { rx: 3, "stroke-width": 2.4 });
      shape(hook, "M0 2 v5 q-11 0 -7 9 q8 7 12 -3", "none", { "stroke-width": 2.8 });
      const shadow = ellipse(scene, 280, 430, 67, 11, "#6c5947", { opacity: .18 });
      const beam = g();
      rect(beam, -60, 0, 120, 26, "#b1aa91", { rx: 3 });
      line(beam, -54, 7, 55, 7, "#e1d6b7", 3);
      for (let i = 0; i < 9; i++) line(beam, -50 + i * 12, 20, -44 + i * 12, 13, "#98927d", 1.3, { opacity: .6 });
      shape(beam, "M-33 0 L0 -19 L33 0", "none", { stroke: "#6c6555", "stroke-width": 2.7 });
      const bar = (node, a, b) => set(node, { x1: a[0], y1: a[1], x2: b[0], y2: b[1] });
      const start = () => ({ reach: .42, lift: .57, turn: .13, r: .42, l: .57, a: .13, attached: false, placed: false, wave: 0 });
      let s = start(), note = "", dX = 0, previousX = 0;
      const pickup = { x: 265, y: 409, z: 110 }, target = { x: 767, y: 319, z: 139 };
      const across = (a, b) => Math.abs(a.x - b.x) < 62;
      const near = (a, b) => across(a, b) && Math.abs(a.z - b.z) < 155;
      const plan = g(scene, { transform: "translate(797 19)" });
      ellipse(plan, 81, 41, 79, 35, "#e5ddc2", { stroke: "#b4a580", "stroke-width": 2 });
      const onPlan = (x, z) => [81 + (x - 468) * .17, 15 + z * .131];
      for (const p of [pickup, target]) {
        const [cx, cy] = onPlan(p.x, p.z);
        circle(plan, cx, cy, 6, "#81997e", { "stroke-width": 1.5 });
      }
      const planArm = line(plan, 81, 15, 81, 51, "#9a713e", 4);
      const planHook = circle(plan, 81, 15, 4.5, p.clay, { "stroke-width": 1.5 });
      label(plan, 83, 91, "From above", { class: "wk-note", "text-anchor": "middle" });
      let tip = { x: 265, y: 400, z: 110 };
      return {
        step: step([[{ cx: 482, cy: 110, rx: 445, ry: 72 }], [{ cx: 490, cy: 243, rx: 410, ry: 156 }], [{ cx: 474, cy: 141, rx: 227, ry: 123 }]]),
        control(c) {
          if (c.reset) { s = start(); note = ""; previousX = 0; dX = 0; }
          for (const key of ["reach", "lift", "turn"]) if (c[key] != null) { s[key] = c[key]; note = ""; }
          if (c.hook) {
            if (s.placed) { note = "The beam is in its cradle. Reset to lift it again."; return; }
            if (s.attached) {
              if (near(tip, target) && Math.abs(tip.y + 19 - target.y) < 25) {
                s.attached = false; s.placed = true; note = "Beam in place! The cradle is holding its weight.";
              } else if (across(tip, target) && !near(tip, target)) {
                note = "Line up the hook and cradle dots on the little map.";
              } else note = "Bring the beam down onto the green cradle before unhooking.";
            } else if (near(tip, pickup) && Math.abs(tip.y + 19 - pickup.y) < 29) {
              s.attached = true; note = "Beam hooked. Lift it clear, then turn toward the cradle.";
            } else if (across(tip, pickup) && !near(tip, pickup)) {
              note = "Line up the hook and beam dots on the little map.";
            } else note = "Line the hook up over the beam and lower it to the sling.";
          }
        },
        tick(dt) {
          const nextReach = approach(s.r, s.reach, 3.2, dt), nextTurn = approach(s.a, s.turn, 2.8, dt);
          const nextAngle = (nextTurn - .5) * 2.86, nextRadius = 90 + nextReach * 317;
          const next = { x: 468 + Math.sin(nextAngle) * nextRadius, z: Math.cos(nextAngle) * nextRadius };
          const blocked = s.attached && !near(tip, target) && near(next, target) && tip.y + 19 > target.y + 2;
          if (!blocked) { s.r = nextReach; s.a = nextTurn; }
          s.l = approach(s.l, s.lift, 2.6, dt);
          const yaw = (s.a - .5) * 2.86, radius = 90 + s.r * 317;
          const fromMast = distance => [468 + Math.sin(yaw) * distance, 104 + Math.cos(yaw) * distance * .10];
          const rear = fromMast(-139), front = fromMast(434), center = fromMast(0), trolleyAt = fromMast(radius);
          const depth = Math.cos(yaw) * radius;
          const [px, py] = onPlan(trolleyAt[0], depth);
          set(planArm, { x2: px, y2: py }); set(planHook, { cx: px, cy: py });
          set(jib, { d: `M${rear[0]} ${rear[1]} L${center[0]} ${center[1] - 13} L${front[0]} ${front[1]} L${front[0]} ${front[1] + 8} L${rear[0]} ${rear[1] + 11}Z` });
          braces.forEach((brace, i) => {
            const a = fromMast(-133 + i * 56), b = fromMast(-89 + i * 56);
            bar(brace, [a[0], a[1] + 7], [b[0], b[1] - 6 * (1 - i / 10)]);
          });
          bar(ties[0], [468, 46], rear); bar(ties[1], [468, 46], front);
          set(counter, { transform: `translate(${rear[0]} ${rear[1]})` });
          set(spool, { transform: `translate(${fromMast(-74)[0]} ${fromMast(-74)[1]})` });
          set(drum, { transform: `rotate(${s.l * 1780} 0 -8)` });
          set(cab, { transform: `translate(${fromMast(26)[0]} 104)` });
          set(trolley, { transform: `translate(${trolleyAt[0]} ${trolleyAt[1] + 9})` });
          dX = approach(dX, previousX ? (trolleyAt[0] - previousX) / Math.max(dt, .004) : 0, 4, dt);
          previousX = trolleyAt[0];
          s.wave = approach(s.wave, clamp(-dX * .05, -17, 17), 3.2, dt);
          const requestedY = trolleyAt[1] + 55 + (1 - s.l) * 333;
          // The load stops against the cradle or ground. The hook cannot force the beam through them.
          const onCradle = near({ x: trolleyAt[0] + s.wave, z: depth }, target);
          const overSling = !s.placed && near({ x: trolleyAt[0], z: depth }, pickup);
          const limit = s.attached ? (onCradle ? target.y : pickup.y) - 19 :
            onCradle && s.placed ? target.y - 19 : overSling ? pickup.y - 19 : 423;
          const length = Math.min(requestedY, limit) - trolleyAt[1];
          tip = { x: trolleyAt[0] + s.wave, y: trolleyAt[1] + Math.sqrt(Math.max(0, length ** 2 - s.wave ** 2)), z: depth };
          bar(rope, [trolleyAt[0], trolleyAt[1] + 9], [tip.x, tip.y]);
          set(hook, { transform: `translate(${tip.x} ${tip.y})` });
          const pos = s.placed ? target : s.attached ? { x: tip.x, y: tip.y + 19 } : pickup;
          set(beam, { transform: `translate(${pos.x} ${pos.y})` });
          set(shadow, { cx: tip.x, cy: 434 + Math.cos(yaw) * radius * .03, opacity: .12 + tip.y * .00035 });
          const ready = overSling && Math.abs(tip.y + 19 - pickup.y) < 22;
          st.status(blocked ? "Lift the beam higher to clear the cradle." : note ||
            (s.placed ? "Beam in place!" : s.attached ? "Bring the beam to the green cradle." :
              ready ? "The hook is at the sling. Hook the beam." : "Lower the hook to the beam’s sling."));
          Object.assign(st.sig, { ...s, tip, beam: pos, trolleyRadius: radius, ropeLength: length });
        }
      };
    }
  };
})(window.MECH_KIT);
