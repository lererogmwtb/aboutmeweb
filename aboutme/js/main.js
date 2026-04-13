(function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
if (burger && mobileMenu) {
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      burger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
 
  document.addEventListener('click', e => {
    if (!burger.contains(e.target) && !mobileMenu.contains(e.target)) {
      burger.classList.remove('open');
      mobileMenu.classList.remove('open');
    }
  });
}

 
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
       
      const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal:not(.visible)'));
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, idx * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

 
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        const target = bar.getAttribute('data-width');
        bar.style.width = target + '%';
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.skills-section').forEach(el => skillObserver.observe(el));
 
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const duration = 1400;
  const start = performance.now();
  const update = now => {
    const progress = Math.min((now - start) / duration, 1);
    
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target) + (el.getAttribute('data-suffix') || '');
    if (progress < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-number[data-target]').forEach(animateCounter);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.stats-strip').forEach(el => statsObserver.observe(el));
 
const form = document.getElementById('registerForm');
if (form) {
  const fields = {
    firstName: {
      el: document.getElementById('firstName'),
      err: document.getElementById('firstNameError'),
      validate(v) {
        if (!v.trim()) return 'Введіть ім\'я';
        if (v.trim().length < 2) return 'Мінімум 2 символи';
        if (!/^[а-яёА-ЯЁa-zA-Z\s\-]+$/.test(v.trim())) return 'Тільки літери та дефіс';
        return '';
      }
    },
    lastName: {
      el: document.getElementById('lastName'),
      err: document.getElementById('lastNameError'),
      validate(v) {
        if (!v.trim()) return 'Введіть прізвище';
        if (v.trim().length < 2) return 'Мінімум 2 символи';
        if (!/^[а-яёА-ЯЁa-zA-Z\s\-]+$/.test(v.trim())) return 'Тільки літери та дефіс';
        return '';
      }
    },
    username: {
      el: document.getElementById('username'),
      err: document.getElementById('usernameError'),
      validate(v) {
        if (!v.trim()) return 'Введіть username';
        if (v.trim().length < 3) return 'Мінімум 3 символи';
        if (v.trim().length > 20) return 'Максимум 20 символів';
        if (!/^[a-zA-Z0-9_\.]+$/.test(v.trim())) return 'Тільки a–z, 0–9, _ і .';
        return '';
      }
    }
  };

  function showError(field, msg) {
    field.el.classList.toggle('error', !!msg);
    field.el.classList.toggle('success', !msg && field.el.value.trim());
    field.err.textContent = msg;
    field.err.classList.toggle('visible', !!msg);
  }

   
  Object.values(fields).forEach(field => {
    field.el.addEventListener('blur', () => {
      showError(field, field.validate(field.el.value));
    });
    field.el.addEventListener('input', () => {
      if (field.el.classList.contains('error')) {
        showError(field, field.validate(field.el.value));
      }
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    Object.values(fields).forEach(field => {
      const msg = field.validate(field.el.value);
      showError(field, msg);
      if (msg) valid = false;
    });

    if (!valid) {
       
      const card = document.querySelector('.form-card');
      card.style.animation = 'shake 0.4s ease';
      card.addEventListener('animationend', () => card.style.animation = '', { once: true });
      return;
    }
 
    const btn = form.querySelector('.form-submit');
    btn.disabled = true;
    btn.textContent = 'Отправка…';

    setTimeout(() => {
      const username = fields.username.el.value.trim();
      form.style.display = 'none';
      const successEl = document.getElementById('successMessage');
      successEl.style.display = 'block';
      document.getElementById('successUsername').textContent = '@' + username;
    }, 900);
  });
}
 
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  15%, 45%, 75% { transform: translateX(-6px); }
  30%, 60%, 90% { transform: translateX(6px); }
}`;
document.head.appendChild(shakeStyle);