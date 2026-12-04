// <stain-compare>: real output of the digital staining model. Drag the handle: left is the unstained scan, right
// is the model's digital H&E of exactly the same spot. A switch swaps the right side for the real chemical stain,
// and dots change region. Four "typical" regions picked by the project's own rule (middle score per slide), from
// slides the model never trained on. Images: images/work/stain/setN-{input,model,real}.jpg (CC BY 4.0 source data,
// credit line on the page).
(() => {
  document.head.append(Object.assign(document.createElement("style"), { textContent: `
  stain-compare { display: block; }
  .sc { position: relative; aspect-ratio: 16 / 10; border-radius: 16px; overflow: hidden; background: #d9d6d2; cursor: ew-resize; touch-action: pan-y; user-select: none; -webkit-user-select: none; --x: 50%; }
  .sc:focus-visible { outline: 2px solid #18181a; outline-offset: 2px; }
  stain-compare .sc img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; pointer-events: none; }
  stain-compare .sc img.r { clip-path: inset(0 0 0 var(--x)); transition: opacity .25s; }
  .sc[data-right="model"] img.real, .sc[data-right="real"] img.model { opacity: 0; }
  .sc-bar { position: absolute; top: 0; bottom: 0; left: var(--x); width: 2px; margin-left: -1px; background: #fff; box-shadow: 0 0 0 1px rgba(0,0,0,.14); }
  .sc-knob { position: absolute; top: 50%; left: var(--x); width: 36px; height: 36px; margin: -18px 0 0 -18px; border-radius: 50%; background: #fff; box-shadow: 0 2px 10px rgba(0,0,0,.25); display: grid; place-items: center; font-size: 13px; color: #18181a; }
  .sc-tag { position: absolute; top: 12px; padding: 4px 9px; border-radius: 99px; background: rgba(255,255,255,.9); color: #18181a; font-size: 12px; font-weight: 500; }
  .sc-tag.l { left: 12px; } .sc-tag.r { right: 12px; }
  .sc-row { display: flex; align-items: center; gap: 10px; margin-top: 12px; flex-wrap: wrap; }
  .sc-row button { all: unset; cursor: pointer; font-size: 13px; padding: 5px 11px; border-radius: 99px; color: var(--muted, #75757b); box-shadow: inset 0 0 0 1px var(--faint, #e4e4e7); }
  .sc-row button[aria-pressed="true"] { color: #fff; background: #18181a; box-shadow: none; }
  .sc-row button:focus-visible { outline: 2px solid #18181a; outline-offset: 2px; }
  .sc-row .sp { flex: 1; }
  .sc-row .dot { padding: 5px 9px; }
  .sc-cap { font-size: 13px; color: var(--muted, #75757b); margin-top: 10px; }
  stain-compare .sc-cap a { color: inherit; text-underline-offset: 0.18em; }` }));
  const src = (n, k) => `images/work/stain/set${n}-${k}.jpg`;
  customElements.define("stain-compare", class extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `<div class="sc" data-right="model" tabindex="0" role="slider" aria-label="Compare the unstained scan with the stain" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
          <img class="in" alt="Unstained tissue: grey and brown, hard to read" /><img class="r real" alt="The real chemical H&E stain of the same spot" /><img class="r model" alt="The model's digital H&E stain of the same spot" />
          <span class="sc-bar"></span><span class="sc-knob">↔</span><span class="sc-tag l">Unstained scan</span><span class="sc-tag r"></span></div>
        <div class="sc-row"><button data-r="model" aria-pressed="true">Model's stain</button><button data-r="real" aria-pressed="false">Real stain</button><span class="sp"></span>${[1, 2, 3, 4].map((n) => `<button class="dot" data-n="${n}" aria-pressed="${n === 2}" aria-label="Region ${n}">${n}</button>`).join("")}</div>
        <div class="sc-cap">Drag to compare, and switch to the real chemical stain to judge it yourself. Mouse prostate tissue the model never trained on. Image data: <a href="https://doi.org/10.23729/9ddc2fc5-9bdb-404c-be07-c9c9540a32de" target="_blank" rel="noopener noreferrer">Latonen et al.</a>, CC BY 4.0, cropped.</div>`;
      const c = this.firstElementChild, tag = c.querySelector(".sc-tag.r"), btns = [...this.querySelectorAll("button")]; let x = 50;
      const set = (v) => { x = Math.max(4, Math.min(96, v)); c.style.setProperty("--x", x + "%"); c.setAttribute("aria-valuenow", Math.round(x)); };
      const at = (e) => { const r = c.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); };
      const region = (n) => { c.querySelector(".in").src = src(n, "input"); c.querySelector(".model").src = src(n, "model"); c.querySelector(".real").src = src(n, "real"); btns.forEach((b) => b.dataset.n && b.setAttribute("aria-pressed", b.dataset.n == n)); };
      const right = (k) => { c.dataset.right = k; tag.textContent = k === "model" ? "Digital stain (model)" : "Real chemical stain"; btns.forEach((b) => b.dataset.r && b.setAttribute("aria-pressed", b.dataset.r === k)); };
      region(2); right("model");
      c.addEventListener("pointerdown", (e) => { c.setPointerCapture(e.pointerId); at(e); });
      c.addEventListener("pointermove", (e) => { if (c.hasPointerCapture(e.pointerId)) at(e); });
      c.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") set(x - 5); else if (e.key === "ArrowRight") set(x + 5); else return; e.preventDefault(); });
      this.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.r) right(b.dataset.r); else region(+b.dataset.n); });
    }
  });
})();
