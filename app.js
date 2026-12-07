// ==========================================================================
// Nitin Bharat Gadhave — Interactive Portfolio Script
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Toggle
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');

  const savedTheme = localStorage.getItem('nitin-portfolio-theme') || 'light';
  htmlEl.setAttribute('data-theme', savedTheme);
  themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

  themeToggle.addEventListener('click', () => {
    const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('nitin-portfolio-theme', next);
    themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
  });

  // 2. Mobile Menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // 3. Scroll Progress, Active Nav & Back-to-Top
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = `${scrolled}%`;

    let currentId = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) currentId = sec.getAttribute('id');
    });

    navItems.forEach(item => {
      item.classList.toggle('active', item.getAttribute('data-section') === currentId);
    });
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 4. Scroll Reveal
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // 5. Strengths Orbital Ring & Detail Panel
  const strengthsData = [
    {
      id: 'ownership',
      label: 'Ownership',
      title: 'End-to-End Architectural Ownership',
      summary: 'I take ideas from blank SRS/HLD blueprints all the way to live production systems—owning backend architecture, database schemas, UI workflows, and production support.',
      proof: 'Single-handedly architected and scaled the SIL Enterprise Service Hub (.NET 8 MVC, EF Core, MySQL) across 7 machinery divisions, 8 installation lines, and 4 AMC portals.',
      tags: ['ServiceReport Hub', '51 Controllers', 'HLD / LLD']
    },
    {
      id: 'invoice',
      label: 'Invoice & AR',
      title: 'SAP Invoicing & Cash-Flow Recovery',
      summary: 'I translate complex financial and accounting pain points into high-speed automated tracking systems with transparent audit trails.',
      proof: 'Engineered 9 role-based SAP Invoice & Accounts Receivable (AR) dashboards with a 0–100 overdue Risk Score algorithm, aging buckets, and 6-stage automated follow-ups—eliminating 15–45 day invoicing delays.',
      tags: ['InvoiceDashboard', '0–100 Risk Score', 'SAP AR Recovery']
    },
    {
      id: 'sap',
      label: 'SAP Integration',
      title: 'Enterprise ERP & Background Caching',
      summary: 'I build resilient, bidirectional API integrations that connect operational portals directly with SAP Business One without UI thread blocking.',
      proof: 'Integrated SAP B1 Service Layer (OData v4 REST APIs) with Sales Order linkage (BaseType == 17) and built SapCacheRefreshHostedService using .NET 8 PeriodicTimer—cutting dashboard load latency by 60%.',
      tags: ['SAP B1 Service Layer', 'OData v4', 'PeriodicTimer Cache']
    },
    {
      id: 'devops',
      label: 'Azure CI/CD',
      title: 'Zero-Downtime CI/CD Automation',
      summary: 'Shipping code reliably matters as much as writing it. I automate build validations, artifact packaging, and safe IIS deployments.',
      proof: 'Built multi-stage Azure Pipelines (azure-pipelines.yml) targeting IIS on Azure VMs with AppPool recycling and atomic robocopy mirroring—cutting release time from 1 hour to under 10 minutes.',
      tags: ['Azure DevOps', 'YAML Pipelines', 'IIS Automation']
    },
    {
      id: 'security',
      label: 'OWASP Security',
      title: 'Enterprise Security & Compliance',
      summary: 'Security isn’t an afterthought. I bake authentication, authorization, and anti-tampering protections directly into every endpoint.',
      proof: 'Enforced [ValidateAntiForgeryToken] across 147 of 162 POST endpoints, strict HTTP response headers (nosniff, SAMEORIGIN), Azure AD SSO (OIDC), JWT, and RBAC authorization.',
      tags: ['OWASP Top 10', 'Anti-CSRF', 'Azure AD SSO']
    },
    {
      id: 'database',
      label: 'DB & Mentoring',
      title: 'Sub-Second Queries & Team Leadership',
      summary: 'Clean schemas and mentored teams scale software long-term. I optimize database performance while guiding junior engineers.',
      proof: 'Designed idempotent MySQL indexing procedures (Database_Performance_Indexes.sql) cutting query latency by 35%+, mentored 2 junior engineers, and maintained 0 compiler errors across 51 controllers.',
      tags: ['MySQL 8.0 / SQL', 'PR Governance', 'Mentoring']
    }
  ];

  const orbitalNodesContainer = document.getElementById('orbitalNodes');
  const mobilePillsContainer = document.getElementById('strengthsMobilePills');
  const strengthDetail = document.getElementById('strengthDetail');
  let activeStrengthIdx = 0;

  function renderStrengths() {
    orbitalNodesContainer.innerHTML = '';
    mobilePillsContainer.innerHTML = '';

    const radius = 152;
    const center = 155;

    strengthsData.forEach((item, idx) => {
      const angle = ((idx * 60) - 90) * (Math.PI / 180);
      const x = center + radius * Math.cos(angle);
      const y = center + radius * Math.sin(angle);

      const nodeBtn = document.createElement('button');
      nodeBtn.type = 'button';
      nodeBtn.className = `orbital-node ${idx === activeStrengthIdx ? 'active' : ''}`;
      nodeBtn.style.left = `${x}px`;
      nodeBtn.style.top = `${y}px`;
      nodeBtn.textContent = item.label;
      nodeBtn.addEventListener('click', () => selectStrength(idx));
      orbitalNodesContainer.appendChild(nodeBtn);

      const pillBtn = document.createElement('button');
      pillBtn.type = 'button';
      pillBtn.className = idx === activeStrengthIdx ? 'active' : '';
      pillBtn.textContent = item.label;
      pillBtn.addEventListener('click', () => selectStrength(idx));
      mobilePillsContainer.appendChild(pillBtn);
    });

    const active = strengthsData[activeStrengthIdx];
    strengthDetail.innerHTML = `
      <div>
        <h3 class="strength-title">${active.title}</h3>
        <p class="strength-summary">${active.summary}</p>
        <div class="strength-proof-box">
          <strong>Proof from my work</strong>
          <span>${active.proof}</span>
        </div>
      </div>
      <div class="pill-row">
        ${active.tags.map(t => `<span class="pill">${t}</span>`).join('')}
      </div>
    `;
  }

  function selectStrength(idx) {
    activeStrengthIdx = idx;
    renderStrengths();
  }

  renderStrengths();

  // 6. Projects 2x2 Showcase Grid & Modal
  const projectsData = [
    {
      category: 'Core Enterprise Flagship',
      impact: '7 Divisions · 8 Lines',
      title: 'SIL Service Hub & Operations Portal',
      liveUrl: 'https://reports.silservice.in/',
      shortDesc: 'Centralized service-to-cash portal unifying machine registries, 8 commissioning lines, and breakdown ticketing across 7 industrial laser divisions nationwide.',
      fullDetails: [
        'Architected end-to-end on ASP.NET Core 8.0 MVC, EF Core, and MySQL 8.0 across 51 controllers with strict departmental segregation.',
        'Integrated SAP Business One Service Layer (OData v4) for real-time customer sync, closed call processing, and Sales Order linkage (BaseType == 17).',
        'Implemented Microsoft Graph API automated handover receipt emails with strict pre-send domain validation filters (ValidationPatterns).',
        'Standardized 26 high-contrast monochrome UI views and 18 B&W client handover print layouts.'
      ],
      tags: ['ASP.NET Core 8', 'C#', 'MySQL 8', 'SAP B1 OData', 'Azure AD SSO', 'MS Graph', 'Azure Pipelines']
    },
    {
      category: 'Finance, Billing & Collections',
      impact: '9 AR Dashboards · 0–100 Risk Score',
      title: 'SAP Invoice Tracking & AR Recovery Platform',
      liveUrl: 'https://reports.silservice.in/',
      shortDesc: 'Dedicated financial recovery & billing engine eliminating 15–45 day invoicing delays with 9 role-based Accounts Receivable dashboards, debtor risk scoring, and automated follow-ups.',
      fullDetails: [
        'Engineered 9 role-based AR recovery dashboards (InvoiceDashboard & ServiceAccountDashboard) tracking unpaid service invoices, billable vs. warranty items, customer disputes, and promise-to-pay commitments across overdue aging buckets.',
        'Formulated a composite dynamic Risk Score algorithm (0–100 weighted on overdue days and outstanding balances) to prioritize high-risk debtor accounts for financial controllers.',
        'Built persistent payment follow-up workflows (InvoiceFollowUp) tracking up to 6 automated reminder emails and phone contacts per invoice, driving systematic cash-flow recovery.',
        'Powered by high-speed SAP OData background caching (PeriodicTimer + IMemoryCache + NPoco) and direct Sales Order-to-Invoice linkage (BaseType == 17).'
      ],
      tags: ['ASP.NET Core 8', 'SAP OData Caching', 'NPoco', 'IMemoryCache', 'MySQL 8', 'Risk Scoring', 'MS Graph API']
    },
    {
      category: 'Customer Support & SLA Management',
      impact: 'Auto SAP Call ID · 100% Audit',
      title: 'Complaint & Ticket Lifecycle Portal',
      liveUrl: 'https://ticket.silservice.in/',
      shortDesc: 'Automated customer complaint management handling registration, technician dispatch, SLA escalation, and real-time SAP Call ID generation.',
      fullDetails: [
        'Engineered complete ticket lifecycle from client/admin registration, department routing, priority escalation, to digital customer closure.',
        'Integrated SAP APIs for instant automated SAP Call ID generation, eliminating manual coordination delays.',
        'Built granular Role-Based Access Control (Admin, Coordinator, Engineer) and full audit trails via ActivityLogService.'
      ],
      tags: ['ASP.NET Core', 'Web API', 'SAP API', 'SQL Server / MySQL', 'jQuery', 'Azure VM', 'IIS']
    },
    {
      category: 'Knowledge Management Platform',
      impact: '40% Faster Resolution',
      title: 'Tech Support Solution Dashboard',
      liveUrl: 'https://techsupport.silservice.in/',
      shortDesc: 'Centralized technical troubleshooting repository and analytics portal enabling support teams to resolve recurring machine breakdowns 40% faster.',
      fullDetails: [
        'Designed interactive dashboard and full-text searchable solution repository for field engineers.',
        'Built secure RESTful Web APIs for real-time breakdown diagnostics and equipment history lookup.',
        'Automated deployment environments and health monitoring using Azure DevOps agents and IIS AppPool management.'
      ],
      tags: ['ASP.NET Core MVC', 'Web API', 'SQL Server', 'Azure DevOps', 'CI/CD', 'IIS']
    }
  ];

  const projectsGrid = document.getElementById('projectsGrid');
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  projectsData.forEach((proj, idx) => {
    const card = document.createElement('article');
    card.className = 'card gradient-top-border project-card';
    card.innerHTML = `
      <div>
        <div class="project-top-row">
          <span class="project-cat">${proj.category}</span>
          <span class="project-impact-pill">${proj.impact}</span>
        </div>
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-desc">${proj.shortDesc}</p>
        <div class="pill-row">
          ${proj.tags.slice(0, 5).map(t => `<span class="pill">${t}</span>`).join('')}
        </div>
      </div>
      <div class="project-actions">
        <button type="button" class="project-btn" data-proj="${idx}">Explore more &rarr;</button>
        ${proj.liveUrl ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener" class="project-live-link">Live &nearr;</a>` : ''}
      </div>
    `;
    projectsGrid.appendChild(card);
  });

  projectsGrid.addEventListener('click', e => {
    const btn = e.target.closest('.project-btn');
    if (!btn) return;
    const proj = projectsData[Number(btn.getAttribute('data-proj'))];
    modalBody.innerHTML = `
      <div class="project-top-row" style="margin-bottom: 10px;">
        <span class="project-cat">${proj.category}</span>
        <span class="project-impact-pill">${proj.impact}</span>
      </div>
      <h3 class="project-title" style="font-size: 1.4rem; margin-bottom: 12px;">${proj.title}</h3>
      <p style="color: var(--muted); margin-bottom: 14px;">${proj.shortDesc}</p>
      <ul style="padding-left: 18px; display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; font-size: 0.92rem;">
        ${proj.fullDetails.map(d => `<li>${d}</li>`).join('')}
      </ul>
      <div class="pill-row" style="margin-bottom: 18px;">
        ${proj.tags.map(t => `<span class="pill">${t}</span>`).join('')}
      </div>
      ${proj.liveUrl
        ? `<a href="${proj.liveUrl}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Open Live Portal &nearr;</a> <small style="display:block; margin-top:6px; color: var(--muted);">Note: Enterprise production system (restricted internal access).</small>`
        : `<small style="color: var(--muted);">Internal enterprise financial module deployed on Azure VM / IIS.</small>`
      }
    `;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', e => {
    if (e.target === modal) closeModal();
  });

  // 7. Skills Grid
  const skillsData = [
    { icon: '⚙️', title: 'Backend & Core', items: ['C#', '.NET 8.0 / 6.0', 'ASP.NET Core MVC', 'RESTful Web APIs', 'Entity Framework Core', 'LINQ', 'Dependency Injection', 'NPoco'] },
    { icon: '💰', title: 'Finance, Invoice & ERP', items: ['SAP B1 Service Layer', 'OData v4 REST APIs', 'AR Recovery Dashboards', 'Risk Scoring (0–100)', 'BaseType 17 Linkage', 'InvoiceFollowUp'] },
    { icon: '☁️', title: 'Cloud & DevOps', items: ['Microsoft Azure', 'Azure VMs', 'Azure DevOps', 'CI/CD YAML Pipelines', 'Azure Repos', 'IIS WebAdministration', 'PowerShell', 'Git'] },
    { icon: '🛡️', title: 'Security & Compliance', items: ['OWASP Top 10', 'Anti-CSRF Enforcement', 'HTTP Security Headers', 'Azure AD SSO (OIDC)', 'JWT & RBAC', 'MS Graph API'] },
    { icon: '🗄️', title: 'Database & Performance', items: ['MySQL 8.0', 'SQL Server', 'Stored Procedures', 'Performance Indexing', 'Query Optimization', 'IMemoryCache', 'PeriodicTimer'] },
    { icon: '🎨', title: 'Frontend & UI', items: ['Razor Views (.cshtml)', 'JavaScript (ES6+)', 'jQuery', 'Bootstrap 5', 'HTML5', 'CSS3', 'B&W Print Templates'] },
    { icon: '📐', title: 'Architecture & Concepts', items: ['Clean Architecture', 'OOP & SOLID Principles', 'Design Patterns', 'HLD / LLD Blueprints', 'ERD & DFD', 'Docs-as-Code', 'Agile / SDLC'] },
    { icon: '🤝', title: 'Leadership & Beyond Code', items: ['Module Leadership', 'Mentoring Engineers', 'Code & PR Reviews', 'Sprint Planning', 'English', 'Hindi', 'Marathi'] }
  ];

  const skillsGrid = document.getElementById('skillsGrid');
  skillsData.forEach(group => {
    const card = document.createElement('div');
    card.className = 'card gradient-top-border skill-card';
    card.innerHTML = `
      <div class="skill-card-head">
        <span class="skill-icon">${group.icon}</span>
        <h3>${group.title}</h3>
      </div>
      <div class="pill-row">
        ${group.items.map(i => `<span class="pill">${i}</span>`).join('')}
      </div>
    `;
    skillsGrid.appendChild(card);
  });

  // 8. Interactive AI Assistant Widget
  const aiFab = document.getElementById('aiFab');
  const aiDrawer = document.getElementById('aiDrawer');
  const aiClose = document.getElementById('aiClose');
  const aiForm = document.getElementById('aiForm');
  const aiInput = document.getElementById('aiInput');
  const aiMessages = document.getElementById('aiMessages');
  const aiQuickChips = document.getElementById('aiQuickChips');

  aiFab.addEventListener('click', () => {
    const isOpen = aiDrawer.classList.toggle('open');
    aiDrawer.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen) aiInput.focus();
  });

  aiClose.addEventListener('click', () => {
    aiDrawer.classList.remove('open');
    aiDrawer.setAttribute('aria-hidden', 'true');
  });

  function getBotReply(query) {
    const q = query.toLowerCase();
    if (q.includes('invoice') || q.includes('ar') || q.includes('recovery') || q.includes('risk') || q.includes('billing') || q.includes('finance')) {
      return 'Nitin engineered the <strong>SAP Invoice Tracking &amp; Accounts Receivable (AR) Recovery Platform</strong>—featuring 9 role-based dashboards (<code>InvoiceDashboard</code>, <code>ServiceAccountDashboard</code>), a 0–100 overdue Risk Score algorithm, aging buckets, and 6-stage automated email/phone follow-up tracking (<code>InvoiceFollowUp</code>) powered by NPoco &amp; <code>IMemoryCache</code>.';
    }
    if (q.includes('stack') || q.includes('skill') || q.includes('.net') || q.includes('tech')) {
      return 'Nitin specializes in <strong>.NET 8.0 / 6.0, C#, ASP.NET Core MVC, RESTful Web APIs, EF Core, NPoco, SQL Server, MySQL 8.0, and Azure DevOps CI/CD</strong>, along with JavaScript, jQuery, and Bootstrap 5.';
    }
    if (q.includes('sap') || q.includes('erp') || q.includes('integration') || q.includes('cache')) {
      return 'He engineered bidirectional <strong>SAP Business One Service Layer (OData v4 REST APIs)</strong> integrations with Sales Order linkage (<code>BaseType == 17</code>) and built a .NET 8 <code>PeriodicTimer</code> background cache worker that reduced dashboard load latency by <strong>60%</strong>.';
    }
    if (q.includes('ci/cd') || q.includes('devops') || q.includes('azure') || q.includes('deploy')) {
      return 'Nitin built multi-stage <code>azure-pipelines.yml</code> CI/CD pipelines targeting IIS on Azure VMs, automating restore, publish, AppPool state management, and robocopy mirroring—cutting release time from 1 hour to <strong>under 10 minutes</strong>.';
    }
    if (q.includes('notice') || q.includes('location') || q.includes('join') || q.includes('pune') || q.includes('available')) {
      return 'Nitin is based in <strong>Pune, Maharashtra</strong> (open to Pune Hybrid/On-site or Remote). His notice period is <strong>negotiable (15–30 days)</strong> upon formal offer.';
    }
    if (q.includes('security') || q.includes('owasp') || q.includes('csrf') || q.includes('sso')) {
      return 'He hardened enterprise apps against <strong>OWASP Top 10</strong> vulnerabilities—enforcing Anti-CSRF across 147+ POST endpoints, strict HTTP security headers, <strong>Azure AD SSO (OIDC)</strong>, JWT, and RBAC.';
    }
    if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('hire') || q.includes('linkedin')) {
      return 'You can reach Nitin directly at <strong>nitinbgadhave2311@gmail.com</strong>, call <strong>+91 8208296096</strong>, or connect on <a href="https://www.linkedin.com/in/nitinbgadhave" target="_blank" style="color:var(--emerald);text-decoration:underline;">LinkedIn</a>.';
    }
    if (q.includes('education') || q.includes('degree') || q.includes('college')) {
      return 'Nitin holds an <strong>M.Sc. in Computer Science (73%, 2020)</strong> and <strong>B.Sc. in Entire Computer Science (59%, 2016)</strong> from Sangola College, Solapur University.';
    }
    return 'Nitin has <strong>3+ years of enterprise experience</strong> in .NET 8, SAP Invoice &amp; AR Recovery, Web API, and Azure DevOps CI/CD. Ask about his <em>Invoice &amp; AR system</em>, <em>tech stack</em>, <em>SAP/CI-CD projects</em>, or <em>notice period</em>!';
  }

  function handleUserQuestion(text) {
    if (!text.trim()) return;
    const userDiv = document.createElement('div');
    userDiv.className = 'ai-msg user';
    userDiv.textContent = text;
    aiMessages.appendChild(userDiv);

    const botDiv = document.createElement('div');
    botDiv.className = 'ai-msg bot';
    botDiv.innerHTML = getBotReply(text);
    aiMessages.appendChild(botDiv);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  aiForm.addEventListener('submit', e => {
    e.preventDefault();
    const val = aiInput.value;
    aiInput.value = '';
    handleUserQuestion(val);
  });

  aiQuickChips.addEventListener('click', e => {
    const btn = e.target.closest('button[data-q]');
    if (btn) handleUserQuestion(btn.getAttribute('data-q'));
  });
});
