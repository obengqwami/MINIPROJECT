import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/landing.css';

export default function Landing() {
  const slidesRef = useRef([]);
  const dotsRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Scroll reveal (features/about)
  useEffect(() => {
    const ids = ['features', 'about'];
    function reveal() {
      const y = window.scrollY + window.innerHeight;
      ids.forEach(id => {
        const el = document.getElementById(id);
        if (el && y > el.offsetTop + 80) el.classList.add('visible');
      });
    }
    reveal();
    window.addEventListener('scroll', reveal);
    return () => window.removeEventListener('scroll', reveal);
  }, []);

  // Carousel setup
  useEffect(() => {
    // Build dot controls
    const dots = dotsRef.current;
    if (!dots) return;
    dots.innerHTML = '';
    slidesRef.current.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => setCurrentSlide(i));
      dots.appendChild(dot);
    });
    const id = setInterval(() => {
      setCurrentSlide(s => (s + 1) % slidesRef.current.length);
    }, 8000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    // Update active slide + dots
    slidesRef.current.forEach((el, i) => {
      if (!el) return;
      el.classList.toggle('active', i === currentSlide);
    });
    const dots = dotsRef.current?.children || [];
    [...dots].forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  }, [currentSlide]);

  // Smooth scroll nav
  function smoothScrollTo(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <>
      <div className="bg-blobs">
        <div className="bg-blob bg-blob1"></div>
        <div className="bg-blob bg-blob2"></div>
        <div className="bg-blob bg-blob3"></div>
      </div>

      <header>
        <nav className="container nav">
          <div className="logo">
            <svg viewBox="0 0 40 40" fill="none">
              <defs>
                <linearGradient id="shieldGrad" x1="0" y1="0" x2="0" y2="1" gradientTransform="rotate(90)">
                  <stop offset="0%" stopColor="#667eea"/>
                  <stop offset="100%" stopColor="#64ffda"/>
                </linearGradient>
              </defs>
              <path d="M20 5 Q33 10 33 20 Q33 32 20 36 Q7 32 7 20 Q7 10 20 5Z"
                fill="url(#shieldGrad)" stroke="#667eea" strokeWidth="2"/>
              <rect x="13" y="18" width="14" height="10" rx="4" fill="#fff" stroke="#667eea" strokeWidth="1.2"/>
              <path d="M16 18 Q16 14 20 14 Q24 14 24 18" fill="none" stroke="#FFD700" strokeWidth="2"/>
              <circle cx="20" cy="23" r="1.5" fill="#FFD700" />
              <g>
                <line x1="20" y1="21" x2="20" y2="19" stroke="#FFD700" strokeWidth="1"/>
                <line x1="20" y1="25" x2="20" y2="27" stroke="#FFD700" strokeWidth="1"/>
                <line x1="18.5" y1="23" x2="16.5" y2="23" stroke="#FFD700" strokeWidth="1"/>
                <line x1="21.5" y1="23" x2="23.5" y2="23" stroke="#FFD700" strokeWidth="1"/>
              </g>
            </svg>
            InfoGuard
          </div>
          <ul className="nav-links">
            <li><a href="#features" onClick={(e) => { e.preventDefault(); smoothScrollTo('features'); }}>Feature</a></li>
            <li><a href="#about" onClick={(e) => { e.preventDefault(); smoothScrollTo('about'); }}>About</a></li>
            <li><a href="#blog" onClick={(e) => e.preventDefault()}>Blog</a></li>
          </ul>
          <div className="nav-buttons">
            <Link to="/register" className="btn btn-primary">Sign Up</Link>
            <Link to="/login" className="btn btn-primary">Login</Link>
          </div>
        </nav>
      </header>

      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <h1>SECURE YOUR<br/><span className="highlight">DIGITAL LEGACY</span></h1>
            <p className="subtitle">"Preserve your legacy. Secure your memories."</p>
            <p className="description">
              Upload and safeguard your most valuable photos, videos, and documents with military-grade encryption, biometric access, and smart access controls.
            </p>
            <Link to="/register" className="btn btn-primary">Get Started</Link>
          </div>
          <div className="hero-image">
            <div className="lock-container">
              <div className="lock">
                <div className="lock-shackle"></div>
                <div className="lock-body"><div className="keyhole"></div></div>
              </div>
              <div className="particles">
                <div className="particle"></div>
                <div className="particle"></div>
                <div className="particle"></div>
                <div className="particle"></div>
                <div className="particle"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features" id="features">
        <div className="container">
          <h2>Advanced Security Features</h2>
          <div className="features-carousel">
            {/* Slides */}
            <div className="feature-slide active" ref={el => slidesRef.current[0] = el}>
              <div className="feature-icon">🛡️</div>
              <h3>Military-Grade Encryption</h3>
              <p>All your files are protected with AES-256 encryption, the same standard trusted by governments and banks worldwide.</p>
            </div>
            <div className="feature-slide" ref={el => slidesRef.current[1] = el}>
              <div className="feature-icon">🔑</div>
              <h3>Zero-Knowledge Architecture</h3>
              <p>Only you can unlock your files. InfoGuard never stores or sees your private keys, ensuring true privacy.</p>
            </div>
            <div className="feature-slide" ref={el => slidesRef.current[2] = el}>
              <div className="feature-icon">🔒</div>
              <h3>Biometric & 2FA Access</h3>
              <p>Unlock your vault with fingerprint, face ID, or two-factor authentication for maximum security and convenience.</p>
            </div>
            <div className="feature-slide" ref={el => slidesRef.current[3] = el}>
              <div className="feature-icon">🖥️</div>
              <h3>Continuous Monitoring</h3>
              <p>Our systems are monitored 24/7 for suspicious activity, with instant alerts and automatic threat response.</p>
            </div>
          </div>

          {/* Controls */}
          <div className="carousel-controls">
            <button className="carousel-btn" aria-label="Previous feature" onClick={() => setCurrentSlide(s => (s - 1 + slidesRef.current.length) % slidesRef.current.length)}>&#8592;</button>
            <button className="carousel-btn" aria-label="Next feature" onClick={() => setCurrentSlide(s => (s + 1) % slidesRef.current.length)}>&#8594;</button>
          </div>
          <div className="carousel-dots" id="carouselDots" ref={dotsRef}></div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="container">
          <h2>About InfoGuard</h2>
          <p><strong>InfoGuard</strong> is your trusted partner in digital legacy protection. We believe your memories, documents, and personal data deserve the highest level of security—today and for generations to come.</p>
          <p>Our platform combines <strong>cutting-edge encryption</strong>, <strong>biometric authentication</strong>, and <strong>zero-knowledge privacy</strong> to ensure that only you—and those you choose—can access your most precious digital assets.</p>

          <div className="about-cards">
            <div className="about-card">
              <span className="about-icon">🔒</span>
              <strong>Unbreakable Security</strong><br/>
              We use the latest cryptographic standards and continuous monitoring to keep your data safe from threats, hackers, and even us.
            </div>
            <div className="about-card">
              <span className="about-icon">🧬</span>
              <strong>Biometric Simplicity</strong><br/>
              Log in with your face or fingerprint. InfoGuard is designed for both ease of use and maximum protection.
            </div>
            <div className="about-card">
              <span className="about-icon">🌍</span>
              <strong>Global Access, Local Privacy</strong><br/>
              Access your vault anywhere, anytime—while your data stays private, encrypted, and under your control.
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="logo">
                <svg viewBox="0 0 40 40" fill="none">
                  <defs>
                    <linearGradient id="footerShieldGrad" x1="0" y1="0" x2="0" y2="1" gradientTransform="rotate(90)">
                      <stop offset="0%" stopColor="#667eea"/>
                      <stop offset="100%" stopColor="#64ffda"/>
                    </linearGradient>
                  </defs>
                  <path d="M20 5 Q33 10 33 20 Q33 32 20 36 Q7 32 7 20 Q7 10 20 5Z"
                    fill="url(#footerShieldGrad)" stroke="#667eea" strokeWidth="2"/>
                  <rect x="13" y="18" width="14" height="10" rx="4" fill="#fff" stroke="#667eea" strokeWidth="1.2"/>
                  <path d="M16 18 Q16 14 20 14 Q24 14 24 18" fill="none" stroke="#FFD700" strokeWidth="2"/>
                  <circle cx="20" cy="23" r="1.5" fill="#FFD700" />
                </svg>
                InfoGuard
              </div>
              <p>Military-grade security for your digital legacy.</p>
            </div>

            <div className="footer-links">
              <h4>Product</h4>
              <a href="#">Features</a>
              <a href="#">Security</a>
              <a href="#">Pricing</a>
              <a href="#">Downloads</a>
            </div>
            <div className="footer-links">
              <h4>Resources</h4>
              <a href="#">Documentation</a>
              <a href="#">API Reference</a>
              <a href="#">Support</a>
              <a href="#">Blog</a>
            </div>
            <div className="footer-links">
              <h4>Company</h4>
              <a href="#">About Us</a>
              <a href="#">Careers</a>
              <a href="#">Contact</a>
              <a href="#">Press</a>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2025 InfoGuard. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}