const $ = (id) => document.getElementById(id);
const toast = $('toast');
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.remove('show'),3000);}
window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;$('progress').style.width=(max>0?scrollY/max*100:0)+'%';},{passive:true});
$('menu').addEventListener('click',()=>{$('links').classList.toggle('open');$('menu').textContent=$('links').classList.contains('open')?'×':'☰';});
document.querySelectorAll('#links a').forEach(a=>a.addEventListener('click',()=>{$('links').classList.remove('open');$('menu').textContent='☰';}));
const observer=new IntersectionObserver((entries,obs)=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.querySelectorAll('.order').forEach(btn=>btn.addEventListener('click',()=>{const service=btn.dataset.service;const option=[...$('service').options].find(o=>o.textContent.startsWith(service));if(option)$('service').value=option.value;$('contact').scrollIntoView({behavior:'smooth'});notify('اخترت '+service+' — يبدأ من '+btn.dataset.price);setTimeout(()=>$('name').focus({preventScroll:true}),550);}));
$('request').addEventListener('submit',async e=>{e.preventDefault();const name=$('name').value.trim(),service=$('service').value,details=$('details').value.trim();if(!name||!service||!details){notify('كمّل الحقول أولاً.');return;}const msg=['طلب جديد — DAISCO TOP STORE','الاسم: '+name,'الخدمة: '+service,'التفاصيل: '+details].join('\n');try{await navigator.clipboard.writeText(msg);notify('تم نسخ طلبك! أرسله لفريق دايسكو.');}catch{const t=document.createElement('textarea');t.value=msg;document.body.appendChild(t);t.select();const ok=document.execCommand('copy');t.remove();notify(ok?'تم نسخ طلبك!':'تعذر النسخ؛ انسخ الطلب يدوياً.');}});


// Extra motion: floating particles, pointer glow, ripple feedback and card tilt.
(() => {
  const bg = document.getElementById('motion-bg');
  if (bg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const amount = window.innerWidth < 700 ? 12 : 24;
    for (let i = 0; i < amount; i++) {
      const dot = document.createElement('i');
      dot.className = 'motion-particle';
      dot.style.setProperty('--x', `${Math.random() * 100}%`);
      dot.style.setProperty('--dur', `${9 + Math.random() * 13}s`);
      dot.style.setProperty('--drift', `${-70 + Math.random() * 140}px`);
      dot.style.animationDelay = `${-Math.random() * 20}s`;
      bg.appendChild(dot);
    }
  }

  const glow = document.getElementById('cursor-glow');
  if (glow && window.matchMedia('(pointer:fine)').matches) {
    window.addEventListener('pointermove', event => {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    }, {passive:true});
  }

  document.querySelectorAll('.btn,.nav-cta,.order,.submit').forEach(button => {
    button.addEventListener('click', event => {
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
      button.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  if (window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.card,.person,.steps article').forEach(card => {
      card.addEventListener('pointermove', event => {
        const r = card.getBoundingClientRect();
        const x = (event.clientX - r.left) / r.width - .5;
        const y = (event.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(850px) rotateX(${-y * 5}deg) rotateY(${x * 6}deg) translateY(-5px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }
})();

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'start'});
    }
  });
});

document.querySelectorAll('.discord-copy').forEach(button => {
  button.addEventListener('click', async () => {
    const username = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(username);
      notify('تم نسخ يوزر ديسكورد: ' + username);
    } catch {
      notify('يوزر التواصل: ' + username);
    }
  });
});
