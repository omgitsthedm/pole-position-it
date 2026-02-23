(function(){
  const svg = document.getElementById("f1-silhouette-svg");
  if (!svg) return;

  const routes = Array.from(svg.querySelectorAll("path.route"));
  if (!routes.length) return;

  const DENSITY_PER_SECOND = 14;
  const MAX_CONCURRENT = 42;
  const DUR_MIN = 1.3;
  const DUR_MAX = 2.9;

  const HALO_R_MIN = 5.5;
  const HALO_R_MAX = 9.5;
  const CORE_R_MIN = 1.9;
  const CORE_R_MAX = 3.2;

  let live = 0;
  const rand = (a,b)=> a + Math.random()*(b-a);
  const pick = arr => arr[(Math.random()*arr.length)|0];

  function makeSpark(pathEl){
    const ns = "http://www.w3.org/2000/svg";
    const g = document.createElementNS(ns,"g");
    g.setAttribute("pointer-events","none");
    g.setAttribute("class","spark");

    const halo = document.createElementNS(ns,"circle");
    halo.setAttribute("class","sparkHalo");
    halo.setAttribute("r", rand(HALO_R_MIN, HALO_R_MAX).toFixed(2));

    const core = document.createElementNS(ns,"circle");
    core.setAttribute("class","sparkCore");
    core.setAttribute("r", rand(CORE_R_MIN, CORE_R_MAX).toFixed(2));

    g.appendChild(halo);
    g.appendChild(core);

    const motion = document.createElementNS(ns,"animateMotion");
    const dur = rand(DUR_MIN, DUR_MAX);
    motion.setAttribute("dur", dur.toFixed(2) + "s");
    motion.setAttribute("repeatCount","1");
    motion.setAttribute("keySplines","0.2 0 0.2 1");
    motion.setAttribute("calcMode","spline");

    const mpath = document.createElementNS(ns,"mpath");
    mpath.setAttribute("href", "#" + pathEl.id);
    mpath.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href","#" + pathEl.id);

    motion.appendChild(mpath);
    g.appendChild(motion);
    svg.appendChild(g);

    try { motion.beginElement(); } catch(e) {}

    live++;

    setTimeout(()=> { g.style.opacity = "0"; }, (dur*1000) - 120);

    setTimeout(()=>{
      g.remove();
      live = Math.max(0, live-1);
    }, dur*1000 + 60);
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let last = performance.now();

  function tick(now){
    const dt = (now - last) / 1000;
    last = now;

    const want = dt * DENSITY_PER_SECOND;
    const n = Math.floor(want) + (Math.random() < (want - Math.floor(want)) ? 1 : 0);

    for (let i=0; i<n; i++){
      if (live >= MAX_CONCURRENT) break;
      makeSpark(pick(routes));
    }

    requestAnimationFrame(tick);
  }

  if (!reduce) requestAnimationFrame(tick);
})();
