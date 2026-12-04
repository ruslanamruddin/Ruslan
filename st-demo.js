// <st-demo>: the SlideTrainer logo opens into a 15-second drawn demo of the app (add images, say what to
// measure, check the outlines, results). Used as the project tile's thumbnail and at the top of its page.
// Self-contained: it brings its own styles, starts when placed on the page and stops when removed.
// The graph's numbers are examples, not a study result.
(() => {
  const css = `
  st-demo { display: block; container-type: inline-size; --sd-glide: cubic-bezier(0.22, 1, 0.36, 1); --sd-pink: #c44579; --sd-pinkbg: #fae9ee; --sd-muted: #75757b; --sd-faint: #e4e4e7; }
  .sd { position: relative; aspect-ratio: 16 / 10; overflow: hidden; font-size: 2.05cqw; line-height: 1.3; text-align: left; background: radial-gradient(120% 90% at 50% 0%, #3a1846 0%, #1c0e22 60%); color: #18181a; }
  .sd * { box-sizing: border-box; }
  st-demo .sd img.sd-em { position: absolute; left: 50%; top: 44%; width: 26%; height: auto; translate: -50% -50%; transition: all .9s var(--sd-glide); filter: drop-shadow(0 1em 2.5em rgba(230,80,200,.45)); z-index: 3; }
  .sd-word { position: absolute; left: 0; right: 0; top: 70%; text-align: center; color: #fff; font-weight: 600; font-size: 2em; letter-spacing: -0.02em; transition: opacity .5s, translate .9s var(--sd-glide); }
  .sd-word span { color: #f08bd0; }
  .sd[data-s="0"] .sd-em { animation: sd-in 2.4s ease-in-out; }
  @keyframes sd-in { 0% { scale: .7; opacity: 0; rotate: -8deg; } 45% { scale: 1.04; opacity: 1; rotate: 0deg; } 100% { scale: 1; } }
  st-demo .sd:not([data-s="0"]) img.sd-em { left: 7.2%; top: 9.2%; width: 3.6%; filter: none; }
  .sd:not([data-s="0"]) .sd-word { opacity: 0; translate: 0 1em; }
  .sd-win { position: absolute; left: 4%; right: 4%; top: 4.5%; bottom: -2%; background: #f5f2ef; border-radius: 1em 1em 0 0; box-shadow: 0 2em 5em rgba(0,0,0,.45); translate: 0 108%; transition: translate .9s var(--sd-glide); display: grid; grid-template-rows: auto 1fr; }
  .sd:not([data-s="0"]) .sd-win { translate: 0 0; }
  .sd-bar { height: 3.1em; display: flex; align-items: center; padding-left: 5.6em; font-weight: 600; font-size: .95em; }
  .sd-bar i { font-style: normal; color: var(--sd-muted); font-weight: 400; margin-left: .7em; }
  .sd-body { background: #fff; margin: 0 .8em; border-radius: .7em .7em 0 0; display: grid; grid-template-columns: 34% 1fr; min-height: 0; }
  .sd-steps { margin: 0; padding: 1.6em 0 0 1.4em; display: grid; gap: .5em; align-content: start; }
  .sd-steps div { display: flex; align-items: center; gap: .7em; padding: .65em .7em; border-radius: .6em; color: #a3a0a4; font-weight: 500; font-size: .92em; transition: background .4s, color .4s; }
  .sd-steps b { flex: none; width: 1.7em; height: 1.7em; border-radius: 50%; background: #efedeb; display: grid; place-items: center; font-size: .8em; font-weight: 600; transition: background .4s, color .4s; }
  .sd-steps b::before { content: attr(data-n); }
  .sd-steps .on { background: var(--sd-pinkbg); color: #18181a; }
  .sd-steps .on b { background: var(--sd-pink); color: #fff; }
  .sd-steps .ok { color: #18181a; }
  .sd-steps .ok b { background: #dcefe3; color: #1d7a45; }
  .sd-steps .ok b::before { content: "✓"; }
  .sd-scenes { position: relative; margin: 1.6em 1.4em 0; }
  .sd-sc { position: absolute; inset: 0; opacity: 0; translate: 0 .8em; transition: opacity .4s, translate .5s var(--sd-glide); }
  .sd-h { margin: 0 0 .9em; font-size: 1.05em; font-weight: 600; letter-spacing: -0.01em; }
  .sd[data-s="1"] .sd-sc1, .sd[data-s="2"] .sd-sc2, .sd[data-s="3"] .sd-sc3, .sd[data-s="4"] .sd-sc4 { opacity: 1; translate: 0 0; }
  .sd-drop { border: .12em dashed #cfcbd0; border-radius: .7em; padding: 1em; display: grid; grid-template-columns: repeat(4, 1fr); gap: .6em; }
  .sd-drop span { aspect-ratio: 1; border-radius: .4em; background: url(images/work/st/tissue-before.jpg) 0 0 / 300%; scale: 0; opacity: 0; }
  .sd[data-s="1"] .sd-drop span { scale: 1; opacity: 1; transition: scale .5s var(--sd-glide), opacity .3s; transition-delay: calc(.7s + var(--k) * .11s); }
  .sd-note { margin-top: .9em; font-size: .85em; color: var(--sd-muted); opacity: 0; }
  .sd[data-s="1"] .sd-note { opacity: 1; transition: opacity .4s 1.9s; }
  .sd-pick { display: grid; gap: .6em; }
  .sd-pick div { border: .1em solid var(--sd-faint); border-radius: .7em; padding: .8em 1em; font-size: .92em; }
  .sd-pick small { display: block; color: var(--sd-muted); font-size: .85em; margin-top: .2em; }
  .sd[data-s="2"] .sd-pick .hit { border-color: var(--sd-pink); background: var(--sd-pinkbg); transition: all .3s 1.1s; }
  .sd-cur { position: absolute; width: 1.3em; left: 80%; top: 90%; opacity: 0; z-index: 4; filter: drop-shadow(0 .1em .2em rgba(0,0,0,.4)); }
  .sd[data-s="2"] .sd-cur { left: 55%; top: 34%; opacity: 1; transition: left .9s var(--sd-glide) .2s, top .9s var(--sd-glide) .2s, opacity .2s; }
  .sd-sc3 { display: grid; grid-template-columns: 58% 1fr; gap: 1.1em; align-content: start; }
  .sd-sc3 .sd-h { grid-column: 1 / -1; margin-bottom: 0; }
  .sd-scan { position: relative; overflow: hidden; aspect-ratio: 1; border-radius: .6em; background: #cfcad0; }
  st-demo .sd .sd-scan img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
  st-demo .sd .sd-scan img.after { clip-path: inset(0 100% 0 0); }
  .sd-scan i { position: absolute; top: 0; bottom: 0; left: 0; width: .15em; background: #fff; box-shadow: 0 0 1em .2em rgba(120,150,255,.9); opacity: 0; }
  st-demo .sd .sd-scan.go img.after { clip-path: inset(0 0 0 0); transition: clip-path 2.2s linear; }
  .sd-scan.go i { left: 100%; opacity: 1; transition: left 2.2s linear, opacity .2s; }
  .sd-scan.done i { opacity: 0; transition: opacity .3s; }
  .sd-ask { font-size: .88em; color: var(--sd-muted); display: grid; gap: .7em; align-content: start; }
  .sd-ask u { text-decoration: none; display: inline-block; border: .1em solid var(--sd-faint); border-radius: .5em; padding: .4em .9em; color: #18181a; font-weight: 500; width: max-content; }
  .sd[data-s="3"] .sd-ask u { background: var(--sd-pink); border-color: var(--sd-pink); color: #fff; transition: all .25s 2.8s; }
  .sd-big { font-size: .9em; color: var(--sd-muted); margin: -.4em 0 .4em; }
  .sd-chart { display: block; width: 78%; height: auto; }
  .sd-chart .bar { transform-box: fill-box; transform-origin: bottom; scale: 1 0; }
  .sd-chart .dot, .sd-chart .err, .sd-chart .val { opacity: 0; }
  .sd-chart.go .bar { scale: 1 1; transition: scale .9s var(--sd-glide); }
  .sd-chart.go .bar.b2 { transition-delay: .15s; }
  .sd-chart.go .dot { opacity: 1; transition: opacity .3s .8s; }
  .sd-chart.go .err, .sd-chart.go .val { opacity: 1; transition: opacity .4s 1s; }`;

  const html = `<div class="sd" data-s="0">
    <div class="sd-word">Slide<span>Trainer</span></div>
    <div class="sd-win">
      <div class="sd-bar">SlideTrainer <i>/ CD31 placentas</i></div>
      <div class="sd-body">
        <div class="sd-steps"><div><b data-n="1"></b>Add your images</div><div><b data-n="2"></b>What to measure?</div><div><b data-n="3"></b>Does this look right?</div><div><b data-n="4"></b>Your results</div></div>
        <div class="sd-scenes">
          <div class="sd-sc sd-sc1"><div class="sd-h">Drop your images here</div><div class="sd-drop">${Array.from({ length: 8 }, (_, i) => `<span style="--k:${i};background-position:${(i * 37) % 100}% ${(i * 61) % 100}%"></span>`).join("")}</div><div class="sd-note">12 images · 4 animals · 2 groups</div></div>
          <div class="sd-sc sd-sc2"><div class="sd-h">What do you want to measure?</div><div class="sd-pick"><div class="hit">How much of the tissue is fetal blood space<small>cd31 v1 fits these images</small></div><div>How many are there, and how big<small>Counts and sizes</small></div><div>Teach a new model<small>Outline a few examples</small></div></div></div>
          <div class="sd-sc sd-sc3"><div class="sd-h">Does this look right?</div><div class="sd-scan"><img src="images/work/st/tissue-before.jpg" alt="" /><img class="after" src="images/work/st/tissue-after.jpg" alt="" /><i></i></div><div class="sd-ask">Check the outlines, tile by tile.<u>Good</u></div></div>
          <div class="sd-sc sd-sc4"><div class="sd-h">Your results</div><div class="sd-big">Fetal blood space in tissue, per animal</div>
            <svg class="sd-chart" viewBox="0 0 260 170" aria-hidden="true">
              <line x1="34" y1="140" x2="250" y2="140" stroke="#d9d7da"/><line x1="34" y1="20" x2="34" y2="140" stroke="#d9d7da"/>
              <g font-size="9" fill="#75757b"><text x="28" y="143" text-anchor="end">0</text><text x="28" y="93" text-anchor="end">10</text><text x="28" y="43" text-anchor="end">20</text><text x="92" y="156" text-anchor="middle">Control</text><text x="192" y="156" text-anchor="middle">Treated</text><text x="10" y="80" transform="rotate(-90 10 80)" text-anchor="middle">% of tissue</text></g>
              <rect class="bar" x="62" y="31.5" width="60" height="108.5" rx="4" fill="#3f63dd" opacity=".85"/>
              <rect class="bar b2" x="162" y="49" width="60" height="91" rx="4" fill="#e3a23a" opacity=".9"/>
              <g class="err" stroke="#18181a" stroke-width="1.2" fill="none"><path d="M92 26v11M86 26h12M86 37h12M192 37v24M186 37h12M186 61h12"/></g>
              <g class="dot" fill="#fff" stroke="#18181a" stroke-width="1.2"><circle cx="80" cy="29" r="3"/><circle cx="96" cy="33.5" r="3"/><circle cx="106" cy="30" r="3"/><circle cx="178" cy="62" r="3"/><circle cx="194" cy="35.5" r="3"/><circle cx="206" cy="50" r="3"/></g>
              <g class="val" font-size="10" font-weight="600" fill="#18181a"><text x="92" y="18" text-anchor="middle">21.7</text><text x="192" y="29" text-anchor="middle">18.2</text></g>
            </svg></div>
        </div>
      </div>
    </div>
    <img class="sd-em" src="images/work/st/emblem.png" alt="" />
    <svg class="sd-cur" viewBox="0 0 20 20"><path d="M3 2l13 7-6 1.5L8 17z" fill="#18181a" stroke="#fff" stroke-width="1.2"/></svg>
  </div>`;

  document.head.append(Object.assign(document.createElement("style"), { textContent: css }));

  class StDemo extends HTMLElement {
    connectedCallback() {
      this.setAttribute("role", "img");
      this.setAttribute("aria-label", "SlideTrainer's logo, then a quick run through the app: add images, say what to measure, check the model's outlines on the tissue, and get a graph comparing two groups.");
      this.innerHTML = html;
      const run = (this._run = {}), st = this.firstElementChild, steps = [...st.querySelectorAll(".sd-steps div")], scan = st.querySelector(".sd-scan"), chart = st.querySelector(".sd-chart");
      const set = (s) => { st.dataset.s = s; steps.forEach((el, i) => { el.classList.toggle("on", i + 1 === s); el.classList.toggle("ok", i + 1 < s); }); };
      const replay = (el) => { el.classList.remove("go", "done"); void el.getBoundingClientRect(); el.classList.add("go"); };
      // waits only count while the demo is on screen, so it never plays to nobody
      let seen = true;
      const io = (this._io = new IntersectionObserver((es) => (seen = es[es.length - 1].isIntersecting)));
      io.observe(this);
      const wait = async (ms) => { for (let t = 0; t < ms || !seen || document.hidden; t += 100) { await new Promise((r) => setTimeout(r, 100)); if (this._run !== run) throw 0; } };
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { set(4); chart.classList.add("go"); return; }
      (async () => {
        for (;;) {
          scan.classList.remove("go", "done"); chart.classList.remove("go");
          set(0); await wait(2600);
          set(1); await wait(3200);
          set(2); await wait(2600);
          set(3); await wait(700); replay(scan); await wait(2300); scan.classList.add("done"); await wait(1100);
          set(4); await wait(400); replay(chart); await wait(4600);
        }
      })().catch(() => {});
    }
    disconnectedCallback() { this._run = null; this._io?.disconnect(); }
  }
  customElements.define("st-demo", StDemo);
})();

