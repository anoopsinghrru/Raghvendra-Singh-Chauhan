document.addEventListener('DOMContentLoaded', () => {

  // ── Scroll header shadow
  const hdr = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (hdr) {
      hdr.classList.toggle('scrolled', window.scrollY > 20);
    }
  });

  // ── Active nav highlight on scroll
  const sections = document.querySelectorAll('section[id]');
  const navAs = document.querySelectorAll('nav a');
  
  const activeNavObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navAs.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`nav a[href="#${e.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.35 });
  
  sections.forEach(s => activeNavObserver.observe(s));

  // ── Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('on');
        revealObserver.unobserve(e.target); // Reveal only once
      }
    });
  }, { threshold: 0.12 });
  
  reveals.forEach(r => revealObserver.observe(r));

  // ── Mobile menu
  const mobBtn = document.getElementById('mobToggle');
  const navLinks = document.getElementById('nav-links');
  if (mobBtn && navLinks) {
    mobBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
    navAs.forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
  }

  // ── Theme toggle (Dark / Light Mode)
  const themeBtn = document.getElementById('themeToggle');
  const moonIco = document.getElementById('moon-ico');
  const sunIco  = document.getElementById('sun-ico');
  
  // Get initial theme from localStorage
  let isDark = localStorage.getItem('theme') === 'dark';
  
  function applyTheme(darkState) {
    document.body.classList.toggle('dark', darkState);
    if (moonIco && sunIco) {
      moonIco.style.display = darkState ? 'none' : 'block';
      sunIco.style.display  = darkState ? 'block' : 'none';
    }
  }
  
  // Apply immediately on load
  applyTheme(isDark);
  
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      isDark = !isDark;
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      applyTheme(isDark);
    });
  }

  // ── Dynamic Gallery Data
  const galleryItems = [
    {
      src: 'img1.jpg',
      category: 'campaign',
      tag: 'पार्टी बैठक',
      title: 'श्री राजा भैया जी संग विचार-विमर्श'
    },
    {
      src: 'img4.jpg',
      category: 'campaign',
      tag: 'जन-सम्पर्क',
      title: 'फतेहपुर में विशाल जन-सम्पर्क पदयात्रा'
    },
    {
      src: 'images/WhatsApp Image 2026-06-14 at 16.11.47.jpeg',
      category: 'meeting',
      tag: 'समीक्षा बैठक',
      title: 'जनसत्ता दल लोकतांत्रिक फतेहपुर समीक्षा बैठक'
    },
    {
      src: 'images/WhatsApp Image 2026-06-14 at 16.11.51.jpeg',
      category: 'meeting',
      tag: 'पदाधिकारी बैठक',
      title: 'संगठनात्मक समन्वय बैठक के उपरांत कार्यकर्ता समूह'
    },
    {
      src: 'images/WhatsApp Image 2026-06-14 at 16.07.23.jpeg',
      category: 'media',
      tag: 'अखबार रिपोर्ट',
      title: 'अमर उजाला: समीक्षा बैठक में कार्यकारिणी विस्तार'
    },
    {
      src: 'images/WhatsApp Image 2026-06-14 at 16.07.24.jpeg',
      category: 'media',
      tag: 'अखबार रिपोर्ट',
      title: 'दैनिक जागरण: नवमनोनीत पदाधिकारियों का स्वागत'
    },
    {
      src: 'images/WhatsApp Image 2026-06-14 at 16.11.54.jpeg',
      category: 'media',
      tag: 'अखबार रिपोर्ट',
      title: 'हिन्दुस्तान: जनसत्ता दल लोकतांत्रिक फतेहपुर समीक्षा बैठक'
    },
    {
      src: 'images/WhatsApp Image 2026-06-14 at 16.11.45.jpeg',
      category: 'campaign',
      tag: 'जन-सम्पर्क',
      title: 'फतेहपुर के विभिन्न वार्डों में जन-सुनवाई'
    },
    {
      src: 'images/WhatsApp Image 2026-06-14 at 16.11.48.jpeg',
      category: 'meeting',
      tag: 'समीक्षा बैठक',
      title: 'जिला कार्यालय फतेहपुर में समीक्षा बैठक'
    },
    {
      src: 'images/WhatsApp Image 2026-06-14 at 16.11.50.jpeg',
      category: 'campaign',
      tag: 'जन-सम्पर्क',
      title: 'क्षेत्रीय समस्याओं के समाधान हेतु ग्रामीणों से चर्चा'
    },
    {
      src: 'images/WhatsApp Image 2026-06-14 at 16.11.52.jpeg',
      category: 'campaign',
      tag: 'युवा संवाद',
      title: 'युवा प्रकोष्ठ के पदाधिकारियों के साथ संवाद कार्यक्रम'
    },
    {
      src: 'images/WhatsApp Image 2026-06-14 at 16.11.53.jpeg',
      category: 'campaign',
      tag: 'जन-सम्पर्क',
      title: 'कार्यकर्ताओं का उत्साहवर्धन एवं सांगठनिक संकल्प'
    }
  ];

  const dynamicGallery = document.getElementById('dynamicGallery');
  const filterButtons = document.querySelectorAll('.filter-btn');

  let activeFilteredList = [...galleryItems];
  let currentImageIndex = 0;

  // Render gallery function matching HTML and CSS
  function renderGallery(filter = 'all') {
    if (!dynamicGallery) return;
    dynamicGallery.innerHTML = '';
    
    activeFilteredList = galleryItems.filter(item => filter === 'all' || item.category === filter);
    
    activeFilteredList.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'g-card reveal';
      
      card.innerHTML = `
        <img src="${item.src}" alt="${item.title}">
        <div class="g-overlay">
          <span class="g-tag">${item.tag}</span>
          <h4 class="g-title">${item.title}</h4>
        </div>
      `;
      
      card.addEventListener('click', () => {
        openLightbox(index);
      });
      
      dynamicGallery.appendChild(card);
      revealObserver.observe(card);
    });
  }

  // Bind filter button click actions
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.getAttribute('data-filter'));
    });
  });

  // Render initially
  renderGallery('all');

  // ── Lightbox / Zoom Overlay
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = `
    <div class="lightbox-content">
      <button class="lightbox-close" aria-label="Close Lightbox">&times;</button>
      <button class="lightbox-nav lightbox-prev" aria-label="Previous Image">&#10094;</button>
      <img src="" alt="" class="lightbox-img">
      <div class="lightbox-caption">
        <span class="g-tag" style="margin-bottom:0.5rem; display:inline-block;"></span>
        <h4 style="margin:0; font-size:1.1rem; font-weight:500;"></h4>
      </div>
      <button class="lightbox-nav lightbox-next" aria-label="Next Image">&#10095;</button>
    </div>
  `;
  document.body.appendChild(lightbox);

  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const lightboxTag = lightbox.querySelector('.lightbox-caption .g-tag');
  const lightboxTitle = lightbox.querySelector('.lightbox-caption h4');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');

  function openLightbox(index) {
    currentImageIndex = index;
    updateLightbox();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  function updateLightbox() {
    const item = activeFilteredList[currentImageIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxTag.textContent = item.tag;
    lightboxTitle.textContent = item.title;
  }

  function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + activeFilteredList.length) % activeFilteredList.length;
    updateLightbox();
  }

  function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % activeFilteredList.length;
    updateLightbox();
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', prevImage);
  if (nextBtn) nextBtn.addEventListener('click', nextImage);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  });

  // ── Form submit integration
  const grievanceForm = document.getElementById('grievanceForm');
  if (grievanceForm) {
    grievanceForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('userName').value;
      const phone = document.getElementById('userPhone').value;
      const type = document.getElementById('msgType').value;
      const message = document.getElementById('userMsg').value;

      if (!name || !phone || !type || !message) {
        alert('कृपया सभी आवश्यक फ़ील्ड भरें (Please fill all required fields).');
        return;
      }

      // Display a beautiful mock success notification overlay
      const alertBox = document.createElement('div');
      alertBox.style.position = 'fixed';
      alertBox.style.top = '50%';
      alertBox.style.left = '50%';
      alertBox.style.transform = 'translate(-50%, -50%)';
      alertBox.style.background = 'var(--white)';
      alertBox.style.color = 'var(--ink)';
      alertBox.style.padding = '2.5rem';
      alertBox.style.borderRadius = '16px';
      alertBox.style.boxShadow = '0 10px 40px rgba(0,0,0,0.15), 0 0 0 1px var(--border)';
      alertBox.style.zIndex = '10001';
      alertBox.style.maxWidth = '450px';
      alertBox.style.width = '90%';
      alertBox.style.textAlign = 'center';
      alertBox.style.transition = 'all 0.3s ease';

      alertBox.innerHTML = `
        <div style="font-size: 3.5rem; margin-bottom: 1rem;">✅</div>
        <h3 style="font-family: var(--font-title-hindi), sans-serif; font-size: 1.5rem; font-weight: 700; margin-top: 0; color: var(--saffron); margin-bottom: 0.75rem;">सन्देश सुरक्षित प्राप्त हुआ!</h3>
        <p style="margin-bottom: 1.5rem; font-size: 0.95rem; line-height: 1.6; color: var(--ink-60);">प्रिय ${name}, आपका सन्देश/शिकायत जनसमस्या सेल में सुरक्षित दर्ज कर ली गई है। शीघ्र ही समीक्षा के उपरांत आपसे सम्पर्क किया जाएगा।</p>
        <button id="closeAlertBtn" class="btn btn-primary" style="padding: 0.65rem 2.5rem; font-size: 0.95rem; font-weight: 600; display: inline-flex; border: none; cursor: pointer; border-radius: var(--r-sm); background: var(--ink); color: var(--white); margin: 0 auto;">ठीक है</button>
      `;

      // Backdrop overlay
      const backdrop = document.createElement('div');
      backdrop.style.position = 'fixed';
      backdrop.style.top = '0';
      backdrop.style.left = '0';
      backdrop.style.width = '100%';
      backdrop.style.height = '100%';
      backdrop.style.background = 'rgba(15,23,42,0.6)';
      backdrop.style.backdropFilter = 'blur(4px)';
      backdrop.style.zIndex = '10000';
      
      document.body.appendChild(backdrop);
      document.body.appendChild(alertBox);

      const closeAlert = () => {
        if (alertBox.parentNode) document.body.removeChild(alertBox);
        if (backdrop.parentNode) document.body.removeChild(backdrop);
        grievanceForm.reset();
      };

      const closeAlertBtn = alertBox.querySelector('#closeAlertBtn');
      if (closeAlertBtn) closeAlertBtn.addEventListener('click', closeAlert);
      backdrop.addEventListener('click', closeAlert);
    });
  }
});
