/* Agente Autos — Protótipo v2
   Mobile nav, multi-step form, filtro de estoque */

(function () {
  'use strict';

  // ---------- Mobile nav ----------
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('is-open'));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('is-open')));
  }

  // ---------- Multi-step form ----------
  const form = document.querySelector('[data-multistep]');
  if (form) {
    const steps = form.querySelectorAll('.step');
    const dots = form.querySelectorAll('.step-dot');
    let current = 0;

    const render = () => {
      steps.forEach((s, i) => s.classList.toggle('is-active', i === current));
      dots.forEach((d, i) => d.classList.toggle('is-done', i <= current));
    };

    form.addEventListener('click', (e) => {
      const next = e.target.closest('[data-next]');
      const back = e.target.closest('[data-back]');
      const option = e.target.closest('.step-option');

      if (option) {
        const need = option.dataset.value;
        const hidden = form.querySelector('[name="need"]');
        if (hidden) hidden.value = need;
        if (current < steps.length - 1) { current++; render(); }
        return;
      }
      if (next) {
        e.preventDefault();
        if (current < steps.length - 1) { current++; render(); }
      }
      if (back) {
        e.preventDefault();
        if (current > 0) { current--; render(); }
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const lastStep = steps[steps.length - 1];
      lastStep.innerHTML = `
        <div style="text-align:center;padding:24px 0;">
          <div style="width:72px;height:72px;border-radius:50%;background:#dcfce7;color:#16A34A;display:grid;place-items:center;margin:0 auto 20px;font-size:36px;">✓</div>
          <h3>Recebemos seu contato!</h3>
          <p style="color:var(--color-text-muted);margin-top:8px;">Um agente falará com você em instantes pelo WhatsApp.</p>
        </div>`;
    });

    render();
  }

  // ---------- Inventory filter (visual) ----------
  const filters = document.querySelectorAll('.inv-filter');
  filters.forEach(f => f.addEventListener('click', () => {
    filters.forEach(x => x.classList.remove('is-active'));
    f.classList.add('is-active');
  }));

  // ---------- Text rotate (vanilla, estilo 21st.dev) ----------
  document.querySelectorAll('.text-rotate').forEach((el) => {
    const words = (el.dataset.words || '').split(',').map(s => s.trim()).filter(Boolean);
    if (!words.length) return;
    const interval = parseInt(el.dataset.interval, 10) || 2400;
    const stagger = 28;
    let idx = 0;

    const render = (word) => {
      el.textContent = '';
      const inner = document.createElement('span');
      inner.className = 'text-rotate-inner';
      [...word].forEach((ch, i) => {
        const span = document.createElement('span');
        span.className = 'text-rotate-char is-entering';
        span.textContent = ch === ' ' ? '\u00A0' : ch;
        span.style.animationDelay = `${i * stagger}ms`;
        inner.appendChild(span);
      });
      el.appendChild(inner);
    };

    const swap = () => {
      const current = el.querySelector('.text-rotate-inner');
      if (current) {
        const chars = current.querySelectorAll('.text-rotate-char');
        chars.forEach((c, i) => {
          c.classList.remove('is-entering');
          c.style.animationDelay = `${(chars.length - 1 - i) * stagger}ms`;
          c.classList.add('is-leaving');
        });
      }
      setTimeout(() => {
        idx = (idx + 1) % words.length;
        render(words[idx]);
      }, 450);
    };

    render(words[0]);
    setInterval(swap, interval);
  });

  // ---------- Hero form submit (abre WhatsApp com contexto) ----------
  const heroForm = document.querySelector('[data-hero-form]');
  if (heroForm) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const need = heroForm.querySelector('[name="need"]').value;
      const phone = heroForm.querySelector('[name="phone"]').value;
      const map = { comprar: 'comprar um carro', vender: 'vender meu carro', avaliar: 'avaliar um carro', cuidar: 'manutenção/reparo' };
      const text = `Olá! Vim pelo site. Preciso de ajuda para ${map[need] || 'consultoria'}. Meu WhatsApp é ${phone}.`;
      window.open(`https://wa.me/5511999999999?text=${encodeURIComponent(text)}`, '_blank');
    });
  }

  // ---------- Reveal on scroll ----------
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('[data-reveal]').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity .7s ease, transform .7s ease';
      obs.observe(el);
    });
  }
})();
