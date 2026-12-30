(({ workshop, approach }) => {
  const W = 1000, H = 520;
  window.MECHANISMS["pump-and-spray"] = {
    title: "From tank to hose",
    folio: 144,
    art: { w: W, h: H, alt: "A cutaway fire engine with a water tank and spinning pump, connected to a hose pointed toward a small wood fire." },
    intro: "The engine turns a pump. The pump pushes water from the tank through a hose and out of its nozzle. Try the pump, open the valve and reach the wood fire.",
    steps: [
      { name: "Into the middle.", text: "Water from the tank enters the centre of a spinning wheel called an impeller." },
      { name: "Out to the edge.", text: "The wheel sends water out to the rim. The curved pump case gathers it, ready to send it into the hose." },
      { name: "Open the valve.", text: "Water can leave only when the valve is open. Turn up the pump to reach farther, and aim at the wood to cool it." }
    ],
    know: "A fire engine can get more water from a hydrant after using the water it carried in its tank.",
    caption: "Start the pump. Open the valve. Move Aim until the blue stream lands on the wood.",
    control: { kind: "panel", items: [
      { kind: "range", id: "power", label: "Pump speed", min: "Slow", max: "Fast", value: 65 },
      { kind: "range", id: "aim", label: "Aim the hose", min: "Lower", max: "Higher", value: 34 },
      { id: "pump", label: "Start pump", onLabel: "Stop pump" },
      { id: "valve", label: "Open valve", onLabel: "Close valve" },
      { id: "refill", label: "Refill tank" }, { id: "reset", label: "Reset" }
    ] },
    setup(st) {
      const { scene, set, palette: p, fill, g, line, shape, rect, circle, ellipse, label, ground, step } = workshop(st);
      ground(427, "#cbbfac");
      ellipse(scene, 283, 439, 208, 21, "#736858", { opacity: .20 });
      const engine = g();
      shape(engine, "M70 244 L360 244 L369 217 L438 213 Q463 213 473 249 L494 275 L503 349 L488 374 L76 374Z", fill.clay);
      shape(engine, "M70 244 L359 244 L366 223 L442 217 Q458 222 467 242 L359 254 L70 254Z", "#e8c999");
      shape(engine, "M382 237 L433 230 Q450 231 459 254 L471 281 L382 281Z", p.glass);
      line(engine, 427, 236, 427, 280, p.ink, 3);
      line(engine, 380, 303, 470, 303, "#f6ddad", 5);
      rect(engine, 480, 314, 18, 19, "#fae3aa", { rx: 4 });
      rect(engine, 471, 352, 31, 14, "#a4a295", { rx: 3 });
      for (const x of [141, 424]) {
        circle(engine, x, 376, 44, "#4e4c44");
        circle(engine, x, 376, 26, "#a3a296");
        circle(engine, x, 376, 10, p.paper);
        for (let i = 0; i < 6; i++) circle(engine, x + Math.cos(i * Math.PI / 3) * 17, 376 + Math.sin(i * Math.PI / 3) * 17, 2.8, p.ink);
      }
      rect(engine, 96, 263, 249, 87, "#efddbd", { rx: 10 });
      rect(engine, 111, 273, 118, 66, "#d8e6e1", { rx: 5, stroke: "#5c7979" });
      const tank = rect(engine, 114, 281, 112, 55, fill.water, { rx: 2, stroke: "none" });
      label(scene, 166, 190, "Water tank", { "text-anchor": "middle" });
      line(scene, 166, 198, 166, 260, "#746246", 2, { "stroke-dasharray": "4 4" });
      label(scene, 287, 146, "Pump", { "text-anchor": "middle" });
      line(scene, 287, 154, 298, 238, "#746246", 2, { "stroke-dasharray": "4 4" });
      const intake = "M224 321 L246 321 L246 303 L295 303";
      const outlet = "M296 273 L328 273 Q344 273 350 290 L350 318 L365 318 L365 382 C365 429 457 446 502 413 Q521 398 522 368";
      for (const d of [intake, outlet]) {
        shape(scene, d, "none", { "stroke-width": 15, stroke: "#5d4b37" });
        shape(scene, d, "none", { "stroke-width": 10, stroke: "#cfad73" });
      }
      const flowIntake = shape(scene, intake, "none", { "stroke-width": 5, stroke: "#78c5d9", "stroke-dasharray": "8 6", opacity: 0 });
      const flowOutlet = shape(scene, outlet, "none", { "stroke-width": 5, stroke: "#78c5d9", "stroke-dasharray": "8 6", opacity: 0 });
      shape(scene, "M266 311 Q260 267 298 269 Q332 271 333 304 Q332 329 307 335 Q274 341 266 311Z", "#a6bab2");
      const impeller = g(scene);
      for (let i = 0; i < 5; i++) shape(impeller, "M4 -2 Q15 -6 21 -17 L25 -12 Q17 1 4 5Z", "#568891", { transform: `rotate(${i * 72})`, "stroke-width": 1.4 });
      circle(scene, 297, 303, 7, "#d3e6e3", { "stroke-width": 2 });
      const rimFlow = shape(scene, "M299 302 Q278 300 281 286 Q293 273 319 279", "none", { stroke: "#79cedd", "stroke-width": 4, opacity: 0 });
      const wheel = g(scene, { transform: "translate(350 318)" });
      circle(wheel, 0, 0, 13, "#e1ba76", { "stroke-width": 2 });
      const gate = line(wheel, -8, 0, 8, 0, p.clay, 4);
      label(scene, 410, 459, "Hose", { class: "wk-note", "text-anchor": "middle" });
      const nozzle = g();
      shape(nozzle, "M-14 -7 L21 -5 L21 6 L-14 8Z", "#a4a39a");
      line(nozzle, 13, -5, 13, 5, p.ink, 2);
      const fireX = 818, groundY = 433;
      ellipse(scene, fireX, groundY + 9, 93, 18, "#aa987d", { opacity: .24 });
      shape(scene, "M730 419 L902 419 L885 446 L750 446Z", "#777d71");
      for (const [x, y, angle] of [[782, 422, -11], [829, 423, 16], [855, 425, -12]]) {
        rect(scene, x - 27, y - 6, 62, 12, "#95613e", { rx: 6, transform: `rotate(${angle} ${x} ${y})` });
      }
      const flame = g(), ember = ellipse(scene, fireX, 423, 63, 10, "#c85b34", { opacity: .55 });
      shape(flame, "M-59 0 Q-76 -34 -44 -67 Q-45 -44 -25 -52 Q-21 -81 -5 -114 Q-4 -80 18 -61 Q28 -77 28 -96 Q61 -60 49 -41 Q65 -48 66 -62 Q89 -21 58 0Z", "#d67442", { stroke: "#aa4a36", opacity: .91 });
      shape(flame, "M-32 0 Q-45 -22 -23 -40 Q-21 -23 -10 -32 L5 -66 Q12 -43 26 -39 Q46 -23 31 0Z", "#e9b55d", { stroke: "none" });
      const steam = Array.from({ length: 5 }, (_, i) => ellipse(scene, fireX - 36 + i * 18, 384, 8 + i * 2, 6, "#cadad1", { opacity: 0 }));
      const jet = g(), droplets = Array.from({ length: 72 }, () => ({ node: ellipse(jet, 0, 0, 4, 3, "#669fb9", { opacity: 0 }), active: false }));
      const start = () => ({ pump: false, valve: false, aim: .34, power: .65, spin: 0, water: 1, heat: 1, spray: 0, wet: 0, time: 0 });
      let s = start(), spinAngle = 0, buffer = 0, dropIndex = 0;
      return {
        step: step([[{ cx: 205, cy: 304, rx: 114, ry: 75 }], [{ cx: 297, cy: 302, rx: 63, ry: 64 }], [{ cx: 666, cy: 358, rx: 254, ry: 120 }]]),
        control(c) {
          if (c.reset) { s = start(); buffer = 0; droplets.forEach(drop => { drop.active = false; }); }
          if (c.refill) s.water = 1;
          for (const key of ["pump", "valve", "aim", "power"]) if (c[key] != null) s[key] = c[key];
        },
        tick(dt) {
          s.time += dt;
          const angle = .09 - s.aim * .77, nx = 522, ny = 368;
          const speedTarget = s.pump ? .48 + s.power * .52 : 0;
          s.spin = approach(s.spin, speedTarget, 3.2, dt);
          s.spray = s.valve && s.water > 0 && s.spin > .23 ? s.spin : 0;
          const consumption = Math.min(s.water, dt * s.spray * .048);
          s.water -= consumption;
          s.wet = Math.max(0, s.wet - dt);
          buffer += consumption / .00152;
          while (buffer >= 1) {
            buffer--;
            const d = droplets[dropIndex++ % droplets.length], speed = 180 + s.spin * 408;
            Object.assign(d, { active: true, x: nx + 21 * Math.cos(angle), y: ny + 21 * Math.sin(angle), vx: speed * Math.cos(angle), vy: speed * Math.sin(angle) });
          }
          for (const d of droplets) {
            if (d.active) {
              const x0 = d.x, y0 = d.y;
              d.x += d.vx * dt; d.y += d.vy * dt + 235 * dt * dt; d.vy += 470 * dt;
              const entry = Math.max(x0, fireX - 29), exit = Math.min(d.x, fireX + 34);
              const from = y0 + (d.y - y0) * (entry - x0) / (d.x - x0);
              const to = y0 + (d.y - y0) * (exit - x0) / (d.x - x0);
              if (entry <= exit && Math.max(from, to) >= 411 && Math.min(from, to) <= groundY) {
                s.heat = Math.max(0, s.heat - .017); s.wet = .35; d.active = false;
              } else if (d.x > W || d.y > groundY + 10) d.active = false;
            }
            set(d.node, { cx: d.active ? d.x : 0, cy: d.active ? d.y : 0, rx: d.active ? 4.8 + d.vx * .013 : 4, opacity: d.active ? .85 : 0 });
          }
          spinAngle = (spinAngle + s.spin * dt * 790) % 360;
          set(nozzle, { transform: `translate(${nx} ${ny}) rotate(${angle * 180 / Math.PI})` });
          set(impeller, { transform: `translate(297 303) rotate(${spinAngle})` });
          set(tank, { y: 336 - 55 * s.water, height: 55 * s.water });
          set(gate, { transform: `rotate(${s.valve ? 90 : 0})` });
          for (const node of [flowIntake, flowOutlet]) set(node, { opacity: s.spray ? .88 : 0, "stroke-dashoffset": -s.time * s.spray * 65 });
          set(rimFlow, { opacity: s.spray * .90 });
          const flicker = st.reduceMotion ? 1 : .94 + .06 * Math.sin(s.time * 14);
          set(flame, { transform: `translate(${fireX} 420) scale(${.54 + s.heat * .46} ${s.heat * flicker})`, opacity: s.heat > 0 ? 1 : 0 });
          set(ember, { opacity: s.heat * .55 });
          steam.forEach((v, i) => set(v, { cy: 410 - ((s.time * 42 + i * 7) % 44), opacity: s.wet * (.75 - i * .07) }));
          const speed = 180 + s.spin * 408;
          const travel = (fireX - nx) / (speed * Math.cos(angle));
          const heightAtWood = ny + speed * Math.sin(angle) * travel + 235 * travel ** 2;
          st.status(!s.heat ? "Fire out. The water cooled the wood." : !s.pump ? "Start the pump to spin the impeller." :
            !s.valve ? "The pump is spinning. Open the valve to let water out." : s.water < .001 ? "The tank is empty. Refill it to keep spraying." :
              s.wet ? "Water is cooling the wood." : s.spin < speedTarget - .09 ? "The pump is speeding up." :
                heightAtWood < 400 ? "The water is going over the wood. Aim a little lower." :
                  heightAtWood > 439 ? "The water is falling short. Aim higher or speed up the pump." : "Aim the stream at the wood below the flames.");
          Object.assign(st.sig, { ...s });
        }
      };
    }
  };
})(window.MECH_KIT);
