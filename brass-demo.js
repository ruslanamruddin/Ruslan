// <brass-demo>: the Brass logo opens into a drawn 15-second run of the app: a goal with three steps, agents working
// on them, one stopping for a decision, the owner picking an option, everything finishing. Tile thumbnail for the
// "AI-Native Workspace" project. <brass-pick>: a small working copy of the app's option switcher for the project page.
// Both are drawn with pictures of this very site: its sections as the steps, and the three real song-section options from decision D7.
(() => {
  document.head.append(Object.assign(document.createElement("style"), { textContent: `
  brass-demo { display: block; container-type: inline-size; --bg: #0b0b0c; --line: #26262a; --ink2: #ecebe6; --dim: #8b8a86; --brass: #dfb260; --blue: #4a8df6; --green: #58b47c; --g: cubic-bezier(0.22, 1, 0.36, 1); }
  .bd { position: relative; aspect-ratio: 16 / 10; overflow: hidden; background: #060608; color: var(--ink2); font-size: 2.05cqw; line-height: 1.3; text-align: left; }
  .bd * { box-sizing: border-box; }
  brass-demo .bd img.bd-logo { position: absolute; left: 50%; top: 50%; width: 30%; height: auto; translate: -50% -50%; mix-blend-mode: lighten; transition: opacity .5s, scale .9s var(--g); }
  .bd-word { position: absolute; left: 0; right: 0; top: 66%; text-align: center; font-weight: 600; font-size: 2em; letter-spacing: -0.02em; color: var(--brass); transition: opacity .5s; }
  .bd[data-s="0"] .bd-logo { animation: bd-in 2.2s ease-out; }
  @keyframes bd-in { 0% { opacity: 0; scale: .8; } 50% { opacity: 1; scale: 1.03; } 100% { scale: 1; } }
  brass-demo .bd:not([data-s="0"]) img.bd-logo { opacity: 0; scale: 1.5; }
  .bd:not([data-s="0"]) .bd-word { opacity: 0; }
  .bd-app { position: absolute; inset: 0; background: var(--bg); display: grid; grid-template-columns: 27% 1fr; opacity: 0; scale: 1.04; transition: opacity .6s .15s, scale .9s var(--g) .15s; }
  .bd:not([data-s="0"]) .bd-app { opacity: 1; scale: 1; }
  .bd-side { background: #141416; border-right: .08em solid var(--line); padding: 1.3em .9em; display: grid; gap: .25em; align-content: start; font-size: .9em; }
  .bd-side > div { display: flex; align-items: center; gap: .6em; padding: .45em .6em; border-radius: .45em; color: var(--ink2); }
  .bd-side .hd { color: var(--dim); font-size: .85em; margin-top: 1em; padding-bottom: .1em; }
  .bd-side .home { background: #222226; }
  .bd-side u { text-decoration: none; margin-left: auto; background: var(--brass); color: #1a1408; font-weight: 700; font-size: .8em; border-radius: 9em; padding: 0 .55em; opacity: 0; scale: .4; transition: opacity .3s, scale .4s var(--g); }
  .bd[data-s="3"] .bd-side u { opacity: 1; scale: 1; }
  .bd-dot { flex: none; width: .75em; height: .75em; border-radius: 50%; border: .12em solid #55555a; transition: background .3s, border-color .3s; }
  [data-st="work"] > .bd-dot { border-color: var(--blue); border-right-color: transparent; animation: bd-spin .9s linear infinite; }
  [data-st="ask"] > .bd-dot { border-color: var(--brass); background: var(--brass); }
  [data-st="done"] > .bd-dot { border-color: var(--green); background: var(--green); }
  @keyframes bd-spin { to { rotate: 360deg; } }
  .bd-main { position: relative; }
  .bd-web { position: absolute; inset: 0; width: 100%; height: 100%; }
  .bd-web line { stroke: #d9d8d3; stroke-width: 1; stroke-dasharray: 80; stroke-dashoffset: 80; }
  .bd[data-s="1"] .bd-web line, .bd[data-s="2"] .bd-web line, .bd[data-s="3"] .bd-web line, .bd[data-s="4"] .bd-web line { stroke-dashoffset: 0; transition: stroke-dashoffset .7s ease-out calc(.5s + var(--k) * .2s); }
  .bd-goal { position: absolute; left: 50%; top: 52%; width: 23%; aspect-ratio: 1; translate: -50% -50%; border-radius: 50%; background: #ecebe6; color: #111; display: grid; place-items: center; text-align: center; font-weight: 600; font-size: .95em; line-height: 1.15; scale: 0; }
  .bd:not([data-s="0"]) .bd-goal { scale: 1; transition: scale .6s var(--g) .3s; }
  .bd-node { position: absolute; width: 21%; translate: -50% -50%; text-align: center; font-size: .82em; font-weight: 600; opacity: 0; scale: .6; }
  .bd:not([data-s="0"]) .bd-node { opacity: 1; scale: 1; transition: opacity .4s calc(.9s + var(--k) * .2s), scale .5s var(--g) calc(.9s + var(--k) * .2s); }
  .bd-node i { display: block; aspect-ratio: 16 / 11; border-radius: .7em; background: #1d1d21; border: .16em solid #3a3a40; margin-bottom: .45em; position: relative; transition: border-color .3s, box-shadow .3s; }
  brass-demo .bd .bd-node i img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: left top; border-radius: .5em; opacity: 0; transition: opacity .5s; }
  brass-demo .bd .bd-node[data-st="done"] i img { opacity: 1; }
  .bd-node i::after { content: ""; position: absolute; right: -.55em; top: -.55em; width: 1.5em; height: 1.5em; border-radius: 50%; display: grid; place-items: center; font-style: normal; font-size: .9em; font-weight: 700; scale: 0; transition: scale .4s var(--g); }
  .bd-node small { display: block; font-weight: 400; color: var(--dim); min-height: 1.3em; }
  .bd-node[data-st="work"] i { border-color: var(--blue); box-shadow: 0 0 0 .25em rgba(74,141,246,.25); }
  .bd-node[data-st="work"] small::before { content: "An agent is working"; }
  .bd-node[data-st="ask"] i { border-color: var(--brass); border-style: dashed; }
  .bd-node[data-st="ask"] i::after { content: "!"; background: var(--brass); color: #1a1408; scale: 1; }
  .bd-node[data-st="ask"] small::before { content: "Needs you"; color: var(--brass); }
  .bd-node[data-st="done"] i { border-color: #ecebe6; }
  .bd-node[data-st="done"] i::after { content: "✓"; background: #ecebe6; color: #111; scale: 1; }
  .bd-node[data-st="done"] small::before { content: "Done, checked"; }
  .bd-card { position: absolute; right: 3%; bottom: 5%; width: 47%; background: #19191c; border: .1em solid var(--brass); border-radius: .8em; padding: 1em; box-shadow: 0 1.5em 3em rgba(0,0,0,.6); translate: 0 130%; transition: translate .7s var(--g); }
  .bd[data-s="3"] .bd-card { translate: 0 0; }
  .bd-card b { display: block; font-size: .92em; margin-bottom: .7em; }
  .bd-opts { display: grid; grid-template-columns: repeat(3, 1fr); gap: .5em; }
  .bd-opts span { aspect-ratio: 4 / 3; border-radius: .45em; border: .12em solid #3a3a40; background: #f7f7f8 0 0 / cover no-repeat; opacity: .75; }
  .bd[data-s="3"] .bd-opts .hit { border-color: var(--brass); opacity: 1; box-shadow: 0 0 0 .15em rgba(223,178,96,.35); transition: all .25s 2.5s; }
  .bd-cur { position: absolute; width: 1.3em; left: 95%; top: 95%; opacity: 0; z-index: 3; filter: drop-shadow(0 .1em .2em rgba(0,0,0,.6)); }
  .bd[data-s="3"] .bd-cur { left: 89%; top: 82%; opacity: 1; transition: left 1s var(--g) 1.3s, top 1s var(--g) 1.3s, opacity .2s 1.1s; }
  .bd-foot { position: absolute; left: 0; right: 0; bottom: 5%; text-align: center; font-size: .9em; color: var(--dim); opacity: 0; }
  .bd[data-s="4"] .bd-foot { opacity: 1; transition: opacity .5s 1.6s; }
  .bd-foot em { font-style: normal; color: var(--green); }

  brass-pick { display: block; }
  .bp { border-radius: 16px; background: #0f0f11; color: #ecebe6; padding: 18px; font-size: 14px; line-height: 1.4; }
  .bp * { box-sizing: border-box; }
  .bp-q { display: flex; gap: 10px; align-items: baseline; margin-bottom: 14px; }
  .bp-q span { color: #dfb260; font-size: 12px; font-weight: 600; border: 1px solid #dfb260; border-radius: 99px; padding: 1px 8px; flex: none; }
  .bp-tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
  .bp button { all: unset; cursor: pointer; padding: 6px 12px; border-radius: 8px; font-size: 13px; font-weight: 500; color: #8b8a86; border: 1px solid #2a2a2f; }
  .bp button:focus-visible { outline: 2px solid #ecebe6; outline-offset: 2px; }
  .bp-tabs button[aria-selected="true"] { color: #ecebe6; background: #222226; border-color: #45454c; }
  .bp-view { background: #f7f7f8; border-radius: 10px; aspect-ratio: 780 / 290; overflow: hidden; position: relative; }
  brass-pick .bp .bp-view img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: none; }
  .bp[data-o="tracklist"] .v-tracklist, .bp[data-o="sleeves"] .v-sleeves, .bp[data-o="record"] .v-record { display: block !important; }
  .bp-foot { display: flex; align-items: center; gap: 12px; margin-top: 12px; min-height: 34px; }
  .bp-foot .go { background: #dfb260; color: #1a1408; border-color: #dfb260; font-weight: 600; }
  .bp-foot p { margin: 0; font-size: 13px; color: #8b8a86; max-width: none; line-height: 1.4; }
  .bp-foot p b { color: #58b47c; font-weight: 600; }
  .bp-cap { font-size: 13px; color: var(--muted, #75757b); margin-top: 10px; }` }));

  const NODES = [["Project tiles", 22, 22, "projects"], ["Camera roll", 80, 30, "photos"], ["Song section", 27, 82, "songs"]];
  const html = `<div class="bd" data-s="0">
    <img class="bd-logo" src="images/work/brass/logo.png" alt="" />
    <div class="bd-app">
      <div class="bd-side"><div>Needs you <u>1</u></div><div class="home">Home</div><div>Map</div><div class="hd">Portfolio</div>${NODES.map((n) => `<div class="bd-row"><span class="bd-dot"></span>${n[0]}</div>`).join("")}</div>
      <div class="bd-main">
        <svg class="bd-web" viewBox="0 0 100 100" preserveAspectRatio="none">${NODES.map((n, i) => `<line style="--k:${i}" x1="50" y1="52" x2="${n[1]}" y2="${n[2] - 6}" vector-effect="non-scaling-stroke"/>`).join("")}</svg>
        <div class="bd-goal">My<br>website</div>
        ${NODES.map((n, i) => `<div class="bd-node" style="--k:${i};left:${n[1]}%;top:${n[2]}%"><i><img src="images/work/brass/n-${n[3]}.jpg" alt="" /></i>${n[0]}<small></small></div>`).join("")}
        <div class="bd-card"><b>Three ideas for the song section. Which one?</b><div class="bd-opts"><span style="background-image:url(images/work/brass/opt-tracklist.jpg)"></span><span style="background-image:url(images/work/brass/opt-sleeves.jpg)"></span><span class="hit" style="background-image:url(images/work/brass/opt-record.jpg)"></span></div></div>
        <div class="bd-foot"><em>3 done</em> · 0 need you</div>
      </div>
    </div>
    <svg class="bd-cur" viewBox="0 0 20 20"><path d="M3 2l13 7-6 1.5L8 17z" fill="#fff" stroke="#111" stroke-width="1.2"/></svg>
  </div>`;

  customElements.define("brass-demo", class extends HTMLElement {
    connectedCallback() {
      this.setAttribute("role", "img");
      this.setAttribute("aria-label", "The Brass logo, then a quick run of the app: a goal with three steps, agents working on them, one stopping to ask which of three options to use, and all three finishing.");
      this.innerHTML = html;
      const run = (this._run = {}), st = this.firstElementChild, nodes = [...st.querySelectorAll(".bd-node")], rows = [...st.querySelectorAll(".bd-row")];
      const mark = (i, v) => { nodes[i].dataset.st = rows[i].dataset.st = v; };
      const all = (v) => NODES.forEach((_, i) => mark(i, v));
      let seen = true;
      (this._io = new IntersectionObserver((es) => (seen = es[es.length - 1].isIntersecting))).observe(this);
      const wait = async (ms) => { for (let t = 0; t < ms || !seen || document.hidden; t += 100) { await new Promise((r) => setTimeout(r, 100)); if (this._run !== run) throw 0; } };
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { st.dataset.s = 4; all("done"); return; }
      (async () => {
        for (;;) {
          all("idle"); st.dataset.s = 0; await wait(2400);
          st.dataset.s = 1; await wait(2400);
          st.dataset.s = 2; all("work"); await wait(1800); mark(0, "done"); await wait(1200);
          st.dataset.s = 3; mark(2, "ask"); await wait(3600);
          st.dataset.s = 4; mark(2, "work"); await wait(1100); mark(2, "done"); await wait(500); mark(1, "done"); await wait(3600);
        }
      })().catch(() => {});
    }
    disconnectedCallback() { this._run = null; this._io?.disconnect(); }
  });

  const OPTS = [["tracklist", "Tracklist"], ["sleeves", "Album covers"], ["record", "Record player"]];
  customElements.define("brass-pick", class extends HTMLElement {
    connectedCallback() {
      this.innerHTML = `<div class="bp" data-o="tracklist"><div class="bp-q"><span>Needs you</span>Three ways to give song recommendations their own section. Which one?</div>
        <div class="bp-tabs" role="tablist">${OPTS.map((o, i) => `<button role="tab" data-o="${o[0]}" aria-selected="${!i}">${o[1]}</button>`).join("")}</div>
        <div class="bp-view">${OPTS.map((o) => `<img class="v-${o[0]}" src="images/work/brass/opt-${o[0]}.jpg" alt="The song section as a ${o[1].toLowerCase()}" />`).join("")}</div>
        <div class="bp-foot"></div></div><div class="bp-cap">Try it. These are three real versions an agent built for this site's song section. When a choice comes down to taste, it builds a few and waits for me to pick.</div>`;
      const bp = this.firstElementChild, foot = bp.querySelector(".bp-foot"), tabs = [...bp.querySelectorAll("[role=tab]")];
      const ask = () => (foot.innerHTML = `<button class="go">Choose this one</button><p>Flip through them first.</p>`);
      ask();
      bp.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        if (b.dataset.o) { bp.dataset.o = b.dataset.o; tabs.forEach((t) => t.setAttribute("aria-selected", t === b)); if (!foot.querySelector(".go")) ask(); }
        else if (b.classList.contains("go")) { const o = OPTS.find((x) => x[0] === bp.dataset.o); foot.innerHTML = `<p><b>Chosen: ${o[1]}.</b> ${o[0] === "record" ? "Same as me. It's the one on this site now." : "I went with the record player. It's the one on this site now."}</p>`; }
      });
    }
  });
})();
