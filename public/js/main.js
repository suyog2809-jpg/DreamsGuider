/* ==========================================================================
   DREAMSGUIDER MAIN LOGIC ENGINE
   Aesthetic Cursor, Typing, Particles Canvas, API submissions, dynamic courses
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Premium Loading Screen Fadeout
  const loader = document.getElementById('loader-screen');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
      }, 500);
    });
    // Fallback if load event takes too long
    setTimeout(() => {
      loader.style.opacity = '0';
      loader.style.visibility = 'hidden';
    }, 2000);
  }

  // 2. Custom Glowing Cursor
  const cursorInner = document.querySelector('.custom-cursor-inner');
  const cursorOuter = document.querySelector('.custom-cursor-outer');

  if (cursorInner && cursorOuter) {
    document.addEventListener('mousemove', (e) => {
      cursorInner.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      cursorOuter.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    });

    const hoverables = document.querySelectorAll('a, button, .btn, .faq-header, .filter-tab, [role="button"]');
    hoverables.forEach(item => {
      item.addEventListener('mouseenter', () => {
        cursorOuter.style.transform = 'translate3d(-50%, -50%, 0) scale(1.5)';
        cursorOuter.style.borderColor = 'var(--accent-blue)';
        cursorOuter.style.background = 'rgba(0, 242, 254, 0.05)';
      });
      item.addEventListener('mouseleave', () => {
        cursorOuter.style.transform = 'translate3d(-50%, -50%, 0) scale(1)';
        cursorOuter.style.borderColor = 'var(--accent-purple)';
        cursorOuter.style.background = 'transparent';
      });
    });
  }

  // 3. Scroll Progress Bar & Back-to-Top Button
  const progressBar = document.getElementById('scroll-progress-bar');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollTotal > 0) {
      const scrollPercent = (window.scrollY / scrollTotal) * 100;
      if (progressBar) progressBar.style.width = `${scrollPercent}%`;
    }

    if (backToTopBtn) {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('active');
      } else {
        backToTopBtn.classList.remove('active');
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 4. Sticky Navigation Bar & Mobile Drawer Toggler
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');

  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });

  if (menuToggle && navbar) {
    menuToggle.addEventListener('click', () => {
      navbar.classList.toggle('mobile-active');
    });
  }

  // Close mobile nav when clicking a link
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navbar) navbar.classList.remove('mobile-active');
    });
  });

  // 5. Dark & Light Mode Toggle
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;

  const currentTheme = localStorage.getItem('theme') || 'dark';
  body.setAttribute('data-theme', currentTheme);
  updateThemeIcon(currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      let theme = body.getAttribute('data-theme');
      let newTheme = theme === 'dark' ? 'light' : 'dark';
      body.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcon(newTheme);
      // Restart canvas particles with new theme colors
      initCanvasParticles();
    });
  }

  function updateThemeIcon(theme) {
    if (!themeToggle) return;
    if (theme === 'light') {
      themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
      themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
  }

  // 6. Live Typing Animation (Hero Subtitle)
  const typingElement = document.getElementById('typing-text');
  if (typingElement) {
    const phrases = ["Learn.", "Build.", "Practice.", "Get Internships.", "Get Hired."];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let delay = 150;

    function type() {
      const currentPhrase = phrases[phraseIndex];
      if (isDeleting) {
        typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        delay = 70;
      } else {
        typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        delay = 150;
      }

      if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        delay = 1200; // Pause at end of word
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 500;
      }

      setTimeout(type, delay);
    }
    setTimeout(type, 1000);
  }

  // 7. Interactive Custom Canvas Particles Background
  const canvas = document.createElement('canvas');
  canvas.id = 'particles-canvas';
  const container = document.getElementById('particles-js');
  if (container) {
    container.appendChild(canvas);
  }

  let particles = [];
  let animationFrameId;

  function initCanvasParticles() {
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    
    // Resize canvas
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });

    particles = [];
    const isDark = body.getAttribute('data-theme') === 'dark';
    const particleColor = isDark ? 'rgba(0, 242, 254, 0.25)' : 'rgba(2, 132, 199, 0.15)';
    const lineColor = isDark ? 'rgba(139, 92, 246, 0.04)' : 'rgba(124, 58, 237, 0.04)';
    const count = Math.min(Math.floor(window.innerWidth / 15), 80);

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1
      });
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update & Draw particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = particleColor;
        ctx.fill();
      });

      // Draw connections
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 0.8;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    }
    cancelAnimationFrame(animationFrameId);
    animate();
  }
  initCanvasParticles();

  // 8. Courses Search, Filters, and Dynamic Cards
  let allCourses = [];
  const coursesGrid = document.getElementById('courses-grid');
  const searchInput = document.getElementById('course-search');
  const filterTabs = document.querySelectorAll('.filter-tab');

  // Complete static course catalog with all domains requested
  const STATIC_COURSES = [
    { id:'c1', courseName:'Artificial Intelligence & Machine Learning', category:'AI & ML', duration:'6 Months', level:'Intermediate', fees:15000, description:'Build neural networks, deep learning pipelines, and production ML systems using TensorFlow & PyTorch.', projectsCount:5 },
    { id:'c2', courseName:'Generative AI & Large Language Models', category:'AI & ML', duration:'3 Months', level:'Advanced', fees:12000, description:'Master prompt engineering, LangChain, OpenAI API, and Gemini API to build AI-powered apps.', projectsCount:4 },
    { id:'c3', courseName:'Prompt Engineering & ChatGPT Tools', category:'AI & ML', duration:'2 Months', level:'Beginner', fees:6000, description:'Learn advanced prompt patterns, system design with GPT models, and AI productivity tools.', projectsCount:3 },
    { id:'c4', courseName:'Data Science & Analytics', category:'Data', duration:'5 Months', level:'Intermediate', fees:14000, description:'End-to-end data pipelines — data wrangling, EDA, predictive modeling, and storytelling with data.', projectsCount:6 },
    { id:'c5', courseName:'Data Engineering & Big Data', category:'Data', duration:'4 Months', level:'Advanced', fees:13000, description:'Design distributed data warehouses with Spark, Hadoop, Kafka, and modern orchestration tools.', projectsCount:5 },
    { id:'c6', courseName:'Power BI & Business Analytics', category:'Data', duration:'2 Months', level:'Beginner', fees:7000, description:'Build interactive dashboards, KPI reports, and DAX formulas for real business intelligence.', projectsCount:3 },
    { id:'c7', courseName:'Tableau Data Visualization', category:'Data', duration:'2 Months', level:'Beginner', fees:7000, description:'Create compelling visual stories from raw datasets using Tableau Desktop and Tableau Server.', projectsCount:3 },
    { id:'c8', courseName:'MERN Stack Development', category:'Web Development', duration:'4 Months', level:'Intermediate', fees:12000, description:'Build full-stack web applications using MongoDB, Express.js, React.js, and Node.js.', projectsCount:6 },
    { id:'c9', courseName:'MEAN Stack Development', category:'Web Development', duration:'4 Months', level:'Intermediate', fees:12000, description:'Enterprise-grade web apps with MongoDB, Express, Angular, and Node.js.', projectsCount:5 },
    { id:'c10', courseName:'React.js & Next.js', category:'Web Development', duration:'3 Months', level:'Intermediate', fees:9000, description:'Component architecture, hooks, SSR, SSG, and full deployment pipelines with Next.js.', projectsCount:4 },
    { id:'c11', courseName:'Angular Framework', category:'Web Development', duration:'3 Months', level:'Intermediate', fees:9000, description:'TypeScript-driven SPAs with Angular modules, services, routing, and HTTP clients.', projectsCount:4 },
    { id:'c12', courseName:'Vue.js Development', category:'Web Development', duration:'3 Months', level:'Beginner', fees:8000, description:'Build reactive user interfaces with Vue 3, Pinia, and Vue Router for scalable SPAs.', projectsCount:4 },
    { id:'c13', courseName:'Frontend Web Development', category:'Web Development', duration:'3 Months', level:'Beginner', fees:8000, description:'Master HTML5, CSS3, JavaScript ES6+, and responsive design for pixel-perfect interfaces.', projectsCount:4 },
    { id:'c14', courseName:'Backend & REST API Development', category:'Web Development', duration:'3 Months', level:'Intermediate', fees:9000, description:'Node.js, Express.js, JWT auth, rate limiting, caching, and production API deployments.', projectsCount:5 },
    { id:'c15', courseName:'Java Full Stack', category:'Java', duration:'5 Months', level:'Intermediate', fees:13000, description:'Spring Boot backend, Thymeleaf/React frontend, and enterprise-grade Java deployment patterns.', projectsCount:5 },
    { id:'c16', courseName:'Spring Boot & Microservices', category:'Java', duration:'4 Months', level:'Advanced', fees:12000, description:'Design microservices, REST APIs, service discovery, and API gateways with Spring Cloud.', projectsCount:5 },
    { id:'c17', courseName:'PHP Laravel Framework', category:'Web Development', duration:'3 Months', level:'Intermediate', fees:9000, description:'Build full-stack PHP apps with Laravel Eloquent ORM, Blade templates, and queue workers.', projectsCount:4 },
    { id:'c18', courseName:'Python Programming', category:'Programming', duration:'2 Months', level:'Beginner', fees:6000, description:'Python fundamentals, OOP, file I/O, and libraries like NumPy, Pandas, and Matplotlib.', projectsCount:3 },
    { id:'c19', courseName:'C Programming', category:'Programming', duration:'2 Months', level:'Beginner', fees:5000, description:'Master pointers, memory management, data structures, and systems-level C programming.', projectsCount:3 },
    { id:'c20', courseName:'C++ Programming', category:'Programming', duration:'2 Months', level:'Beginner', fees:5000, description:'Object-oriented C++ including STL, templates, and competitive programming patterns.', projectsCount:3 },
    { id:'c21', courseName:'Java Programming', category:'Java', duration:'2 Months', level:'Beginner', fees:6000, description:'Java SE foundations — OOP, collections, generics, exception handling, and multithreading.', projectsCount:3 },
    { id:'c22', courseName:'DevOps Engineering', category:'Cloud & DevOps', duration:'4 Months', level:'Advanced', fees:14000, description:'Git, CI/CD, Docker, Kubernetes, Terraform, and full pipeline automation with GitHub Actions.', projectsCount:5 },
    { id:'c23', courseName:'AWS Cloud Computing', category:'Cloud & DevOps', duration:'3 Months', level:'Intermediate', fees:12000, description:'EC2, S3, Lambda, RDS, VPC, and IAM — prepare for AWS Cloud Practitioner certification.', projectsCount:4 },
    { id:'c24', courseName:'Microsoft Azure', category:'Cloud & DevOps', duration:'3 Months', level:'Intermediate', fees:12000, description:'Deploy and manage enterprise workloads on Azure VMs, Blob Storage, and AKS clusters.', projectsCount:4 },
    { id:'c25', courseName:'Google Cloud Platform', category:'Cloud & DevOps', duration:'3 Months', level:'Intermediate', fees:12000, description:'GCP compute, storage, BigQuery, and Kubernetes Engine for cloud-native architectures.', projectsCount:4 },
    { id:'c26', courseName:'Docker & Kubernetes', category:'Cloud & DevOps', duration:'2 Months', level:'Advanced', fees:9000, description:'Containerize applications, manage pods, configure Helm charts, and set up production Kubernetes.', projectsCount:4 },
    { id:'c27', courseName:'Linux Administration', category:'Cloud & DevOps', duration:'2 Months', level:'Intermediate', fees:7000, description:'Shell scripting, process management, networking, and security hardening for Linux servers.', projectsCount:3 },
    { id:'c28', courseName:'Git & GitHub Mastery', category:'Cloud & DevOps', duration:'1 Month', level:'Beginner', fees:4000, description:'Version control workflows, branching strategies, pull requests, and open-source contribution.', projectsCount:2 },
    { id:'c29', courseName:'CI/CD Pipelines', category:'Cloud & DevOps', duration:'2 Months', level:'Advanced', fees:8000, description:'Build automated test and deploy pipelines using Jenkins, GitHub Actions, and ArgoCD.', projectsCount:3 },
    { id:'c30', courseName:'Cyber Security & Ethical Hacking', category:'Security', duration:'4 Months', level:'Intermediate', fees:14000, description:'Penetration testing, vulnerability assessment, network defense, and OWASP Top 10 mitigations.', projectsCount:5 },
    { id:'c31', courseName:'Flutter Development', category:'Mobile', duration:'3 Months', level:'Intermediate', fees:10000, description:'Build beautiful cross-platform iOS/Android apps with Flutter, Dart, and Firebase backend.', projectsCount:4 },
    { id:'c32', courseName:'Android Development', category:'Mobile', duration:'3 Months', level:'Intermediate', fees:10000, description:'Native Android development with Kotlin, Jetpack Compose, Retrofit, and Room database.', projectsCount:4 },
    { id:'c33', courseName:'React Native', category:'Mobile', duration:'3 Months', level:'Intermediate', fees:10000, description:'Cross-platform mobile apps using React Native, Expo, and Redux for state management.', projectsCount:4 },
    { id:'c34', courseName:'UI/UX Design', category:'Design', duration:'3 Months', level:'Beginner', fees:9000, description:'User research, wireframing, prototyping in Figma, design systems, and usability testing.', projectsCount:4 },
    { id:'c35', courseName:'Software Testing & QA', category:'Testing', duration:'2 Months', level:'Beginner', fees:7000, description:'Manual test cases, bug reports, test plans, and quality assurance lifecycle management.', projectsCount:3 },
    { id:'c36', courseName:'Automation Testing (Selenium)', category:'Testing', duration:'3 Months', level:'Intermediate', fees:9000, description:'Selenium WebDriver, TestNG, Page Object Model, and BDD framework with Cucumber.', projectsCount:4 },
    { id:'c37', courseName:'Blockchain Development', category:'Blockchain', duration:'4 Months', level:'Advanced', fees:14000, description:'Smart contracts with Solidity, Ethereum, IPFS, Web3.js, and decentralized app architecture.', projectsCount:4 },
    { id:'c38', courseName:'SQL & Database Design', category:'Database', duration:'2 Months', level:'Beginner', fees:6000, description:'SQL queries, joins, stored procedures, indexing, and database normalization best practices.', projectsCount:3 },
    { id:'c39', courseName:'MongoDB & NoSQL', category:'Database', duration:'2 Months', level:'Beginner', fees:6000, description:'Document-oriented schema design, aggregation pipelines, indexing, and Atlas cloud deployments.', projectsCount:3 },
    { id:'c40', courseName:'PostgreSQL Advanced', category:'Database', duration:'2 Months', level:'Intermediate', fees:7000, description:'Advanced SQL, window functions, performance tuning, partitioning, and replication strategies.', projectsCount:3 },
    { id:'c41', courseName:'Firebase & Real-time Apps', category:'Database', duration:'1 Month', level:'Beginner', fees:5000, description:'Real-time databases, Firestore, authentication, cloud functions, and hosting with Firebase.', projectsCount:2 },
    { id:'c42', courseName:'Digital Marketing & SEO', category:'Marketing', duration:'2 Months', level:'Beginner', fees:6000, description:'Google Ads, SEO strategy, social media marketing, email campaigns, and analytics dashboards.', projectsCount:3 },
    { id:'c43', courseName:'Graphic Designing', category:'Design', duration:'2 Months', level:'Beginner', fees:7000, description:'Visual identity design, typography, color theory, and brand assets using Canva & Photoshop.', projectsCount:3 },
    { id:'c44', courseName:'Video Editing', category:'Design', duration:'2 Months', level:'Beginner', fees:7000, description:'Professional video editing, color grading, transitions, and motion graphics for digital media.', projectsCount:3 },
    { id:'c45', courseName:'Internet of Things (IoT)', category:'Embedded', duration:'3 Months', level:'Intermediate', fees:10000, description:'Arduino, Raspberry Pi, sensor integration, MQTT protocol, and cloud IoT platforms.', projectsCount:4 },
    { id:'c46', courseName:'Embedded Systems', category:'Embedded', duration:'3 Months', level:'Intermediate', fees:10000, description:'Microcontroller programming, real-time OS, hardware-software co-design, and firmware development.', projectsCount:4 },
    { id:'c47', courseName:'Computer Networking', category:'Security', duration:'2 Months', level:'Intermediate', fees:7000, description:'TCP/IP, OSI model, routing, switching, VLANs, and network troubleshooting for engineers.', projectsCount:3 },
    { id:'c48', courseName:'System Design & Architecture', category:'Programming', duration:'2 Months', level:'Advanced', fees:10000, description:'High-level and low-level design, load balancing, caching, CAP theorem, and scalable system patterns.', projectsCount:3 },
    { id:'c49', courseName:'Node.js & Express.js', category:'Web Development', duration:'2 Months', level:'Intermediate', fees:8000, description:'Server-side JavaScript with Node.js, middleware patterns, WebSockets, and production deployment.', projectsCount:4 },
    { id:'c50', courseName:'Web Development Bootcamp', category:'Web Development', duration:'6 Months', level:'Beginner', fees:16000, description:'Full-stack web development bootcamp — HTML, CSS, JS, React, Node, and MongoDB from scratch.', projectsCount:8 },
  ];

  async function loadCourses() {
    try {
      const res = await fetch('/api/courses');
      if (!res.ok) throw new Error('API unavailable');
      const data = await res.json();
      if (data && data.length > 0) {
        allCourses = data;
      } else {
        allCourses = STATIC_COURSES;
      }
    } catch (err) {
      console.info("Running in offline mode — using static course catalog.");
      allCourses = STATIC_COURSES;
    }
    renderCourses(allCourses);
  }

  function renderCourses(courses) {
    if (!coursesGrid) return;
    coursesGrid.innerHTML = '';

    if (courses.length === 0) {
      coursesGrid.innerHTML = '<div class="glass-card" style="grid-column: 1/-1; padding: 40px; text-align: center; color: var(--text-muted);">No domains found matching search query.</div>';
      return;
    }

    courses.forEach(c => {
      const card = document.createElement('div');
      card.className = 'course-card glass-card';
      card.innerHTML = `
        <span class="course-badge">${c.level}</span>
        <h3 class="course-title">${c.courseName}</h3>
        <p class="course-desc">${c.description}</p>
        <div class="course-meta">
          <div class="meta-item"><i class="far fa-clock"></i> <span>${c.duration}</span></div>
          <div class="meta-item"><i class="far fa-user"></i> <span>Mentor led</span></div>
          <div class="meta-item"><i class="fas fa-project-diagram"></i> <span>${c.projectsCount || 5} live projects</span></div>
          <div class="meta-item"><i class="fas fa-award"></i> <span>Certified</span></div>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:auto;">
          <span style="font-weight:700; color:var(--accent-blue);">₹${c.fees.toLocaleString()}</span>
          <a href="/portal?enroll=${c.id || c._id}" class="btn btn-primary" style="padding: 8px 16px; font-size: 0.85rem;">Enroll Now</a>
        </div>
      `;
      coursesGrid.appendChild(card);
    });
  }

  if (coursesGrid) {
    loadCourses();

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const activeTab = document.querySelector('.filter-tab.active');
        const category = activeTab ? activeTab.dataset.filter : 'all';
        
        filterAndRender(query, category);
      });
    }

    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        const query = searchInput ? searchInput.value.toLowerCase() : '';
        const category = tab.dataset.filter;
        
        filterAndRender(query, category);
      });
    });
  }

  function filterAndRender(query, category) {
    const filtered = allCourses.filter(c => {
      const matchQuery = c.courseName.toLowerCase().includes(query) || c.description.toLowerCase().includes(query);
      const matchCategory = category === 'all' || c.category.toLowerCase().includes(category.toLowerCase());
      return matchQuery && matchCategory;
    });
    renderCourses(filtered);
  }

  // 9. Success Stories Testimonial Slider Controls
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  let currentSlide = 0;

  function showSlide(index) {
    if (slides.length === 0) return;
    slides.forEach(s => s.classList.remove('active'));
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
  }

  if (prevBtn && nextBtn && slides.length > 0) {
    showSlide(currentSlide);
    prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
    nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
    
    // Auto-advance slide every 8 seconds
    setInterval(() => {
      showSlide(currentSlide + 1);
    }, 8000);
  }

  // 10. FAQ Accordion Action
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    const bodyEl = item.querySelector('.faq-body');
    
    if (header && bodyEl) {
      header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close other items
        faqItems.forEach(otherItem => {
          otherItem.classList.remove('active');
          const otherBody = otherItem.querySelector('.faq-body');
          if (otherBody) otherBody.style.maxHeight = '0';
        });

        if (!isActive) {
          item.classList.add('active');
          bodyEl.style.maxHeight = bodyEl.scrollHeight + 'px';
        } else {
          item.classList.remove('active');
          bodyEl.style.maxHeight = '0';
        }
      });
    }
  });

  // 11. Contact Message Form API Submit
  const contactForm = document.getElementById('dreams-contact-form');
  const contactMessageStatus = document.getElementById('contact-status');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = {
        name: document.getElementById('contact-name').value,
        email: document.getElementById('contact-email').value,
        phone: document.getElementById('contact-phone').value,
        subject: document.getElementById('contact-subject').value,
        message: document.getElementById('contact-message').value
      };

      if (contactMessageStatus) {
        contactMessageStatus.style.display = 'block';
        contactMessageStatus.className = 'status-badge status-review';
        contactMessageStatus.textContent = 'Submitting query...';
      }

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const data = await res.json();
        
        if (res.ok) {
          contactForm.reset();
          if (contactMessageStatus) {
            contactMessageStatus.className = 'status-badge status-accepted';
            contactMessageStatus.textContent = data.message;
          }
        } else {
          if (contactMessageStatus) {
            contactMessageStatus.className = 'status-badge status-rejected';
            contactMessageStatus.textContent = data.error || 'Failed to submit form.';
          }
        }
      } catch (err) {
        if (contactMessageStatus) {
          contactMessageStatus.className = 'status-badge status-rejected';
          contactMessageStatus.textContent = 'API systems are offline. Please try again.';
        }
      }
    });
  }

  // 12. Interactive AI Chat Assistant panel
  const chatToggleBtn = document.getElementById('chat-toggle');
  const chatWindow = document.getElementById('chat-window');
  const closeChatBtn = document.getElementById('close-chat');
  const chatInput = document.getElementById('chat-input');
  const sendChatBtn = document.getElementById('send-chat');
  const chatMessagesList = document.getElementById('chat-messages');

  if (chatToggleBtn && chatWindow) {
    chatToggleBtn.addEventListener('click', () => {
      chatWindow.classList.toggle('active');
      if (chatWindow.classList.contains('active')) {
        chatInput.focus();
      }
    });
  }

  if (closeChatBtn && chatWindow) {
    closeChatBtn.addEventListener('click', () => {
      chatWindow.classList.remove('active');
    });
  }

  async function handleSendChat() {
    if (!chatInput || !chatMessagesList) return;
    const text = chatInput.value.trim();
    if (!text) return;

    // Append user message
    appendChatMessage(text, 'message-user');
    chatInput.value = '';

    // Append thinking skeleton
    const thinkingId = 'bot-thinking-' + Date.now();
    const thinkingMessage = document.createElement('div');
    thinkingMessage.id = thinkingId;
    thinkingMessage.className = 'chat-message message-bot';
    thinkingMessage.textContent = 'Typing...';
    chatMessagesList.appendChild(thinkingMessage);
    chatMessagesList.scrollTop = chatMessagesList.scrollHeight;

    try {
      const res = await fetch('/api/chat-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });
      const data = await res.json();
      
      // Remove thinking
      const thinkingEl = document.getElementById(thinkingId);
      if (thinkingEl) thinkingEl.remove();

      if (res.ok) {
        appendChatMessage(data.reply, 'message-bot');
      } else {
        appendChatMessage('Systems are offline. Please call +91 7499109845.', 'message-bot');
      }
    } catch (err) {
      const thinkingEl = document.getElementById(thinkingId);
      if (thinkingEl) thinkingEl.remove();
      appendChatMessage('AI Service Connection Timeout. Learn. Build. Graduate!', 'message-bot');
    }
  }

  function appendChatMessage(msg, className) {
    if (!chatMessagesList) return;
    const item = document.createElement('div');
    item.className = `chat-message ${className}`;
    item.textContent = msg;
    chatMessagesList.appendChild(item);
    chatMessagesList.scrollTop = chatMessagesList.scrollHeight;
  }

  if (sendChatBtn && chatInput) {
    sendChatBtn.addEventListener('click', handleSendChat);
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleSendChat();
    });
  }

  // 13. Newsletter Form
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailVal = newsletterForm.querySelector('input').value;
      try {
        const res = await fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: emailVal })
        });
        const data = await res.json();
        alert(data.message || data.error);
        if (res.ok) newsletterForm.reset();
      } catch (err) {
        alert("Subscription complete!");
      }
    });
  }

  // 14. Animated Timeline Reveal on scroll
  const workflowItems = document.querySelectorAll('.workflow-item');
  function revealTimeline() {
    workflowItems.forEach(item => {
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        item.classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', revealTimeline);
  revealTimeline();
});
