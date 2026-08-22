/* =========================================================
   BANADO — Shared site behaviour
   ========================================================= */
(function(){
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    initNav();
    initReveal();
    initMagnetic();
    initHeroGlow();
    initTilt();
    initFaq();
    initConfig();
    initPortfolioFilter();
    initYear();
    initActiveLink();
    initEnquiryForm();
  });

  /* ---------- Sticky / glass nav + mobile menu ---------- */
  function initNav(){
    const nav = document.querySelector(".nav");
    const burger = document.querySelector(".nav-burger");
    const mobileMenu = document.querySelector(".mobile-menu");
    if(nav){
      const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 24);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive:true });
    }
    if(burger && mobileMenu){
      burger.addEventListener("click", () => {
        burger.classList.toggle("open");
        mobileMenu.classList.toggle("open");
        burger.setAttribute("aria-expanded", mobileMenu.classList.contains("open") ? "true" : "false");
        document.body.style.overflow = mobileMenu.classList.contains("open") ? "hidden" : "";
      });
      mobileMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
        burger.classList.remove("open");
        mobileMenu.classList.remove("open");
        document.body.style.overflow = "";
      }));
    }
  }

  function initActiveLink(){
    const path = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a, .mobile-menu a").forEach(a => {
      const href = a.getAttribute("href");
      if(href === path || (path === "" && href === "index.html")){
        a.classList.add("active");
      }
    });
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal(){
    const items = document.querySelectorAll(".reveal:not(.in)");
    if(!("IntersectionObserver" in window) || !items.length){
      items.forEach(el => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold:0.14, rootMargin:"0px 0px -60px 0px" });
    items.forEach((el, i) => {
      el.style.setProperty("--i", el.closest(".reveal-stagger") ? (i % 8) : 0);
      io.observe(el);
    });
  }

  /* ---------- Magnetic buttons ---------- */
  function initMagnetic(){
    if(window.matchMedia("(pointer: coarse)").matches) return;
    document.querySelectorAll(".btn").forEach(btn => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width/2;
        const y = e.clientY - r.top - r.height/2;
        btn.style.transform = `translate(${x*0.18}px, ${y*0.32}px)`;
      });
      btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });
  }

  /* ---------- Hero mouse-follow glow ---------- */
  function initHeroGlow(){
    const hero = document.querySelector(".hero");
    const glow = document.querySelector(".mouse-glow");
    if(!hero || !glow || window.matchMedia("(pointer: coarse)").matches) return;
    hero.addEventListener("mousemove", (e) => {
      const r = hero.getBoundingClientRect();
      glow.style.left = (e.clientX - r.left) + "px";
      glow.style.top = (e.clientY - r.top) + "px";
      glow.style.opacity = "1";
    });
    hero.addEventListener("mouseleave", () => { glow.style.opacity = "0"; });
  }

  /* ---------- 3D hover tilt + hero parallax (respects reduced motion) ---------- */
  function initTilt(){
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if(window.matchMedia("(pointer: coarse)").matches) return;

    document.querySelectorAll("[data-tilt]").forEach(el => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(-py*10).toFixed(2)}deg) rotateY(${(px*12).toFixed(2)}deg) translateY(-4px)`;
      });
      el.addEventListener("mouseleave", () => { el.style.transform = ""; });
    });

    const stage = document.querySelector(".orb-stage");
    if(stage){
      stage.addEventListener("mousemove", (e) => {
        const r = stage.getBoundingClientRect();
        const px = ((e.clientX - r.left) / r.width - 0.5) * 2;
        const py = ((e.clientY - r.top) / r.height - 0.5) * 2;
        stage.style.setProperty("--px", px.toFixed(3));
        stage.style.setProperty("--py", py.toFixed(3));
      });
      stage.addEventListener("mouseleave", () => {
        stage.style.setProperty("--px", 0);
        stage.style.setProperty("--py", 0);
      });
    }
  }

  /* ---------- FAQ accordion ---------- */
  function initFaq(){
    document.querySelectorAll(".faq-item").forEach(item => {
      const q = item.querySelector(".faq-q");
      if(!q) return;
      q.addEventListener("click", () => {
        const wasOpen = item.classList.contains("open");
        item.closest(".faq-list")?.querySelectorAll(".faq-item").forEach(i => i.classList.remove("open"));
        if(!wasOpen) item.classList.add("open");
      });
    });
  }

  /* ---------- Footer year ---------- */
  function initYear(){
    document.querySelectorAll("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });
  }

  /* ---------- Bind central siteConfig to the DOM ---------- */
  function initConfig(){
    if(typeof siteConfig === "undefined") return;

    // Primary WhatsApp
    const waNumber = (siteConfig.whatsapp || "").replace(/[^0-9]/g, "");
    document.querySelectorAll(".wa-cta").forEach(el => {
      if(waNumber){
        const text = el.getAttribute("data-wa-text") || "Hello BANADO, I'd like to know more about your services.";
        el.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
        el.classList.remove("is-hidden");
      } else {
        el.remove();
      }
    });

    // Secondary WhatsApp
    const waNumber2 = (siteConfig.whatsappSecondary || "").replace(/[^0-9]/g, "");
    document.querySelectorAll(".wa-cta-2").forEach(el => {
      if(waNumber2){
        const text = el.getAttribute("data-wa-text") || "Hello BANADO, I'd like to know more about your services.";
        el.href = `https://wa.me/${waNumber2}?text=${encodeURIComponent(text)}`;
        el.classList.remove("is-hidden");
      } else {
        el.remove();
      }
    });

    // Call links
    document.querySelectorAll(".call-cta").forEach(el => {
      if(waNumber){ el.href = `tel:+${waNumber}`; el.classList.remove("is-hidden"); }
      else { el.remove(); }
    });
    document.querySelectorAll(".call-cta-2").forEach(el => {
      if(waNumber2){ el.href = `tel:+${waNumber2}`; el.classList.remove("is-hidden"); }
      else { el.remove(); }
    });

    // Display text for phone numbers
    document.querySelectorAll("[data-phone-text]").forEach(el => {
      if(waNumber) el.textContent = "+" + waNumber.replace(/(\d{2})(\d{5})(\d{5})/, "$1 $2 $3");
    });
    document.querySelectorAll("[data-phone-text-2]").forEach(el => {
      if(waNumber2) el.textContent = "+" + waNumber2.replace(/(\d{2})(\d{5})(\d{5})/, "$1 $2 $3");
    });

    // Email
    document.querySelectorAll(".email-cta").forEach(el => {
      if(siteConfig.email){
        el.href = `mailto:${siteConfig.email}`;
        const valueEl = el.querySelector("[data-email-text]");
        if(valueEl) valueEl.textContent = siteConfig.email;
        el.classList.remove("is-hidden");
      } else {
        el.remove();
      }
    });

    // Social icons — hide individually when empty
    ["instagram","linkedin","youtube","github"].forEach(key => {
      document.querySelectorAll(`[data-social="${key}"]`).forEach(el => {
        if(siteConfig.social[key]){
          el.href = siteConfig.social[key];
          el.classList.remove("is-hidden");
        } else {
          el.remove();
        }
      });
    });

    // Founders
    bindFounder("founder", siteConfig.founder);
    bindFounder("cofounder", siteConfig.coFounder);

    // Services — cards, pricing, footer list, dropdown
    renderServices(siteConfig.services || []);

    // Portfolio grid (work.html + homepage teaser)
    renderProjects(siteConfig.projects || []);
  }

  function formatPrice(n){
    return "₹" + Number(n).toLocaleString("en-IN");
  }

  function bindFounder(prefix, data){
    if(!data) return;
    document.querySelectorAll(`[data-${prefix}="name"]`).forEach(el => el.textContent = data.name || "");
    document.querySelectorAll(`[data-${prefix}="role"]`).forEach(el => el.textContent = data.role || "");
    document.querySelectorAll(`[data-${prefix}="bio"]`).forEach(el => el.textContent = data.bio || "");
    document.querySelectorAll(`[data-${prefix}="photo"]`).forEach(el => { if(data.photo) el.src = data.photo; });
    document.querySelectorAll(`[data-${prefix}="skills"]`).forEach(el => {
      el.innerHTML = (data.skills || []).map(s => `<span class="tag">${s}</span>`).join("");
    });
    ["linkedin","github","instagram"].forEach(key => {
      document.querySelectorAll(`[data-${prefix}-social="${key}"]`).forEach(el => {
        if(data[key]){ el.href = data[key]; el.classList.remove("is-hidden"); }
        else { el.remove(); }
      });
    });
  }

  /* ---------- Services (cards / pricing / footer / dropdown) ---------- */
  function renderServices(services){
    if(!services.length) return;

    // "What We Build" service cards
    document.querySelectorAll("[data-services-grid]").forEach(grid => {
      grid.innerHTML = services.map(s => `
        <article class="card service-card reveal" data-tilt>
          <span class="service-card-num">${s.number}</span>
          <div class="icon-tile">${serviceIcon(s.id)}</div>
          <h3 class="h-md">${s.name}</h3>
          <p class="muted" style="margin-top:10px;">${s.tagline}</p>
          <ul class="service-feature-list">
            ${s.features.map(f => `<li>${f}</li>`).join("")}
          </ul>
          <div class="service-card-foot">
            <div>
              <span class="price-from">Starting from</span>
              <span class="price-amount">${formatPrice(s.price)}</span>
            </div>
            <a href="contact.html?service=${encodeURIComponent(s.name)}" class="btn btn-ghost btn-sm"><span>Get a Quote →</span></a>
          </div>
        </article>
      `).join("");
      initReveal();
    });

    // Pricing table
    document.querySelectorAll("[data-pricing-grid]").forEach(grid => {
      grid.innerHTML = services.map(s => `
        <div class="card price-card reveal">
          <span class="plan-name">${s.name}</span>
          <p class="plan-for">${s.tagline}</p>
          <div class="price-tag"><span class="price-from">Starting from</span><span class="price-amount">${formatPrice(s.price)}</span></div>
          <ul>
            ${s.features.slice(0,5).map(f => `<li><span class="check">✓</span> ${f}</li>`).join("")}
          </ul>
          <a href="contact.html?service=${encodeURIComponent(s.name)}" class="btn btn-ghost btn-block"><span>Get a Quote →</span></a>
        </div>
      `).join("");
      initReveal();
    });

    // Floating hero cards (4 orbit items)
    document.querySelectorAll("[data-orbit-services]").forEach(wrap => {
      wrap.innerHTML = services.map((s,i) => `
        <div class="orb-item oi-${i+1}" data-tilt>
          <div class="orb-item-glow"></div>
          <div class="icon-tile">${serviceIcon(s.id)}</div>
          <span>${s.shortName}</span>
        </div>
      `).join("");
    });

    // Footer services list
    document.querySelectorAll("[data-footer-services]").forEach(list => {
      list.innerHTML = services.map(s => `<a href="services.html">${s.name}</a>`).join("");
    });

    // Enquiry form dropdown
    document.querySelectorAll("[data-service-select]").forEach(select => {
      select.innerHTML = services.map(s => `<option value="${s.name}">${s.name}</option>`).join("");
      const params = new URLSearchParams(location.search);
      const preselect = params.get("service");
      if(preselect){
        const match = Array.from(select.options).find(o => o.value === preselect);
        if(match) select.value = preselect;
      }
    });
  }

  function serviceIcon(id){
    const icons = {
      "web-development": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M8 21h8"/></svg>`,
      "mobile-app-development": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18h2"/></svg>`,
      "qr-digital-menu": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM19 14v3M14 19h3M17.5 17.5h3.5v3.5"/></svg>`,
      "video-editing": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="2.5" y="5" width="14" height="14" rx="2"/><path d="M16.5 9.5l5-3v11l-5-3"/></svg>`
    };
    return icons[id] || "";
  }

  /* ---------- Portfolio ---------- */
  function renderProjects(projects){
    const grids = document.querySelectorAll("[data-project-grid]");
    if(!grids.length) return;
    grids.forEach(grid => {
      const empty = grid.parentElement.querySelector("[data-project-empty]") || document.querySelector("[data-project-empty]");
      if(!projects.length){
        grid.style.display = "none";
        if(empty) empty.style.display = "block";
        return;
      }
      if(empty) empty.style.display = "none";
      grid.style.display = "grid";
      grid.innerHTML = projects.map(p => `
        <article class="card project-card reveal" data-cat="${(p.category||'').toLowerCase()}">
          <div class="project-media">
            <img src="${p.image}" alt="${p.title}" loading="lazy">
          </div>
          <div class="project-body">
            ${p.isConcept ? '<span class="tag blue" style="margin-bottom:12px;">BANADO CONCEPT</span>' : ''}
            <h3 class="h-md">${p.title}</h3>
            <p class="muted" style="margin-top:8px;">${p.category || ""}</p>
            <p style="margin-top:14px;">${p.description || ""}</p>
            <div class="project-tech">${(p.technologies||[]).map(t => `<span class="tag">${t}</span>`).join("")}</div>
            <div class="project-links">
              ${p.liveUrl ? `<a class="text-link" href="${p.liveUrl}" target="_blank" rel="noopener">View Live Website →</a>` : ""}
              ${p.githubUrl ? `<a class="text-link" href="${p.githubUrl}" target="_blank" rel="noopener">View GitHub →</a>` : ""}
            </div>
          </div>
        </article>
      `).join("");
      initReveal();
    });
  }

  function initPortfolioFilter(){
    const bar = document.querySelector(".filter-bar");
    if(!bar) return;
    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if(!btn) return;
      bar.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.filter;
      document.querySelectorAll(".project-card").forEach(card => {
        card.style.display = (cat === "all" || card.dataset.cat === cat) ? "" : "none";
      });
    });
  }

  /* ---------- Enquiry form → WhatsApp handoff ---------- */
  function initEnquiryForm(){
    const form = document.getElementById("project-form");
    if(!form) return;
    form.addEventListener("submit", function(e){
      e.preventDefault();

      const name = (form.name?.value || "").trim();
      const phone = (form.phone?.value || "").trim();
      const email = (form.email?.value || "").trim();
      const service = (form.service?.value || "").trim();
      const budget = (form.budget?.value || "").trim();
      const details = (form.details?.value || "").trim();

      const message =
`Hello BANADO,
I would like to enquire about a project.

Name: ${name}
Phone: ${phone}
Email: ${email}
Service: ${service}
Budget: ${budget}
Project Details: ${details}

Please share the next steps and quotation.`;

      const waNumber = (typeof siteConfig !== "undefined" ? siteConfig.whatsapp : "").replace(/[^0-9]/g, "");
      const note = document.getElementById("form-note");

      if(waNumber){
        window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
      }
      if(note){ note.style.display = "block"; }
      form.reset();
    });
  }

})();
