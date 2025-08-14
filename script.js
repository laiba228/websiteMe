// Theme toggle
(function(){
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const saved = localStorage.getItem('theme') || 'dark';
  root.setAttribute('data-theme', saved);
  if (toggle){
    toggle.innerHTML = saved === 'dark' ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
    toggle.addEventListener('click', ()=>{
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      toggle.innerHTML = next === 'dark' ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
    });
  }
})();

// Nav mobile toggle
(function(){
  const btn = document.querySelector('.nav-toggle');
  const menu = document.getElementById('nav-menu');
  if(!btn || !menu) return;
  btn.addEventListener('click', ()=>{
    const open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
})();

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Reveal on scroll
const observer = new IntersectionObserver((entries)=>{
  for(const entry of entries){
    if(entry.isIntersecting){ entry.target.classList.add('show'); }
  }
},{ threshold: 0.14 });
document.querySelectorAll('.animate').forEach(el=>observer.observe(el));

// Initialize tilt for any element with class 'tilt'
window.addEventListener('load', ()=>{
  if (window.VanillaTilt){
    document.querySelectorAll('.tilt').forEach((el)=>{
      window.VanillaTilt.init(el);
    });
  }
});

// Particles init (hero and skills)
window.addEventListener('load', async ()=>{
  if (!window.tsParticles) return;
  const base = {
    fpsLimit: 60,
    background: { color: 'transparent' },
    detectRetina: true,
    particles: {
      number: { value: 40, density: { enable: true, area: 800 } },
      color: { value: ['#7c5cff','#00ffd5','#aab0c0'] },
      links: { enable: true, color: '#7c5cff', opacity: 0.4, distance: 120 },
      move: { enable: true, speed: 1.2, outModes: { default: 'bounce' } },
      size: { value: { min: 1, max: 3 } },
      opacity: { value: 0.5 },
      shape: { type: 'circle' }
    },
    interactivity: {
      events: { onHover: { enable: true, mode: 'repulse' }, resize: true },
      modes: { repulse: { distance: 80 } }
    }
  };
  await window.tsParticles.load({ id: 'tsparticles-hero', options: base });
  await window.tsParticles.load({ id: 'tsparticles-skills', options: { ...base, particles: { ...base.particles, number: { value: 25, density: { enable: true, area: 800 } } } } });
});

// AI-like skill descriptions
const SKILL_AI_DESCRIPTIONS = {
  'Software Development': 'Designs robust, maintainable systems with clean architectures, automated testing, and CI/CD for rapid delivery.',
  'Android Development': 'Builds modern Android apps using Kotlin/Jetpack, offline-first patterns, and smooth UX with Material motion.',
  'Firebase': 'Implements real-time data, auth, analytics, and serverless backends using Cloud Firestore, Functions, and Storage.',
  'Web Development': 'Crafts responsive, accessible web apps with performance budgets, SEO best practices, and component-driven UIs.',
  'Cloud Engineering': 'Designs scalable cloud infra with IaC, managed services, and observability for cost-effective reliability.',
  'Statistics': 'Transforms data into insight using EDA, inference, and model evaluation to guide product decisions.',
  'AI & Machine Learning': 'Applies ML pipelines, vector search, and MLOps to deliver intelligent, real-world features.'
};

(function(){
  const tooltip = document.getElementById('skill-tooltip');
  if(!tooltip) return;
  const cards = document.querySelectorAll('.skill-card');
  let activeCard = null;
  const onEnter = (e)=>{
    const card = e.currentTarget;
    const skill = card.getAttribute('data-skill');
    const level = Number(card.getAttribute('data-level') || 0);
    const bar = card.querySelector('.skill-bar span');
    requestAnimationFrame(()=>{ bar.style.width = level + '%'; });

    const text = SKILL_AI_DESCRIPTIONS[skill] || 'Applied to real projects with measurable outcomes.';
    tooltip.innerHTML = `<strong>${skill}</strong> — ${text}`;
    tooltip.classList.add('show');
    tooltip.setAttribute('aria-hidden','false');
  };
  const onMove = (e)=>{
    const x = e.clientX + 14;
    const y = e.clientY + 14;
    tooltip.style.left = x + 'px';
    tooltip.style.top = y + 'px';
  };
  const onLeave = (e)=>{
    const card = e.currentTarget;
    const bar = card.querySelector('.skill-bar span');
    bar.style.width = '0%';
    tooltip.classList.remove('show');
    tooltip.setAttribute('aria-hidden','true');
    activeCard = null;
  };
  const onClick = (e)=>{
    const card = e.currentTarget;
    const isSame = activeCard === card;
    if (isSame){ onLeave(e); return; }
    activeCard && activeCard.dispatchEvent(new Event('mouseleave'));
    activeCard = card;
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const topY = rect.top + 12;
    onEnter(e);
    tooltip.style.left = (centerX - Math.min(140, rect.width/2)) + 'px';
    tooltip.style.top = topY + 'px';
  };
  cards.forEach((c)=>{
    c.addEventListener('mouseenter', onEnter);
    c.addEventListener('mousemove', onMove);
    c.addEventListener('mouseleave', onLeave);
    c.addEventListener('click', onClick);
    c.addEventListener('touchstart', (ev)=>{ onClick({ currentTarget: c }); ev.preventDefault(); }, { passive: false });
  });
})();

// Contact form (client-side only demo)
document.getElementById('contactForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const form = e.currentTarget;
  const data = Object.fromEntries(new FormData(form));
  const button = form.querySelector('button');
  const original = button.innerHTML;
  button.disabled = true; button.innerHTML = '<span>Sending...</span> <i class="fa-solid fa-circle-notch fa-spin"></i>';
  try {
    await new Promise(r=>setTimeout(r, 900));
    alert('Thanks, your message has been queued!');
    form.reset();
  } catch(err){
    alert('Something went wrong. Please try again.');
  } finally {
    button.disabled = false; button.innerHTML = original;
  }
});


