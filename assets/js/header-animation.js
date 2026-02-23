(function () {
  const card = document.getElementById('heroCard');
  const anim = document.getElementById('ppAnim');
  const packet = document.getElementById('packet');
  if (!card || !anim || !packet) return;

  const chipEls = Array.from(document.querySelectorAll('[data-circuit]'));
  const labelEl = document.getElementById('circuitLabel');
  const subEl = document.getElementById('heroSub');

  const carPath = document.getElementById('carPath');
  const circuitPaths = {
    managed: document.getElementById('circuitPathManaged'),
    security: document.getElementById('circuitPathSecurity'),
    cloud: document.getElementById('circuitPathCloud'),
    backup: document.getElementById('circuitPathBackup')
  };

  function prepStroke(pathEl) {
    if (!pathEl) return 0;
    const len = pathEl.getTotalLength();
    pathEl.style.setProperty('--len', len.toFixed(2));
    return len;
  }

  prepStroke(carPath);
  const circuitLens = {};
  Object.keys(circuitPaths).forEach(k => circuitLens[k] = prepStroke(circuitPaths[k]));

  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    card.style.setProperty('--mx', x + '%');
    card.style.setProperty('--my', y + '%');
  });

  let activeKey = 'managed';
  function restart() {
    anim.classList.remove('play');
    void anim.offsetWidth;
    anim.classList.add('play');
    startTime = null;
  }

  function setActiveCircuit(key) {
    activeKey = key;

    Object.entries(circuitPaths).forEach(([k, el]) => {
      if (!el) return;
      el.style.opacity = (k === key) ? '1' : '0';
    });

    chipEls.forEach(ch => ch.classList.toggle('active', ch.dataset.circuit === key));

    const copy = {
      managed: { label: "MANAGED IT ROUTE", sub: "Fast response. Clean systems. Quiet confidence. We keep your business running like it’s on fresh tires and a clear track." },
      security:{ label: "SECURITY ROUTE", sub: "Threats change. Your defenses should adapt faster. We harden endpoints, identities, and your human layer." },
      cloud:   { label: "CLOUD ROUTE", sub: "Microsoft 365, email, and files that feel effortless. We migrate, tune, and keep it running smoothly." },
      backup:  { label: "BACKUP ROUTE", sub: "When something goes sideways, you need a clean rollback. We engineer recovery like it’s part of the plan." }
    };
    if (labelEl) labelEl.textContent = copy[key].label;
    if (subEl) subEl.textContent = copy[key].sub;

    restart();
  }

  chipEls.forEach(ch => ch.addEventListener('click', () => setActiveCircuit(ch.dataset.circuit)));
  card.addEventListener('click', restart);

  const hero = document.getElementById('home');
  const io = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      restart();
      io.disconnect();
    }
  }, { threshold: 0.35 });
  if (hero) io.observe(hero);

  let startTime = null;
  const speed = 1200;
  const delayBeforePacket = 2850;

  function loop(ts) {
    if (!startTime) startTime = ts;
    const elapsed = ts - startTime;

    if (elapsed < delayBeforePacket) {
      requestAnimationFrame(loop);
      return;
    }

    const path = circuitPaths[activeKey];
    const len = circuitLens[activeKey] || 0;
    if (!path || !len) {
      requestAnimationFrame(loop);
      return;
    }

    const t = ((elapsed - delayBeforePacket) % speed) / speed;
    const pt = path.getPointAtLength(t * len);

    const svg = path.ownerSVGElement;
    const svgRect = svg.getBoundingClientRect();
    const animRect = anim.getBoundingClientRect();

    const px = (pt.x / 720) * svgRect.width + (svgRect.left - animRect.left);
    const py = (pt.y / 380) * svgRect.height + (svgRect.top - animRect.top);

    packet.style.left = px + 'px';
    packet.style.top = py + 'px';

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  setActiveCircuit(activeKey);
})();
