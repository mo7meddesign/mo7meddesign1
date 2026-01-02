// بسيط للتفاعلات: قائمة الجوال، smooth-scroll، fade-in عند التمرير، و modal شراء.
// استبدل sales@example.com ببريدك الحقيقي للطلبات.
(function(){
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  const buyBtns = document.querySelectorAll('.buy-btn');
  const modal = document.getElementById('buyModal');
  const modalClose = document.getElementById('modalClose');
  const modalCancel = document.getElementById('modalCancel');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalBuyLink = document.getElementById('modalBuyLink');

  // Toggle mobile nav
  hamburger && hamburger.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  // Close nav on link click (mobile)
  document.querySelectorAll('.nav-link').forEach(a=>{
    a.addEventListener('click', ()=> nav.classList.remove('open'));
  });

  // Smooth scroll for anchor links (extra safety)
  document.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.addEventListener('click', (e)=>{
      const href = link.getAttribute('href');
      if(href.length > 1){
        e.preventDefault();
        const el = document.querySelector(href);
        if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
      }
    });
  });

  // IntersectionObserver for fade-in
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
      }
    });
  }, {threshold: 0.12});

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // Buy buttons -> open modal with mailto link
  buyBtns.forEach(btn=>{
    btn.addEventListener('click', (e)=>{
      const product = btn.closest('.product-card');
      const title = product.dataset.title || product.querySelector('h3')?.innerText || 'منتج';
      const price = product.dataset.price || product.querySelector('.price')?.innerText || '';
      openBuyModal(title, price);
    });
  });

  function openBuyModal(title, price){
    modalTitle.innerText = `شراء: ${title}`;
    modalBody.innerText = `السعر: ${price} — للتواصل أو الدفع اضغط على زر "الدفع / التواصل". يمكنك تعديل البريد الإلكتروني وطريقة الدفع في ملف script.js.`;
    // إعداد رابط mailto (قابل للتعديل للربط بمنصة دفع)
    const sellerEmail = 'sales@example.com'; // استبدل ببريدك
    const subject = encodeURIComponent(`طلب شراء: ${title}`);
    const body = encodeURIComponent(`مرحباً،\nأود شراء المنتج "${title}" بسعر ${price}.\nالرجاء تزويدي بطريقة الدفع والروابط اللازمة.\n\nالاسم:\nالبريد الإلكتروني:\nملاحظات:`);
    modalBuyLink.href = `mailto:${sellerEmail}?subject=${subject}&body=${body}`;
    modalBuyLink.onclick = ()=> { /* يمكن تعديل لفتح صفحة دفع حقيقية */ };
    modal.hidden = false;
    modal.setAttribute('aria-hidden','false');
  }

  function closeModal(){
    modal.hidden = true;
    modal.setAttribute('aria-hidden','true');
  }

  modalClose.addEventListener('click', closeModal);
  modalCancel.addEventListener('click', closeModal);
  modal.addEventListener('click', (e)=>{
    if(e.target === modal) closeModal();
  });

  // Close modal with Esc
  window.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape' && !modal.hidden) closeModal();
  });
})();