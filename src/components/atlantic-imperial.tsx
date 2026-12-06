"use client";

import { useEffect, useState } from "react";

export function AtlanticImperial() {
  const [activePlan, setActivePlan] = useState("4bhk");
  const [activeViews, setActiveViews] = useState<Record<string, "2d" | "3d">>({ "4bhk": "2d", "3bhk": "2d", "2bhk": "2d" });
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
    const [formValues, setFormValues] = useState({ name: "", phone: "", email: "", property: "", unit: "", visit: "", message: "" });

  useEffect(() => {
    const navbar = document.getElementById("navbar");
    const updateNavbar = () => navbar?.classList.toggle("scrolled", window.scrollY > 60);
    const updateActiveLink = () => {
      let current = "";
      document.querySelectorAll<HTMLElement>("section[id]").forEach((section) => {
        if (window.scrollY >= section.offsetTop - 140) current = section.id;
      });
      document.querySelectorAll<HTMLAnchorElement>(".nav-links a").forEach((anchor) => {
        anchor.style.color = anchor.getAttribute("href") === "#" + current
          ? (navbar?.classList.contains("scrolled") ? "var(--green)" : "var(--gold-light)") : "";
      });
    };
    window.addEventListener("scroll", updateNavbar, { passive: true });
    window.addEventListener("scroll", updateActiveLink, { passive: true });
    updateNavbar();
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.10, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach((el) => revealObserver.observe(el));
    const floatingCta = document.querySelector<HTMLElement>(".floating-cta");
    const contactSection = document.getElementById("contact");
    const ctaObserver = floatingCta && contactSection ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        floatingCta.style.opacity = entry.isIntersecting ? "0" : "1";
        floatingCta.style.pointerEvents = entry.isIntersecting ? "none" : "auto";
      });
    }, { threshold: 0.2 }) : null;
    if (ctaObserver && contactSection) ctaObserver.observe(contactSection);
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setLightboxImage(null); };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", updateNavbar);
      window.removeEventListener("scroll", updateActiveLink);
      revealObserver.disconnect();
      ctaObserver?.disconnect();
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const closeMenu = () => { setMenuOpen(false); document.body.style.overflow = ""; };
  const toggleMenu = () => setMenuOpen((open) => {
    document.body.style.overflow = open ? "" : "hidden";
    return !open;
  });
  const switchView = (flat: string, view: "2d" | "3d") => setActiveViews((current) => ({ ...current, [flat]: view }));
  const handleEnquiry = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formValues.name.trim() || !formValues.phone.trim()) return;
    const enquiry = [
      "Atlantic Imperial Website Enquiry",
      `Name: ${formValues.name.trim()}`,
      `Phone: ${formValues.phone.trim()}`,
      `Email: ${formValues.email.trim() || "Not provided"}`,
      `Property interest: ${formValues.property || "Not selected"}`,
      `Unit / space type: ${formValues.unit || "Not selected"}`,
      `Preferred visit date: ${formValues.visit || "Not selected"}`,
      `Message: ${formValues.message.trim() || "None"}`,
    ].join("\\n");
    const whatsappUrl = `https://wa.me/918827771847?text=${encodeURIComponent(enquiry)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <nav id="navbar">
        <div className="nav-logo">
          <span className="brand-main">Atlantic</span>
          <span className="brand-sub">Imperial · Diwan Construction</span>
        </div>
        <button type="button" className="nav-toggle" id="navToggle" aria-label="Menu" aria-expanded={menuOpen} onClick={toggleMenu}>
          <span></span><span></span><span></span>
        </button>
        <ul className={`nav-links${menuOpen ? " open" : ""}`} id="navLinks">
          <li><a href="#about" onClick={closeMenu}>About</a></li>
          <li><a href="#mall" onClick={closeMenu}>Atlantic Mall</a></li>
          <li><a href="#floorplans" onClick={closeMenu}>Floor Plans</a></li>
          <li><a href="#amenities" onClick={closeMenu}>Amenities</a></li>
          <li><a href="#specs" onClick={closeMenu}>Specs</a></li>
          <li><a href="#location" onClick={closeMenu}>Location</a></li>
          <li><a href="#contact" className="nav-cta" onClick={closeMenu}>Enquire Now</a></li>
        </ul>
      </nav>

      <section id="hero">
        <div className="hero-bg" style={{ backgroundImage: "url(\'/images/hero.jpg\')" }} />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-eyebrow">Diwan Construction · A Vidhani Group Venture</p>
          <h1 className="hero-title"><span className="hero-title-italic">Atlantic</span>{" "}Imperial</h1>
          <p className="hero-subtitle">Imperial Towers · Torwa, Bilaspur</p>
          <p className="hero-tagline">Step into your dream community</p>
          <div className="hero-actions">
            <a href="#floorplans" className="btn-primary">Explore Homes</a>
            <a href="#contact" className="btn-outline">Book a Site Visit</a>
            <a href="/brochure/atlantic-imperial-brochure.pdf" className="btn-outline" target="_blank" rel="noopener">View Brochure</a>
            <a href="/brochure/atlantic-imperial-brochure.pdf" className="btn-outline" download="Atlantic_Imperial_Brochure.pdf">⬇ Download Brochure</a>
          </div>
        </div>
        <div className="hero-stats">
          <div className="hero-stat"><div className="hero-stat-num">2/3/4</div><div className="hero-stat-label">BHK Options</div></div>
          <div className="hero-stat-divider" />
          <div className="hero-stat"><div className="hero-stat-num">30+</div><div className="hero-stat-label">Amenities</div></div>
          <div className="hero-stat-divider" />
          <div className="hero-stat"><div className="hero-stat-num">G+10</div><div className="hero-stat-label">Floors</div></div>
        </div>
        <div className="hero-scroll"><div className="scroll-line" /><span>Scroll</span></div>
      </section>

      <section id="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-text-col reveal-left">
              <p className="section-label">About Vidhani Group</p>
              <h2 className="section-title">A Legacy of Business.<br /><em>A Vision for Bilaspur.</em></h2>
              <div className="divider" />
              <p className="section-body">Vidhani Group is one of the renowned and pioneering business families in Bilaspur, with interests across multiple businesses. Building on this legacy, the group now presents Atlantic Imperial.</p>
              <p className="section-body" style={{ marginTop: 16 }}>Atlantic Imperial is Bilaspur’s first mixed-development commercial-cum-residential project, bringing together luxurious lifestyle apartments and the connected Atlantic Mall.</p>
              <p className="section-body" style={{ marginTop: 16 }}>Situated in the heart of the city at Gurunanak Chowk, Torwa, Bilaspur, the project brings residential living and commercial opportunities together at a prominent city location.</p>
              <a href="#contact" className="btn-primary">Enquire Now</a>
            </div>
            <div className="about-img-col reveal-right">
              <div className="about-img-wrap">
                <img src="/images/hero.jpg" alt="Atlantic Imperial mixed-use development in Bilaspur" className="about-img-main" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="director" className="director-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-img-col reveal-left">
              <div className="about-img-wrap">
                <img src="/images/director.jpg" alt="Mr. Manish Vidhani, Director" className="about-img-main" />
              </div>
            </div>
            <div className="about-text-col reveal-right">
              <p className="section-label">About the Director</p>
              <h2 className="section-title">Mr. Manish Vidhani<br /><em>Leadership &amp; Vision</em></h2>
              <div className="divider" />
              <p className="section-body">Mr. Manish Vidhani is a dynamic, forward-thinking leader with a vision for the future. He is involved in multiple businesses and brings extensive experience in building-material manufacturing and transportation.</p>
              <p className="section-body" style={{ marginTop: 16 }}>His vision for the real estate business is futuristic, modern and driven by a passion for delivering unique, meaningful experiences.</p>
              <p className="section-body" style={{ marginTop: 16 }}>He has led the operational functions of the Atlantic Imperial project while also contributing to the management of the family’s other businesses.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="project-film" className="project-film-section">
        <div className="container project-film-grid">
          <div className="project-film-copy reveal-left">
            <p className="section-label">Discover Atlantic Imperial</p>
            <h2 className="section-title">Experience the<br /><em>Atlantic Imperial Lifestyle</em></h2>
            <div className="divider" />
            <p className="section-body">Explore the vision behind Bilaspur’s landmark mixed-development destination. From premium residences and Atlantic Mall to lifestyle spaces, fitness and leisure amenities, discover the many experiences brought together at Atlantic Imperial.</p>
            <a href="#contact" className="btn-primary">Enquire Now</a>
          </div>
          <div className="project-film-media reveal-right">
            <video className="project-film-video" controls playsInline preload="metadata" poster="/images/hero.jpg" aria-label="Atlantic Imperial project presentation video">
              <source src="/videos/atlantic-imperial-project.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

            <div className="split-section reveal">
        <div className="split-img"><img src="/images/Front_View2.jpeg" alt="Atlantic Imperial Aerial View" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div>
        <div className="split-content dark">
          <p className="section-label">The Vision</p>
          <h2 className="section-title" style={{ color: "white" }}>A Location That<br /><em style={{ color: "var(--gold-light)" }}>Radiates Prestige</em></h2>
          <div className="divider" />
          <p className="section-body" style={{ color: "rgba(255,255,255,0.72)" }}>Diwan Construction has always dreamed of a paradise where existence is meaningful and positive. Atlantic Imperial is a place where you experience an amalgamation of Peace &amp; Prosperity.</p>
          <p className="section-body" style={{ color: "rgba(255,255,255,0.72)", marginTop: 16 }}>Connected with a flowing river, mountain ranges, and picturesque surroundings — the area offers all types of urban comfort alongside natural beauty, making it an ideal choice for investment and living.</p>
          <div className="vision-tags"><span>RERA: PCGRERA200923001676</span><span>Bilaspur, Chhattisgarh</span></div>
        </div>
      </div>

      <div className="gallery-section">
        <div className="gallery-strip">
          <div className="g-item g-item-large" onClick={() => setLightboxImage("/images/atlantic_front__view.jpeg")}>
            <img src="/images/atlantic_front__view.jpeg" alt="Atlantic Imperial Front View" />
            <div className="g-overlay"><span>Front View</span></div>
          </div>
          <div className="g-item" onClick={() => setLightboxImage("/images/courtyard.jpg")}>
            <img src="/images/courtyard.jpg" alt="Courtyard" /><div className="g-overlay"><span>Courtyard</span></div>
          </div>
          <div className="g-item" onClick={() => setLightboxImage("/images/swimming_pool.jpeg")}>
            <img src="/images/swimming_pool.jpeg" alt="Swimming Pool" /><div className="g-overlay"><span>Swimming Pool</span></div>
          </div>
        </div>
      </div>

      <section id="floorplans">
        <div className="container">
          <div className="reveal">
            <p className="section-label">Floor Plans</p>
            <h2 className="section-title">Thoughtfully Designed<br /><em>Living Spaces</em></h2>
            <div className="divider" />
            <p className="section-body" style={{ marginBottom: 48 }}>Choose from our range of 2, 3 &amp; 4 BHK residences — each designed with your happiness in mind.</p>
          </div>
          <div className="fp-tabs" role="tablist">
            <button type="button" className={`fp-tab${activePlan === "4bhk" ? " active" : ""}`} onClick={() => setActivePlan("4bhk")} role="tab" aria-selected={activePlan === "4bhk"}>4 BHK</button>
            <button type="button" className={`fp-tab${activePlan === "3bhk" ? " active" : ""}`} onClick={() => setActivePlan("3bhk")} role="tab" aria-selected={activePlan === "3bhk"}>3 BHK</button>
            <button type="button" className={`fp-tab${activePlan === "2bhk" ? " active" : ""}`} onClick={() => setActivePlan("2bhk")} role="tab" aria-selected={activePlan === "2bhk"}>2 BHK</button>
          </div>

          <div className={`fp-panel${activePlan === "4bhk" ? " active" : ""}`} id="tab-4bhk" role="tabpanel" hidden={activePlan !== "4bhk"}>
            <div className="fp-img-wrap">
              <div className="view-switch">
                <button type="button" className={`view-btn${activeViews["4bhk"] === "2d" ? " active" : ""}`} onClick={() => switchView("4bhk", "2d")}>2D View</button>
                <button type="button" className={`view-btn${activeViews["4bhk"] === "3d" ? " active" : ""}`} onClick={() => switchView("4bhk", "3d")}>3D View</button>
              </div>
              <img src="/images/4bhk.png" id="4bhk-2d" className={`plan-view${activeViews["4bhk"] === "2d" ? " active-plan" : ""}`} alt="4 BHK 2D" />
              <img src="/images/4bhk.png" id="4bhk-3d" className={`plan-view${activeViews["4bhk"] === "3d" ? " active-plan" : ""}`} alt="4 BHK 3D" />
            </div>
            <div className="fp-info">
              <div className="fp-name">4 BHK Flat</div>
              <div className="fp-desc">Block B · North Facing Entry · Flat No. 101/201/301/401/501/601/701/801</div>
              <div className="fp-specs"><div className="fp-spec-item"><div className="sp-label">Built-up Area</div><div className="sp-val">1436.4 <span className="sp-unit">Sq.ft</span></div></div><div className="fp-spec-item"><div className="sp-label">S/B Area</div><div className="sp-val">1925 <span className="sp-unit">Sq.ft</span></div></div></div>
              <div className="fp-rooms">
                <span className="fp-room-tag">3 Bed Rooms</span><span className="fp-room-tag">1 Puja Room</span><span className="fp-room-tag">Hall 12'×24'</span><span className="fp-room-tag">Kitchen 8'9"×11'3"</span><span className="fp-room-tag">3 Balconies (5' wide)</span><span className="fp-room-tag">Dress Room 7.5"×7'0"</span><span className="fp-room-tag">2 Toilets</span><span className="fp-room-tag">Utility 5' wide</span>
              </div>
              <a href="#contact" className="btn-primary">Enquire About This Unit</a>
            </div>
          </div>

          <div className={`fp-panel${activePlan === "3bhk" ? " active" : ""}`} id="tab-3bhk" role="tabpanel" hidden={activePlan !== "3bhk"}>
            <div className="fp-img-wrap">
              <div className="view-switch">
                <button type="button" className={`view-btn${activeViews["3bhk"] === "2d" ? " active" : ""}`} onClick={() => switchView("3bhk", "2d")}>2D View</button>
                <button type="button" className={`view-btn${activeViews["3bhk"] === "3d" ? " active" : ""}`} onClick={() => switchView("3bhk", "3d")}>3D View</button>
              </div>
              <img src="/images/3bhk.png" id="3bhk-2d" className={`plan-view${activeViews["3bhk"] === "2d" ? " active-plan" : ""}`} alt="3 BHK 2D" />
              <img src="/images/3bhk.png" id="3bhk-3d" className={`plan-view${activeViews["3bhk"] === "3d" ? " active-plan" : ""}`} alt="3 BHK 3D" />
            </div>
            <div className="fp-info">
              <div className="fp-name">3 BHK Flat</div>
              <div className="fp-desc">Block B · North Facing Entry · Flat No. 102/202/302/402/502/602/702/802</div>
              <div className="fp-specs"><div className="fp-spec-item"><div className="sp-label">Built-up Area</div><div className="sp-val">1230 <span className="sp-unit">Sq.ft</span></div></div><div className="fp-spec-item"><div className="sp-label">S/B Area</div><div className="sp-val">1750 <span className="sp-unit">Sq.ft</span></div></div></div>
              <div className="fp-rooms">
                <span className="fp-room-tag">2 Bed Rooms</span><span className="fp-room-tag">1 Puja Room</span><span className="fp-room-tag">Hall 12'×24'</span><span className="fp-room-tag">Kitchen 8'9"×11'3"</span><span className="fp-room-tag">Dress Room 6'9"×8'0"</span><span className="fp-room-tag">2 Balconies (5' wide)</span><span className="fp-room-tag">Utility 5' wide</span>
              </div>
              <a href="#contact" className="btn-primary">Enquire About This Unit</a>
            </div>
          </div>

          <div className={`fp-panel${activePlan === "2bhk" ? " active" : ""}`} id="tab-2bhk" role="tabpanel" hidden={activePlan !== "2bhk"}>
            <div className="fp-img-wrap">
              <div className="view-switch">
                <button type="button" className={`view-btn${activeViews["2bhk"] === "2d" ? " active" : ""}`} onClick={() => switchView("2bhk", "2d")}>2D View</button>
                <button type="button" className={`view-btn${activeViews["2bhk"] === "3d" ? " active" : ""}`} onClick={() => switchView("2bhk", "3d")}>3D View</button>
              </div>
              <img src="/images/2bhk.png" id="2bhk-2d" className={`plan-view${activeViews["2bhk"] === "2d" ? " active-plan" : ""}`} alt="2 BHK 2D" />
              <img src="/images/2bhk.png" id="2bhk-3d" className={`plan-view${activeViews["2bhk"] === "3d" ? " active-plan" : ""}`} alt="2 BHK 3D" />
            </div>
            <div className="fp-info">
              <div className="fp-name">2 BHK Flat</div>
              <div className="fp-desc">Block B · North Facing Entry · Flat No. 104/204/304/404/504/604/704/804</div>
              <div className="fp-specs"><div className="fp-spec-item"><div className="sp-label">Built-up Area</div><div className="sp-val">972.4 <span className="sp-unit">Sq.ft</span></div></div><div className="fp-spec-item"><div className="sp-label">S/B Area</div><div className="sp-val">1395 <span className="sp-unit">Sq.ft</span></div></div></div>
              <div className="fp-rooms">
                <span className="fp-room-tag">2 Bed Rooms</span><span className="fp-room-tag">1 Puja Room</span><span className="fp-room-tag">Hall 12'×24'</span><span className="fp-room-tag">Kitchen 8'9"×11'3"</span><span className="fp-room-tag">Balcony 5'0"</span><span className="fp-room-tag">Utility 5'6" wide</span><span className="fp-room-tag">Toilet 4'6"×8'</span>
              </div>
              <a href="#contact" className="btn-primary">Enquire About This Unit</a>
            </div>
          </div>
        </div>
      </section>

      <section id="amenities">
        <div className="container">
          <div className="reveal">
            <p className="section-label">World-Class Amenities</p>
            <h2 className="section-title" style={{ color: "white" }}>An Address With<br /><em style={{ color: "var(--gold-light)" }}>Extreme Comfort</em></h2>
            <div className="divider" style={{ background: "linear-gradient(90deg,var(--gold-light),transparent)" }} />
            <p className="amenities-intro">Diwan Construction is dedicated to providing you with the highest quality services — finest amenities from top-notch brands with impeccable facilities unrivaled in class and quality.</p>
          </div>
          <div className="amenities-img-grid reveal">
            <div className="am-img am-img-tall"><img src="/images/courtyard.jpg" alt="Lush Green Courtyard" /><div className="am-label">Lush Green Courtyard</div></div>
            <div className="am-img"><img src="/images/swimming_pool.jpeg" alt="Swimming Pool" /><div className="am-label">Swimming Pool</div></div>
            <div className="am-img"><img src="/images/banquet.jpeg" alt="Majestic Banquet" /><div className="am-label">Majestic Banquet</div></div>
            <div className="am-img"><img src="/images/fitness.jpeg" alt="Fitness Center" /><div className="am-label">Fitness Center</div></div>
            <div className="am-img"><img src="/images/kids_zone.jpeg" alt="Kids Game Zone" /><div className="am-label">Kids Game Zone</div></div>
          </div>
          <div className="amenities-list reveal">
            <div className="am-item"><div className="am-icon">🚪</div><div className="am-text">Lavish Entrance Gate</div></div>
            <div className="am-item"><div className="am-icon">📹</div><div className="am-text">CCTV Surveillance</div></div>
            <div className="am-item"><div className="am-icon">🎮</div><div className="am-text">Indoor Game Room</div></div>
            <div className="am-item"><div className="am-icon">🌲</div><div className="am-text">Landscaped Park</div></div>
            <div className="am-item"><div className="am-icon">✅</div><div className="am-text">Vastu Compliant</div></div>
            <div className="am-item"><div className="am-icon">🛡️</div><div className="am-text">24/7 Security</div></div>
            <div className="am-item"><div className="am-icon">🔒</div><div className="am-text">Smart Locks</div></div>
            <div className="am-item"><div className="am-icon">🛝</div><div className="am-text">Kids Play Area</div></div>
            <div className="am-item"><div className="am-icon">⚡</div><div className="am-text">Power Backup</div></div>
            <div className="am-item"><div className="am-icon">🌿</div><div className="am-text">Terrace Gazebo</div></div>
            <div className="am-item"><div className="am-icon">🏃</div><div className="am-text">Jogging Track</div></div>
            <div className="am-item"><div className="am-icon">🍖</div><div className="am-text">Terrace Barbeque</div></div>
            <div className="am-item"><div className="am-icon">🔔</div><div className="am-text">Video Door Bell</div></div>
            <div className="am-item"><div className="am-icon">🧱</div><div className="am-text">Paver Block Pathways</div></div>
            <div className="am-item"><div className="am-icon">🎬</div><div className="am-text">Open Air Theater</div></div>
            <div className="am-item"><div className="am-icon">☀️</div><div className="am-text">Sunlit Open Spaces</div></div>
            <div className="am-item"><div className="am-icon">🏛️</div><div className="am-text">Community Hall</div></div>
            <div className="am-item"><div className="am-icon">🎊</div><div className="am-text">Party Lawn</div></div>
            <div className="am-item"><div className="am-icon">🏊</div><div className="am-text">Swimming Pool</div></div>
            <div className="am-item"><div className="am-icon">💪</div><div className="am-text">Gym Equipment</div></div>
          </div>
        </div>
      </section>

      <section id="mall" className="mall-section">
        <div className="mall-hero">
          <img src="/images/mall/Atlantic Imperial Luxury Mall at Dusk.png" alt="Atlantic Imperial Mall front elevation at dusk" />
          <div className="mall-hero-overlay" />
          <div className="mall-hero-copy">
            <p className="section-label">A New Destination for Business &amp; Lifestyle</p>
            <h2>Atlantic <em>Mall</em></h2>
            <p>Your Business. Your Brand. Your Future.</p>
            <a href="#mall-spaces" className="btn-primary">Explore Commercial Spaces</a>
          </div>
        </div>
        <div className="container mall-content">
          <div className="mall-intro reveal">
            <p className="section-label">Atlantic Mall · Gurunanak Chowk, Torwa</p>
            <h2 className="section-title">Where Business Meets<br /><em>Opportunity</em></h2>
            <div className="divider" />
            <p className="section-body">Atlantic Mall combines contemporary infrastructure, ample parking space and seamless connectivity to surrounding residential areas. Designed for a variety of commercial needs, it offers opportunities for established and emerging businesses — from retail outlets to office spaces — in a premium, well-connected environment.</p>
            <p className="section-body" style={{ marginTop: 16 }}>Surrounded by a residential locality, Railway Officers' residences and offices, green landscapes and a serene atmosphere, Atlantic offers businesses an address that speaks of success and prestige.</p>
            <p className="section-body" style={{ marginTop: 16 }}>The project is planned with contemporary facades, flexible floor plans, dedicated parking, and lifestyle and business facilities including dining spaces, a gym/spa and leisure areas.</p>
          </div>

          <div id="mall-spaces" className="mall-spaces">
            <div className="reveal">
              <p className="section-label">Commercial Opportunities</p>
              <h2 className="section-title">Spaces Available in the Mall<br /><em>For Your Business</em></h2>
              <div className="divider" />
              <p className="section-body">Explore the commercial formats featured in the Atlantic Imperial brochure. Contact the team for current availability, unit sizes and booking details.</p>
            </div>
            <div className="mall-space-grid reveal">
              <article className="mall-space-card"><img src="/images/mall/WhatsApp Image 2026-12-05 at 23.16.14.jpeg" alt="Luxury gym and fitness centre" /><div><h3>Luxury Gym &amp; Fitness Centre</h3><p>Dedicated space for fitness, wellness and training facilities.</p></div></article>
              <article className="mall-space-card"><img src="/images/mall/WhatsApp Image 2026-12-05 at 23.16.11 (1).jpeg" alt="Supermarket and retail frontage" /><div><h3>Supermarket</h3><p>Retail space for daily essentials and organised grocery shopping.</p></div></article>
              <article className="mall-space-card"><img src="/images/mall/WhatsApp Image 2026-12-05 at 23.16.08.jpeg" alt="Multiplex and entertainment venue" /><div><h3>Multiplex Theatres</h3><p>Commercial opportunity for cinema and entertainment operators.</p></div></article>
              <article className="mall-space-card"><img src="/images/mall/WhatsApp Image 2026-12-05 at 23.16.12 (1).jpeg" alt="Lounge and club lifestyle space" /><div><h3>Lounge &amp; Clubs</h3><p>Social and leisure spaces for hospitality and nightlife concepts.</p></div></article>
              <article className="mall-space-card"><img src="/images/mall/WhatsApp Image 2026-12-05 at 23.16.12.jpeg" alt="Premium dining and restaurant space" /><div><h3>Premium Dining &amp; Restaurant</h3><p>Spaces for dining, cafés and food experiences.</p></div></article>
              <article className="mall-space-card"><img src="/images/mall/WhatsApp Image 2026-12-05 at 23.16.10.jpeg" alt="Premium office spaces" /><div><h3>Premium Office Spaces</h3><p>Flexible commercial environments for offices and professional services.</p></div></article>
              <article className="mall-space-card"><img src="/images/mall/WhatsApp Image 2026-12-05 at 23.16.09.jpeg" alt="Premium showroom spaces" /><div><h3>Premium Showrooms</h3><p>Retail frontage for brands, boutiques and product showcases.</p></div></article>
              <article className="mall-space-card"><img src="/images/mall/WhatsApp Image 2026-12-05 at 23.16.13.jpeg" alt="Grocery and convenience retail" /><div><h3>Grocery Stores</h3><p>Convenient neighbourhood retail and grocery formats.</p></div></article>
            </div>
            <div className="mall-image-gallery reveal" aria-label="Atlantic Mall image gallery">
              <img src="/images/mall/WhatsApp Image 2026-12-05 at 23.16.09 (1).jpeg" alt="Premium mall retail corridor" />
              <img src="/images/mall/WhatsApp Image 2026-12-05 at 23.16.10 (1).jpeg" alt="Mall shopping gallery" />
              <img src="/images/mall/WhatsApp Image 2026-12-05 at 23.16.10 (2).jpeg" alt="Supermarket produce section" />
              <img src="/images/mall/WhatsApp Image 2026-12-05 at 23.16.11.jpeg" alt="Mall interior and common area" />
              <img src="/images/mall/WhatsApp Image 2026-12-05 at 23.16.13 (1).jpeg" alt="Premium lounge interior" />
            </div>
          </div>

          <div className="mall-amenities reveal">
            <div><p className="section-label">Amenities &amp; Design</p><h2 className="section-title">Designed for<br /><em>Everyday Business</em></h2></div>
            <ul>
              <li>Contemporary façade and flexible floor plans</li>
              <li>Dedicated and ample parking facility</li>
              <li>Food court and fine dining</li>
              <li>Centralised air conditioning</li>
              <li>Elevators and modern washrooms</li>
              <li>Wide corridors and spacious common areas</li>
              <li>24×7 CCTV surveillance and fire safety systems</li>
              <li>Power backup</li>
              <li>Dedicated loading and unloading zone</li>
              <li>Beautifully landscaped common areas</li>
              <li>Wheelchair accessibility</li>
              <li>Dedicated customer convenience facilities</li>
              <li>Lifestyle and business facilities including gym/spa and leisure areas</li>
            </ul>
          </div>

          <div className="mall-brochure reveal">
            <div><p className="section-label">Project Brochure</p><h2 className="section-title">Explore the Mall<br /><em>In Detail</em></h2><p className="section-body">View the project brochure for the commercial floor plans, space layouts, amenities, location map and booking information.</p></div>
            <div className="mall-brochure-actions">
              <a className="btn-primary" href="/brochure/atlantic-imperial-brochure.pdf" target="_blank" rel="noopener noreferrer">View Mall Brochure ↗</a>
              <a className="btn-outline mall-download" href="/brochure/atlantic-imperial-brochure.pdf" download="Atlantic-Imperial-Commercial-Brochure.pdf">Download Brochure ↓</a>
            </div>
          </div>
        </div>
      </section>

      <section id="specs">
        <div className="container">
          <div className="specs-header reveal">
            <div><p className="section-label">Specifications</p><h2 className="section-title">Built with<br /><em>Excellence</em></h2><div className="divider" /></div>
            <div className="specs-header-body"><p className="section-body">Only the best material specifications, premium quality brands and superior craftsmanship to ensure a stellar home for you and your family.</p></div>
          </div>
          <div className="specs-grid reveal">
            <div className="spec-card"><div className="spec-icon">🏗️</div><h4>Structure</h4><ul><li>Seismic Zone II compliant structure</li><li>Anti-termite treatment throughout</li></ul></div>
            <div className="spec-card"><div className="spec-icon">🚿</div><h4>Plumbing</h4><ul><li>All plumbing lines pressure tested</li><li>CPVC/PPPR of reputed make</li><li>PVC sewer lines</li></ul></div>
            <div className="spec-card"><div className="spec-icon">⚡</div><h4>Electrical</h4><ul><li>TV points in living room & bedroom</li><li>Branded modular switches – Schneider</li><li>Fire-resistant wires (Finolex/Anchor)</li></ul></div>
            <div className="spec-card"><div className="spec-icon">🪟</div><h4>Windows</h4><ul><li>3-track aluminium powder-coated / UPVC</li><li>Aluminium powder-coated ventilators</li><li>Translucent glass in toilets</li></ul></div>
            <div className="spec-card"><div className="spec-icon">🚪</div><h4>Doors</h4><ul><li>Designer main doors</li><li>Flush doors as per ISI standard</li><li>Aluminium / UPVC sliding door</li><li>Mosquito mesh for windows</li></ul></div>
            <div className="spec-card"><div className="spec-icon">🪵</div><h4>Flooring</h4><ul><li>Vitrified / ceramic tiles in living & bedrooms</li><li>Ceramic tiles for balconies & kitchen</li></ul></div>
            <div className="spec-card"><div className="spec-icon">🧱</div><h4>Plastering</h4><ul><li>All internal walls smoothly plastered</li><li>Interior — internal putty finish</li><li>Exterior — external emulsion paint</li></ul></div>
            <div className="spec-card"><div className="spec-icon">🛁</div><h4>Bathrooms</h4><ul><li>Glazed / ceramic dado up to 7 ft height</li><li>Hindware / equivalent WHB & EWC</li><li>Designer Jaquar / equivalent CP fittings</li><li>Hot cold water mixer for shower</li></ul></div>
            <div className="spec-card"><div className="spec-icon">🍳</div><h4>Kitchen &amp; Lift</h4><ul><li>Granite kitchen platform with SS sink</li><li>Glazed tiles 2" above platform</li><li>Lift with ARD</li><li>Ample car & 2-wheeler parking</li></ul></div>
          </div>
        </div>
      </section>

      <section id="location">
        <div className="container">
          <div className="reveal">
            <p className="section-label">Location</p><h2 className="section-title">Seamless<br /><em>Connectivity</em></h2><div className="divider" />
            <p className="section-body" style={{ marginBottom: 60 }}>Located near Gurunanak Chowk, Torwa — an affluent and private district of Bilaspur providing a variety of business and recreational opportunities.</p>
          </div>
          <div className="location-grid">
            <div className="reveal-left">
              <div className="proximity-box">
                <h4 className="proximity-title">Our Proximity</h4>
                <div className="prox-items">
                  <div className="prox-item"><span className="pn">Atlantic Mall</span><span className="pd">On Premises <span className="prox-badge purple">0 km</span></span></div>
                  <div className="prox-item"><span className="pn">Gurunanak Chowk</span><span className="pd">Walking <span className="prox-badge teal">0 km</span></span></div>
                  <div className="prox-item"><span className="pn">Lifecare Hospital</span><span className="pd">Nearby <span className="prox-badge green">0.1 km</span></span></div>
                  <div className="prox-item"><span className="pn">Oxysen Zone</span><span className="pd">Nearby <span className="prox-badge green">0.2 km</span></span></div>
                  <div className="prox-item"><span className="pn">Luxury Hotel</span><span className="pd">5 min <span className="prox-badge orange">1 km</span></span></div>
                  <div className="prox-item"><span className="pn">Railway Zonal Office</span><span className="pd">5 min <span className="prox-badge orange">1 km</span></span></div>
                  <div className="prox-item"><span className="pn">Budhwari Market</span><span className="pd">5 min <span className="prox-badge orange">1 km</span></span></div>
                  <div className="prox-item"><span className="pn">Railway Station</span><span className="pd">8 min <span className="prox-badge blue">1.2 km</span></span></div>
                  <div className="prox-item"><span className="pn">Affiliated College &amp; School</span><span className="pd">10 min <span className="prox-badge blue">2 km</span></span></div>
                  <div className="prox-item"><span className="pn">Apollo Hospital</span><span className="pd">12 min <span className="prox-badge blue">2.5 km</span></span></div>
                </div>
              </div>
            </div>
            <div className="reveal-right">
              <div className="map-wrap">
                <iframe src="https://maps.google.com/maps?q=Torwa,Bilaspur,Chhattisgarh&t=&z=14&ie=UTF8&iwloc=&output=embed" width="100%" height="500" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
              <div className="map-address"><span className="addr-icon">📍</span><div className="addr-text"><strong>Site Address</strong>Gurunanak Chowk, Main Road Torwa, Bilaspur (CG) 495001</div></div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-info reveal-left">
              <p className="section-label">Get In Touch</p>
              <h2 className="section-title" style={{ color: "white" }}>Book Your<br /><em style={{ color: "var(--gold-light)" }}>Property</em></h2>
              <div className="divider" style={{ background: "linear-gradient(90deg,var(--gold-light),transparent)" }} />
              <p className="contact-body">Atlantic Imperial is created with one fundamental thought: creating an environment of happiness for nurturing happy lives. Here you will find warmth, laughter, calmness, freedom, and a sense of security.</p>
              <div className="contact-detail"><div className="cd-icon">📞</div><div className="cd-text"><div className="cd-label">Booking Contacts</div><div className="cd-val">882 777 1847 | 882 777 1849</div></div></div>
              <div className="contact-detail"><div className="cd-icon">✉️</div><div className="cd-text"><div className="cd-label">Email</div><div className="cd-val"><a href="mailto:Diwanconstruction52@gmail.com">Diwanconstruction52@gmail.com</a></div></div></div>\n              <div className="contact-detail"><div className="cd-icon">📍</div><div className="cd-text"><div className="cd-label">Office Address</div><div className="cd-val">Main Road Torwa, Bilaspur (CG) 495001</div></div></div>
              <div className="contact-detail"><div className="cd-icon">🏛️</div><div className="cd-text"><div className="cd-label">Developer</div><div className="cd-val">Diwan Construction (A Vidhani Group Venture)</div></div></div>
              <div className="contact-detail"><div className="cd-icon">📋</div><div className="cd-text"><div className="cd-label">RERA Registration</div><div className="cd-val">PCGRERA200923001676</div></div></div>
              <div className="contact-detail"><div className="cd-icon">🏗️</div><div className="cd-text"><div className="cd-label">Architect</div><div className="cd-val">Abhishek Shrivastava &amp; Associates<br /><small>in collaboration with Design World (PUNE)</small></div></div></div>
            </div>
            <div className="contact-form-wrap reveal-right">
              <div className="form-header"><p className="form-eyebrow">Enquiry Form</p><p className="form-title">Book a Flat or Mall Space</p></div>
              <form id="enquiryForm" noValidate onSubmit={handleEnquiry}>
                <div className="form-row">
                  <div className="form-group"><label htmlFor="fname">Full Name</label><input type="text" id="fname" placeholder="Your full name" required value={formValues.name} onChange={(event) => setFormValues({ ...formValues, name: event.target.value })} /></div>
                  <div className="form-group"><label htmlFor="fphone">Phone Number</label><input type="tel" id="fphone" placeholder="+91 XXXXXXXXXX" required value={formValues.phone} onChange={(event) => setFormValues({ ...formValues, phone: event.target.value })} /></div>
                </div>
                <div className="form-group"><label htmlFor="femail">Email Address</label><input type="email" id="femail" placeholder="your@email.com" value={formValues.email} onChange={(event) => setFormValues({ ...formValues, email: event.target.value })} /></div>
                <div className="form-row">
                  <div className="form-group"><label htmlFor="fproperty">Interested In</label><select id="fproperty" required value={formValues.property} onChange={(event) => setFormValues({ ...formValues, property: event.target.value, unit: "" })}><option value="">Select property type</option><option value="Residential Flat">Residential Flat</option><option value="Commercial Mall Space">Commercial Mall Space</option></select></div>\n                  <div className="form-group"><label htmlFor="ftype">Flat / Mall Space Type</label><select id="ftype" disabled={!formValues.property} value={formValues.unit} onChange={(event) => setFormValues({ ...formValues, unit: event.target.value })}><option value="">Select {formValues.property === "Residential Flat" ? "flat type" : formValues.property === "Commercial Mall Space" ? "mall space" : "property type first"}</option>{formValues.property === "Residential Flat" ? <><option>2 BHK (972.4 Sq.ft)</option><option>3 BHK (1230 Sq.ft)</option><option>4 BHK (1436.4 Sq.ft)</option></> : formValues.property === "Commercial Mall Space" ? <><option>Retail / Premium Showroom</option><option>Supermarket / Grocery Store</option><option>Office Space</option><option>Restaurant / Dining</option><option>Gym &amp; Fitness Centre</option><option>Multiplex Theatre</option><option>Lounge &amp; Club</option></> : null}</select></div>
                  <div className="form-group"><label htmlFor="fvisit">Preferred Visit Date</label><input type="date" id="fvisit" value={formValues.visit} onChange={(event) => setFormValues({ ...formValues, visit: event.target.value })} /></div>
                </div>
                <div className="form-group"><label htmlFor="fmsg">Message (Optional)</label><textarea id="fmsg" placeholder="Any specific requirements or questions..." value={formValues.message} onChange={(event) => setFormValues({ ...formValues, message: event.target.value })} /></div>
                <button type="submit" className="btn-submit" id="submitBtn">Send Enquiry via WhatsApp →</button>\n                
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="footer-inner">
          <div className="footer-logo"><span>Atlantic</span> Imperial</div>
          <p className="footer-tagline">Step into your dream community</p>
          <ul className="footer-nav">
            <li><a href="#about">About</a></li><li><a href="#mall">Atlantic Mall</a></li><li><a href="#floorplans">Floor Plans</a></li><li><a href="#amenities">Amenities</a></li>
            <li><a href="#specs">Specifications</a></li><li><a href="#location">Location</a></li><li><a href="#contact">Contact</a></li>
          </ul>
          <div className="footer-sep" />
          <p className="footer-rera">RERA: <strong>PCGRERA200923001676</strong> &nbsp;|&nbsp; A Project by <strong>Diwan Construction (A Vidhani Group Venture)</strong></p>
          <p className="footer-disclaimer">This brochure is purely a conceptual presentation and not a legal offering. The promoters reserve the right to alter or make changes in the elevation, plans and specifications as deemed fit. All units are unfurnished. Images are for illustrative purposes only.</p>
          <p className="footer-copy"><a href="mailto:Diwanconstruction52@gmail.com">Diwanconstruction52@gmail.com</a></p>
          <p className="footer-copy">© 2024 Atlantic Imperial · Diwan Construction. All rights reserved.</p>
        </div>
      </footer>

      <div className="floating-cta">
        <a href="tel:8827771847" className="fcta-btn gold">📞 Call Now</a>
        <a href="#contact" className="fcta-btn">Book Visit</a>
      </div>

      {lightboxImage && (
        <div className="lightbox open" id="lightbox" onClick={() => setLightboxImage(null)}>
          <button type="button" className="lb-close" id="lbClose" onClick={() => setLightboxImage(null)}>✕</button>
          <img className="lb-img" id="lbImg" src={lightboxImage} alt="Gallery Image" onClick={(event) => event.stopPropagation()} />
        </div>
      )}
    </>
  );
}
