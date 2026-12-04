// <grant-demo>: the grant writer's tile thumbnail. A close-up, drawn in the tool's own look (teal, serif page),
// of the one thing it does that a grammar checker can't: it marks a sentence that breaks the expert's guide
// ("name the pitfalls and your plan B", a different tip from the one in the page's screenshot), says why, and the sentence gets rewritten. The page itself shows a
// real screenshot of the tool; this is the legible small version of the same moment.
(() => {
  document.head.append(Object.assign(document.createElement("style"), { textContent: `
  grant-demo { display: block; container-type: inline-size; }
  .gd { position: relative; aspect-ratio: 16 / 10; overflow: hidden; background: #eef3f5; color: #14262b; font-size: 2.05cqw; line-height: 1.3; text-align: left; }
  .gd * { box-sizing: border-box; }
  .gd-paper { position: absolute; left: 7%; top: 9%; width: 86%; bottom: -6%; background: #fff; border-radius: .9em .9em 0 0; box-shadow: 0 0 0 .08em #dbe3e6, 0 1.2em 3em rgba(20,50,60,.1); padding: 1.8em 1.9em; }
  .gd-h { font-weight: 700; font-size: 1.25em; letter-spacing: -0.01em; margin-bottom: .9em; font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif; }
  .gd-t { font-family: Georgia, "Times New Roman", serif; font-size: 1.22em; line-height: 1.55; }
  .gd-s { border-radius: .2em; box-shadow: inset 0 -.12em 0 transparent; transition: background .4s, box-shadow .4s, color .4s, opacity .4s; }
  .gd[data-s="1"] .gd-s, .gd[data-s="2"] .gd-s { background: #fdebc8; box-shadow: inset 0 -.12em 0 #d98a1c; }
  .gd-s.out { text-decoration: line-through; color: #b4472f; opacity: .55; }
  .gd-new { color: #0c6b62; font-weight: 600; }
  .gd-tip { position: absolute; right: 3%; top: 53%; width: 50%; background: #fff; border-radius: .8em; box-shadow: 0 0 0 .14em #0e6f66, 0 1.2em 2.6em rgba(10,60,60,.2); padding: 1.1em 1.2em; font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif; opacity: 0; translate: 0 14%; transition: opacity .45s, translate .6s cubic-bezier(0.22, 1, 0.36, 1); }
  .gd[data-s="2"] .gd-tip, .gd[data-s="3"] .gd-tip, .gd[data-s="4"] .gd-tip { opacity: 1; translate: 0 0; }
  .gd-tip small { display: block; font-size: .68em; font-weight: 700; letter-spacing: .08em; color: #55686d; margin-bottom: .5em; }
  .gd-tip b { display: block; font-size: 1em; line-height: 1.25; margin-bottom: .5em; }
  .gd-tip p { margin: 0; font-size: .86em; line-height: 1.4; color: #3c5157; }
  .gd-ok { margin-top: .8em; display: inline-block; font-size: .82em; font-weight: 600; color: #fff; background: #0e6f66; border-radius: .5em; padding: .35em .8em; transition: background .3s, color .3s; }
  .gd[data-s="4"] .gd-ok { background: #e0efec; color: #0c6b62; }
  .gd-ok::before { content: "Rewrite it"; }
  .gd[data-s="4"] .gd-ok::before { content: "✓ Handled"; }` }));
  const OLD = "We expect no problems.", NEW = "If enrolment falls behind by month six, we will add a fourth hospital.";
  customElements.define("grant-demo", class extends HTMLElement {
    connectedCallback() {
      this.setAttribute("role", "img");
      this.setAttribute("aria-label", "A grant's Approach section. The sentence 'We expect no problems' is marked; a tip from the expert's guide says reviewers expect pitfalls and a plan B; the sentence is rewritten to say what happens if enrolment falls behind.");
      this.innerHTML = `<div class="gd" data-s="0"><div class="gd-paper"><div class="gd-h">Approach</div><div class="gd-t">We will enrol 200 patients at three hospitals over two years. <span class="gd-s"></span><span class="gd-new"></span></div></div>
        <div class="gd-tip"><small>THE GUIDE ASKS</small><b>Name the pitfalls and your plan B</b><p>Reviewers expect to see what could go wrong and what you would do instead.</p><span class="gd-ok"></span></div></div>`;
      const run = (this._run = {}), st = this.firstElementChild, s = st.querySelector(".gd-s"), n = st.querySelector(".gd-new");
      let seen = true;
      (this._io = new IntersectionObserver((es) => (seen = es[es.length - 1].isIntersecting))).observe(this);
      const wait = async (ms) => { for (let t = 0; t < ms || !seen || document.hidden; t += 50) { await new Promise((r) => setTimeout(r, 50)); if (this._run !== run) throw 0; } };
      const reset = () => { s.textContent = OLD; s.className = "gd-s"; s.hidden = false; n.textContent = ""; };
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { reset(); s.hidden = true; n.textContent = NEW; st.dataset.s = 4; return; }
      (async () => {
        for (;;) {
          reset(); st.dataset.s = 0; await wait(1600);
          st.dataset.s = 1; await wait(1100);
          st.dataset.s = 2; await wait(3200);
          st.dataset.s = 3; s.classList.add("out"); await wait(900); s.hidden = true;
          for (let i = 1; i <= NEW.length; i++) { n.textContent = NEW.slice(0, i); await wait(i % 2 ? 50 : 0); }
          st.dataset.s = 4; await wait(3400);
        }
      })().catch(() => {});
    }
    disconnectedCallback() { this._run = null; this._io?.disconnect(); }
  });
})();
