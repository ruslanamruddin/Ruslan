// <recog-demo>: the RecognEyes tile thumbnail. What the glasses do, drawn: someone comes into view, the camera
// locks onto their face, and the earpiece says who they are. The third person isn't someone you've added, so it
// says so. The people are drawn without faces on purpose and are made up (no real people or photos).
(() => {
  document.head.append(Object.assign(document.createElement("style"), { textContent: `
  recog-demo { display: block; container-type: inline-size; }
  .rd { position: relative; aspect-ratio: 16 / 10; overflow: hidden; background: #e8ebf1; font-size: 2.05cqw; }
  .rd svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
  .rd-p { opacity: 0; translate: 0 3%; transition: opacity .5s, translate .7s cubic-bezier(0.22, 1, 0.36, 1); }
  .rd-p.on { opacity: 1; translate: 0 0; }
  .rd-lock { transform-box: fill-box; transform-origin: center; scale: 1.8; opacity: 0; transition: scale .7s cubic-bezier(0.22, 1, 0.36, 1), opacity .3s; }
  .rd[data-s="1"] .rd-lock, .rd[data-s="2"] .rd-lock { scale: 1; opacity: 1; }
  .rd[data-new] .rd-lock { stroke-dasharray: 5 6; }
  .rd-say { position: absolute; left: 50%; bottom: 7%; translate: -50% 40%; opacity: 0; transition: opacity .35s, translate .5s cubic-bezier(0.22, 1, 0.36, 1); display: flex; align-items: center; gap: .7em; white-space: nowrap; background: #18181a; color: #fff; border-radius: 99em; padding: .62em 1.15em .62em .95em; font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif; font-size: 1.12em; font-weight: 500; box-shadow: 0 .5em 1.6em rgba(20,25,40,.22); }
  .rd[data-s="2"] .rd-say { opacity: 1; translate: -50% 0; }
  .rd-say small { font-size: .86em; font-weight: 400; opacity: .62; }
  .rd-wave { display: flex; align-items: center; gap: .2em; height: 1.1em; }
  .rd-wave i { width: .2em; height: 100%; border-radius: 1em; background: #fff; animation: rd-wave .9s ease-in-out infinite alternate; }
  .rd-wave i:nth-child(2) { animation-delay: -.3s; } .rd-wave i:nth-child(3) { animation-delay: -.6s; }
  @keyframes rd-wave { from { scale: 1 .3; } to { scale: 1 1; } }
  @media (prefers-reduced-motion: reduce) { .rd-wave i { animation: none; } }` }));
  // hair, skin, top, then how the hair is cut
  const PEOPLE = [
    { say: "This is Maya", note: "your lab partner", skin: "#e2b28f", top: "#7d93c9", hair: "#3a2a22", cut: "long" },
    { say: "This is Daniel", note: "lives next door", skin: "#b98566", top: "#d98f6a", hair: "#1e1b1a", cut: "short" },
    { say: "Someone new", note: "not in your contacts", skin: "#edc7a8", top: "#8fb39a", hair: "#b0703c", cut: "bun", isNew: true },
  ];
  const person = (p) => `<g class="rd-p">
    ${p.cut === "long" ? `<path d="M123 98a37 37 0 0 1 74 0v52h-74z" fill="${p.hair}"/>` : ""}
    ${p.cut === "bun" ? `<circle cx="160" cy="58" r="15" fill="${p.hair}"/>` : ""}
    <path d="M84 200c0-46 34-60 76-60s76 14 76 60z" fill="${p.top}"/>
    <rect x="149" y="118" width="22" height="28" rx="9" fill="${p.skin}"/>
    <circle cx="160" cy="96" r="31" fill="${p.skin}"/>
    <path d="${p.cut === "short" ? "M128 92a32 32 0 0 1 64 0c-9-11-20-15-32-15s-23 4-32 15z" : "M128 97a32 32 0 0 1 64 0c-6-16-24-22-40-17-11 3-19 8-24 17z"}" fill="${p.hair}"/>
  </g>`;
  customElements.define("recog-demo", class extends HTMLElement {
    connectedCallback() {
      this.setAttribute("role", "img");
      this.setAttribute("aria-label", "People come into view one at a time. The glasses lock onto each face and say who it is: Maya, your lab partner; Daniel, who lives next door; and someone new who isn't in your contacts.");
      this.innerHTML = `<div class="rd" data-s="0"><svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${PEOPLE.map(person).join("")}
        <path class="rd-lock" d="M116 66V52h14M190 52h14v14M204 126v14h-14M130 140h-14v-14" fill="none" stroke="#18181a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <div class="rd-say"><span class="rd-wave"><i></i><i></i><i></i></span><span class="rd-t"></span><small></small></div></div>`;
      const run = (this._run = {}), st = this.firstElementChild, ps = [...st.querySelectorAll(".rd-p")], t = st.querySelector(".rd-t"), n = st.querySelector("small");
      const show = (i) => { const p = PEOPLE[i]; ps.forEach((g, k) => g.classList.toggle("on", k === i)); t.textContent = p.say; n.textContent = p.note; st.toggleAttribute("data-new", !!p.isNew); };
      let seen = true;
      (this._io = new IntersectionObserver((es) => (seen = es[es.length - 1].isIntersecting))).observe(this);
      const wait = async (ms) => { for (let x = 0; x < ms || !seen || document.hidden; x += 50) { await new Promise((r) => setTimeout(r, 50)); if (this._run !== run) throw 0; } };
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { show(0); st.dataset.s = 2; return; }
      (async () => {
        for (let i = 0; ; i = (i + 1) % PEOPLE.length) {
          st.dataset.s = 0; await wait(350); show(i); await wait(900);
          st.dataset.s = 1; await wait(900);
          st.dataset.s = 2; await wait(2600);
          st.dataset.s = 0; ps[i].classList.remove("on"); await wait(350);
        }
      })().catch(() => {});
    }
    disconnectedCallback() { this._run = null; this._io?.disconnect(); }
  });
})();
