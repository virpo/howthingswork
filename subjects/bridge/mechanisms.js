(({ workshop }) => {
  const W = 1000, H = 520, middle = 500, road = 261, length = 110;
  window.MECHANISMS["build-a-bridge"] = {
    title: "Build a bridge across the river",
    folio: 150,
    art: { w: W, h: H, alt: "A cable-stayed bridge built in pairs of deck pieces over a river. A test truck shows where its weight goes." },
    intro: "Start with a tower. Add pieces of road to both sides, stretching steel cables from the tower to hold them up. Then send a truck across.",
    steps: [
      { name: "Start underground.", text: "A deep foundation spreads the tower's push into the ground below the water." },
      { name: "Build out both ways.", text: "A crane lifts a deck piece to either side. The stays pull up on the new pieces and down on the tower." },
      { name: "Follow the weight.", text: "The truck pushes on the deck. Near the middle, its load travels mainly through stays and tower. Near the banks, the end supports share it." }
    ],
    know: "Keeping the two sides close to the same weight while building helps keep the tower from bending too far to one side.",
    caption: "Place the tower, then alternate deck pairs and stays. Send the test truck when both banks are connected.",
    control: { kind: "panel", items: [
      { id: "support", label: "Build supports" }, { id: "deck", label: "Lift a deck pair" }, { id: "stays", label: "Fit cable stays" },
      { id: "truck", label: "Send test truck" }, { id: "reset", label: "Reset" }
    ] },
    setup(st) {
      const { scene, set, palette: p, fill, g, line, shape, rect, circle, ellipse, label, step } = workshop(st);
      shape(scene, "M50 335 Q203 319 351 355 Q524 374 653 344 Q784 325 950 337 L956 443 Q804 478 551 474 Q265 483 50 442 Z", fill.water, { stroke: "none", opacity: .73 });
      shape(scene, "M51 441 Q169 434 273 452 Q442 480 673 457 Q822 438 955 447 L955 489 L51 489Z", fill.sand, { stroke: "none" });
      shape(scene, "M33 251 L174 251 Q176 289 209 314 Q236 354 211 398 Q186 457 51 438L33 411Z", "#a7af8c", { stroke: "none" });
      shape(scene, "M967 251 L826 251 Q823 289 793 314 Q761 357 790 401 Q817 457 949 438L967 411Z", "#a7af8c", { stroke: "none" });
      shape(scene, "M37 249 L174 249 L174 272 L39 272Z M961 249 L826 249 L826 272 L961 272Z", "#8e8d80");
      for (let i = 0; i < 21; i++) {
        const x = 225 + i * 27, y = 357 + (i * 43 % 64);
        shape(scene, `M${x} ${y} q13 -5 26 0`, "none", { stroke: "#f6edd5", "stroke-width": 2.5, opacity: .65 });
      }
      label(scene, 500, 504, "Riverbed", { class: "wk-note", "text-anchor": "middle" });
      const shadow = g(scene, { opacity: .26 });
      line(shadow, 171, road, 829, road, p.ink, 3, { "stroke-dasharray": "9 9" });
      line(shadow, middle, 109, middle, 458, p.ink, 3, { "stroke-dasharray": "9 9" });
      const foundations = g();
      for (const x of [165, 835]) shape(foundations, `M${x - 13} 252 h26 v104 h-26Z`, "#c2bbab");
      shape(foundations, "M458 420 L542 420 L552 457 L447 457Z", "#c4b8a1");
      for (const x of [467, 489, 513, 534]) rect(foundations, x - 5, 457, 10, 28, "#af9f87", { "stroke-width": 2 });
      const tower = g();
      shape(tower, "M475 420 L486 111 L514 111 L525 420Z", "#d2c9b0");
      shape(tower, "M500 118 L514 111 L525 420 L504 420Z", "#ab9f8c", { stroke: "none" });
      shape(tower, "M469 106 L480 89 L518 89 L531 105 L526 117 L474 117Z", "#9ba6a0");
      line(tower, 478, 106, 525, 106, "#dae0d2", 4);
      const pair = Array.from({ length: 3 }, (_, i) => {
        const group = g(), ropes = g();
        const sides = [-1, 1];
        for (const dir of sides) {
          const to = middle + length * (i + 1) * dir, inner = middle + length * i * dir;
          const a = Math.min(inner, to), b = Math.max(inner, to);
          shape(group, `M${a} ${road - 9} L${b} ${road - 9} L${b} ${road + 14} L${a} ${road + 14}Z`, i % 2 ? "#9ea095" : "#b0ab9a");
          line(group, a, road - 10, b, road - 10, "#e7dcb0", 3);
          for (let j = 0; j < 5; j++) line(group, a + 15 + j * 20, road - 10, a + 15 + j * 20, road - 21, "#858576", 2.5);
          line(group, a + 3, road - 22, b - 3, road - 22, "#858576", 2.5);
          const top = 174 - i * 24, bottom = to - dir * 15;
          const rope = line(ropes, middle + dir * 12, top, bottom, road - 14, "#647c83", 4);
          rope.dataset.side = dir;
          circle(ropes, bottom, road - 13, 5, "#a9b5b1", { "stroke-width": 2 });
        }
        return { group, ropes };
      });
      const truck = g();
      rect(truck, -39, -35, 46, 28, fill.clay, { rx: 2, "stroke-width": 2 });
      shape(truck, "M7 -28 L28 -28 L39 -14 L39 -6 L7 -6Z", fill.brass, { "stroke-width": 2 });
      shape(truck, "M17 -24 L26 -24 L33 -15 L17 -15Z", p.glass, { "stroke-width": 1.5 });
      for (const x of [-25, 27]) circle(truck, x, -7, 7, p.ink, { stroke: "#d5c7aa", "stroke-width": 1.5 });
      const forces = g();
      const arrows = [165, middle, 835].map((x, i) => {
        const y = i === 1 ? 314 : 289;
        return shape(forces, `M${x} ${y} v74 m-11 -13 l11 14 11 -14`, "none", { stroke: p.clay, "stroke-width": 6, opacity: 0 });
      });
      const start = () => ({ support: false, deck: 0, stays: 0, x: 91, running: false, checked: false, lift: 0, build: 0 });
      let s = start(), note = "";
      return {
        step: step([[{ cx: 500, cy: 379, rx: 122, ry: 126 }], [{ cx: 500, cy: 219, rx: 345, ry: 113 }], [{ cx: 500, cy: 268, rx: 393, ry: 125 }]]),
        control(c) {
          if (c.reset) { s = start(); note = ""; }
          if (c.support) {
            if (!s.support) { s.support = true; s.build = 1; }
            note = "";
          }
          if (c.deck) {
            if (!s.support) note = "Build the supports first.";
            else if (s.build > 0) note = "Wait for the tower to settle.";
            else if (s.deck > s.stays) note = "Fit stays to the last deck pair first.";
            else if (s.deck < 3) { s.deck++; s.lift = 1; note = ""; }
          }
          if (c.stays) {
            if (s.lift > 0) note = "Wait for the deck pieces to meet.";
            else if (s.deck > s.stays) { s.stays++; note = ""; }
            else if (s.stays < 3) note = "Lift the next deck pair before fitting its cables.";
          }
          if (c.truck) {
            if (s.stays === 3 && !s.running) { s.running = true; s.checked = false; s.x = 91; note = ""; }
            else if (s.stays < 3) note = "The truck waits for all three pairs of stays.";
          }
        },
        tick(dt) {
          const oldLift = s.lift, oldBuild = s.build;
          s.lift = Math.max(0, s.lift - dt * 1.8); s.build = Math.max(0, s.build - dt * 1.3);
          if ((oldLift && !s.lift) || (oldBuild && !s.build)) note = "";
          set(foundations, { opacity: s.support ? 1 - s.build * .4 : 0 });
          set(tower, { opacity: s.support ? 1 - s.build : 0, transform: `translate(0 ${s.build * 128})` });
          const reactions = [0, 0, 0];
          if (s.running) {
            s.x = Math.min(912, s.x + 168 * dt);
            if (s.x >= 912) { s.running = false; s.checked = true; }
            if (s.x >= 170 && s.x <= 830) {
              const side = s.x < middle ? 0 : 2;
              reactions[1] = 1 - Math.abs(s.x - middle) / 330;
              reactions[side] = 1 - reactions[1];
            }
          }
          pair.forEach(({ group, ropes }, i) => {
            const latest = i === s.deck - 1;
            set(group, { opacity: i < s.deck ? 1 : 0, transform: `translate(0 ${latest ? -106 * s.lift : 0})` });
            set(ropes, { opacity: i < s.stays ? 1 : 0 });
            for (const cable of ropes.querySelectorAll("line")) {
              const traffic = reactions[1] * Math.max(0, 1 - Math.abs(s.x - (middle + (i + .52) * length * +cable.dataset.side)) / 162);
              set(cable, { stroke: traffic > .16 ? "#aa583f" : "#647c83", "stroke-width": 4 + 5 * traffic });
            }
          });
          set(truck, { transform: `translate(${s.x} ${road - (s.x > 170 && s.x < 830 ? 9 : 12)})` });
          arrows.forEach((arrow, i) => set(arrow, { opacity: s.support ? .16 + reactions[i] * .8 : 0 }));
          st.status(note || (s.running ? "Follow the red arrows at the tower and the banks." : s.checked ? "The truck crossed! You can send it again." : !s.support ? "Start with the foundation and tower." : s.stays === 3 ? "The bridge is connected. Send the test truck!" : s.deck > s.stays ? "Fit cables to support the new deck pieces." : "Lift a pair of deck pieces."));
          Object.assign(st.sig, { ...s, reactions });
        }
      };
    }
  };
})(window.MECH_KIT);