// <st-compare>: one real slide with a handle to drag. Left of the handle is the slide, right is the same slide
// with the model's outlines. (The plain side is the outlined picture with the outlines erased; swap in the raw
// image when the owner supplies it.)
(() => {
  document.head.append(Object.assign(document.createElement("style"), { textContent: `
  st-compare { display: block; }
  .cmp { position: relative; aspect-ratio: 16 / 10; border-radius: 16px; overflow: hidden; background: #cfcad0; cursor: ew-resize; touch-action: pan-y; user-select: none; -webkit-user-select: none; --x: 50%; }
  st-compare .cmp img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; pointer-events: none; }
  st-compare .cmp img.after { clip-path: inset(0 0 0 var(--x)); }
  .cmp-bar { position: absolute; top: 0; bottom: 0; left: var(--x); width: 2px; margin-left: -1px; background: #fff; box-shadow: 0 0 0 1px rgba(0,0,0,.12); }
  .cmp-knob { position: absolute; top: 50%; left: var(--x); width: 36px; height: 36px; margin: -18px 0 0 -18px; border-radius: 50%; background: #fff; box-shadow: 0 2px 10px rgba(0,0,0,.25); display: grid; place-items: center; font-size: 13px; color: #18181a; }
  .cmp:focus-visible { outline: 2px solid #18181a; outline-offset: 2px; }
  .cmp-tag { position: absolute; top: 12px; padding: 4px 9px; border-radius: 99px; background: rgba(255,255,255,.88); color: #18181a; font-size: 12px; font-weight: 500; }
  .cmp-tag.l { left: 12px; } .cmp-tag.r { right: 12px; }
  .cmp-cap { font-size: 13px; color: var(--muted, #75757b); margin-top: 10px; }` }));
  customElements.define("st-compare", class extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `<div class="cmp" tabindex="0" role="slider" aria-label="Compare the slide with what the model found" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><img src="images/work/st/tissue-before.jpg" alt="A placenta slide under the microscope" /><img class="after" src="images/work/st/tissue-after.jpg" alt="The same slide with the model's outlines drawn over it" /><span class="cmp-bar"></span><span class="cmp-knob">↔</span><span class="cmp-tag l">Your slide</span><span class="cmp-tag r">What the model found</span></div><div class="cmp-cap">Drag to compare. A real slide and a real model trained in the app.</div>`;
      const c = this.firstElementChild; let x = 50;
      const set = (v) => { x = Math.max(4, Math.min(96, v)); c.style.setProperty("--x", x + "%"); c.setAttribute("aria-valuenow", Math.round(x)); };
      const at = (e) => { const r = c.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); };
      c.addEventListener("pointerdown", (e) => { c.setPointerCapture(e.pointerId); at(e); });
      c.addEventListener("pointermove", (e) => { if (c.hasPointerCapture(e.pointerId)) at(e); });
      c.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") set(x - 5); else if (e.key === "ArrowRight") set(x + 5); else return; e.preventDefault(); });
    }
  });
})();
