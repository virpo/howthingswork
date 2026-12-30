(({ workshop, holdStick, clamp, approach }) => {
  const W = 1000, H = 520;
  window.MECHANISMS["fly-the-helicopter"] = {
    title: "Lift off and hover",
    folio: 138,
    art: { w: W, h: H, alt: "A helicopter can lift off and move between two pads. A little map shows the helicopter from above." },
    intro: "A helicopter's big rotor pushes air down. Use its controls to lift off, fly across the field and land back on a pad.",
    steps: [
      { name: "Collective.", text: "Raise the lever to tilt both main blades by the same amount. They push more air down while spinning at about the same speed." },
      { name: "Cyclic.", text: "Move the stick and the spinning rotor leans. The helicopter gathers speed in that direction, then glides when you let go." },
      { name: "Tail pedals.", text: "Move the pedals to change how hard the little tail rotor pushes. That turns the nose. Centre them to hold your heading in this model." }
    ],
    know: "As the engine turns the big rotor, the rotor twists back against the body. The little tail rotor helps keep the helicopter pointing where the pilot wants.",
    caption: "Raise Lift to take off. The stick follows the little map. Ease Lift down to land.",
    control: { kind: "panel", items: [
      { kind: "stick", id: "cyclic", label: "Cyclic stick", directions: ["Fly up the map", "Fly left", "Fly right", "Fly down the map"], hint: "Tilt to move" },
      { kind: "range", id: "lift", label: "Lift · collective", min: "Land", max: "Climb", value: 30 },
      { kind: "range", id: "yaw", label: "Tail pedals", min: "Left", max: "Right", value: 50 },
      { id: "reset", label: "Reset" }
    ] },
    setup(st) {
      const { scene, set, palette: p, fill, g, line, shape, rect, circle, ellipse, label, ground, step } = workshop(st);
      shape(scene, "M35 345 Q141 254 271 312 Q425 349 522 285 Q681 248 803 291 Q865 305 970 271 L970 444 L35 444Z", "#b3b995", { stroke: "none", opacity: .43 });
      shape(scene, "M44 355 Q210 298 403 363 Q514 357 694 319 Q850 301 955 357 L955 445 L44 445Z", "#d2cfaa", { stroke: "none", opacity: .90 });
      ground(430, "#c2bb8a");
      for (let i = 0; i < 10; i++) {
        const x = 68 + i * 95, y = 392 + (i * 13 % 15);
        shape(scene, `M${x - 11} ${y} l11 -24 11 24 z`, "#7d947b", { stroke: "none", opacity: .57 });
      }
      const pads = [285, 714];
      pads.forEach((x, i) => {
        ellipse(scene, x, 428, 89, 15, i === 1 ? "#9aad91" : "#8c9490", { stroke: p.ink, "stroke-width": 2.5 });
        ellipse(scene, x, 426, 69, 10, "none", { stroke: "#fbefd0", "stroke-width": 2 });
        label(scene, x, 479, i === 1 ? "Meadow pad" : "Start pad", { "text-anchor": "middle" });
      });
      const shadow = ellipse(scene, 285, 428, 106, 19, "#554c40", { opacity: .22 });
      const gusts = Array.from({ length: 5 }, (_, i) => shape(scene, "", "none", { stroke: "#82a3a6", "stroke-width": 3, opacity: 0, "stroke-dasharray": i % 2 ? "15 8" : "" }));
      const airframe = g();
      shape(airframe, "M59 -25 L159 -45 L177 -53 L177 -26 L154 -16 L62 4Z", fill.teal);
      shape(airframe, "M103 -29 L160 -35 L162 -28 L107 -18Z", "#b8d5be", { "stroke-width": 1.8 });
      shape(airframe, "M-79 -50 Q-54 -69 12 -66 L34 -61 Q52 -57 68 -33 L76 -2 Q74 13 52 20 L-52 23 Q-95 21 -106 5 Q-113 -11 -97 -34Z", fill.teal);
      shape(airframe, "M-98 -4 Q-101 -17 -83 -37 Q-70 -47 -43 -49 L-30 -8 Q-58 2 -98 -4Z", p.glass);
      shape(airframe, "M-32 -49 L16 -52 Q37 -48 43 -33 L50 -7 L-22 -8Z", "#cae0dd");
      shape(airframe, "M-14 -7 L-14 -21 Q-1 -27 4 -14 L4 -7Z", "#777d70", { "stroke-width": 2 });
      shape(airframe, "M-38 -66 Q-38 -79 -20 -86 L31 -86 Q46 -78 48 -66Z", "#829884");
      line(airframe, -11, -85, -11, -104, p.ink, 7);
      line(airframe, -60, 21, -47, 43, p.ink, 5);
      line(airframe, 36, 20, 45, 43, p.ink, 5);
      shape(airframe, "M-87 32 Q-84 44 -64 44 L70 44", "none", { "stroke-width": 6 });
      const frontView = g();
      shape(frontView, "M-57 -23 Q-60 -61 -31 -70 Q0 -78 32 -70 Q60 -61 57 -23 L53 -4 Q37 18 0 20 Q-37 18 -53 -4Z", fill.teal);
      const windshield = g(frontView);
      shape(windshield, "M-45 -31 Q-39 -61 -19 -62 L20 -62 Q39 -61 45 -31 L35 -19 L-35 -19Z", p.glass);
      line(windshield, 0, -62, 0, -20, p.ink, 3);
      const tailView = g(frontView);
      shape(tailView, "M-18 -26 L-10 -66 L0 -82 L11 -77 L13 -25Z", fill.teal);
      ellipse(tailView, 0, -21, 12, 8, "#829387", { stroke: p.ink, "stroke-width": 2 });
      for (const x of [-35, 35]) {
        line(frontView, x * .8, 11, x, 40, p.ink, 6);
        ellipse(frontView, x, 42, 12, 4, p.ink);
      }
      const rotor = g();
      line(rotor, 0, 0, 0, 35, p.ink, 6);
      const blades = [0, 1].map(() => shape(rotor, "", "#73807b", { "stroke-width": 2.4 }));
      circle(rotor, 0, 0, 6, p.ink);
      const tail = g(airframe, { transform: "translate(174 -42)" });
      const tailBlades = line(tail, -17, 0, 17, 0, "#718483", 4);
      circle(tail, 0, 0, 5, p.ink);
      const map = g(scene, { transform: "translate(767 24)" });
      rect(map, 0, 0, 202, 125, "#e4e6d0", { rx: 12, stroke: "#9eac92", "stroke-width": 2 });
      line(map, 15, 70, 185, 70, "#9aa899", 2, { "stroke-dasharray": "6 6" });
      pads.forEach(x => circle(map, 14 + (x - 150) / 720 * 174, 70, 13, "none", { stroke: "#71896f", "stroke-width": 2.5 }));
      label(map, 101, 27, "From above", { class: "wk-note", "text-anchor": "middle" });
      const marker = shape(map, "M-14 -6 L15 0 L-14 6 L-8 0Z", p.clay, { "stroke-width": 2 });
      const cyclic = holdStick();
      const start = () => ({ x: pads[0], z: 0, h: 0, vx: 0, vz: 0, vy: 0, heading: Math.PI, lift: .30, pedal: .50, landed: false, landedPad: -1 });
      let s = start(), spin = 0, tilt = 0, roll = 0;
      return {
        neutral: () => cyclic.reset(),
        step: step([[{ cx: 300, cy: 304, rx: 189, ry: 68 }], [{ cx: 500, cy: 340, rx: 479, ry: 150 }], [{ cx: 866, cy: 87, rx: 123, ry: 75 }]]),
        control(c) {
          if (c.cyclic) cyclic.input(c.cyclic, c.nudge);
          if (c.lift != null) s.lift = c.lift;
          if (c.yaw != null) s.pedal = c.yaw;
          if (c.reset) { s = start(); cyclic.reset(); tilt = 0; roll = 0; }
        },
        tick(dt) {
          const [sx, sz] = cyclic.tick(dt);
          tilt = approach(tilt, sx, 5, dt); roll = approach(roll, sz, 5, dt);
          const airborne = s.h > 0;
          const vertical = (s.lift - .52) * 142 - (tilt ** 2 + roll ** 2) * 9;
          s.vy = approach(s.vy, vertical, 2.9, dt);
          s.h = clamp(s.h + s.vy * dt, 0, 224);
          if ((s.h === 0 && s.vy < 0) || (s.h === 224 && s.vy > 0)) s.vy = 0;
          const canFly = s.h > 1;
          s.vx = canFly ? approach(s.vx, tilt * 151, 1.65, dt) : 0;
          s.vz = canFly ? approach(s.vz, roll * 107, 1.65, dt) : 0;
          s.x = clamp(s.x + s.vx * dt, 150, 870);
          s.z = clamp(s.z + s.vz * dt, -95, 95);
          if (canFly) s.heading = (s.heading + (s.pedal - .5) * 2.5 * dt) % (Math.PI * 2);
          if (airborne && !s.h) {
            s.landedPad = pads.findIndex(x => Math.abs(s.x - x) < 63 && Math.abs(s.z) < 40);
            s.landed = s.landedPad === 1;
          }
          const x = s.x - s.z * .16, y = 383 - s.h + s.z * .16;
          const bank = tilt * 11 + roll * 4;
          const angle = -Math.cos(s.heading);
          const across = clamp((Math.abs(angle) - .08) * 2.5);
          set(airframe, { transform: `translate(${x} ${y}) rotate(${bank}) scale(${angle} 1)`, opacity: across });
          set(frontView, { transform: `translate(${x} ${y}) rotate(${bank})`, opacity: 1 - across });
          const toward = Math.sin(s.heading) > 0;
          set(windshield, { opacity: +toward }); set(tailView, { opacity: +!toward });
          set(rotor, { transform: `translate(${x - 11 * angle} ${y - 104}) rotate(${bank})` });
          set(shadow, { cx: x, cy: 428 + s.z * .16, rx: 88 - s.h * .11, opacity: .24 - s.h * .00066 });
          // Governed main rotor speed. Collective changes blade pitch, represented by the blade chord.
          spin = (spin + 18 * dt) % (Math.PI * 2);
          blades.forEach((blade, i) => {
            const a = (st.reduceMotion ? .42 : spin) + i * Math.PI;
            const ex = 143 * Math.cos(a), ey = (14 + roll * 7) * Math.sin(a) + ex * tilt * .075;
            const chord = 3 + s.lift * 9;
            set(blade, { d: `M0 -2 L${ex * .91} ${ey - chord} L${ex} ${ey - chord * .3} L${ex * .98} ${ey + chord * .45} L0 2Z` });
          });
          set(tailBlades, { transform: `rotate(${st.reduceMotion ? 37 : spin * 167})`, "stroke-width": 4 + Math.abs(s.pedal - .5) * 5 });
          gusts.forEach((gust, i) => {
            const length = (i - 2) * 32, startX = x + length, startY = y - 61;
            set(gust, { d: `M${startX} ${startY} Q${startX - tilt * 32} ${Math.min(startY + 68, 410)} ${startX + length * .50 - tilt * 64} ${Math.min(startY + 138, 426 + s.z * .16)}`, opacity: s.lift * .40, "stroke-dashoffset": -spin * 4 });
          });
          set(marker, { transform: `translate(${14 + (s.x - 150) / 720 * 174} ${70 + s.z * .42}) rotate(${s.heading * 180 / Math.PI})` });
          st.status(s.h > 1 ? "In the air. Let go of the stick to slow down." : s.landed ? "You landed on the meadow pad!" :
            s.landedPad === 0 ? "You landed on the start pad." : "Skids on the ground. Raise Lift to take off.");
          Object.assign(st.sig, { ...s, rotorSpeed: 18, tilt, roll });
        }
      };
    }
  };
})(window.MECH_KIT);
