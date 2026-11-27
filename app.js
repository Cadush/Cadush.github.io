// Carlos Eduardo Santos — portfolio. Sem dependências.
(() => {
  'use strict';

  const header = document.querySelector('.site-header');
  const toggle = document.getElementById('navToggle');

  // Menu mobile
  if (toggle && header) {
    toggle.addEventListener('click', () => {
      const open = header.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });
    header.querySelectorAll('.nav a').forEach((a) =>
      a.addEventListener('click', () => {
        header.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  // Animação de entrada
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Link ativo no menu conforme a seção visível
  const links = document.querySelectorAll('.nav a[href^="#"]');
  const sections = [...links]
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) =>
          a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)
        );
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  // Badges de organizações certificadoras (shields.io), como na versão anterior
  const certContainer = document.getElementById('cert-badges');
  if (certContainer) {
    const certDocs = {
      'IBSEC': 'https://www.ibm.com/security',
      'Linux Foundation': 'https://training.linuxfoundation.org/certification/',
      'Cisco': 'https://www.cisco.com/c/en/us/training-events/training-certifications.html',
      'Fortinet': 'https://training.fortinet.com/',
      'Skill Front': 'https://www.skillfront.com/',
      'Cybrary': 'https://www.cybrary.it/',
      'EC-Council': 'https://www.eccouncil.org/',
      'The SecOps Group': 'https://secops.group/',
      'Cyber Warfare': 'https://www.cyberwarfare.live/',
    };
    const certLogos = {
      'IBSEC': 'ibm',
      'Linux Foundation': 'linuxfoundation',
      'Cisco': 'cisco',
      'Fortinet': 'fortinet',
      'EC-Council': 'eccouncil',
      'Cybrary': 'cybrary',
    };
    Object.entries(certDocs).forEach(([name, url]) => {
      const logo = certLogos[name] || 'graduation-cap';
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.title = `Certificadora: ${name}`;
      const img = new Image();
      img.src = `https://img.shields.io/badge/${encodeURIComponent(name)}-000000?style=for-the-badge&logo=${logo}&logoColor=white`;
      img.alt = name;
      img.loading = 'lazy';
      link.appendChild(img);
      certContainer.appendChild(link);
    });
  }
})();
