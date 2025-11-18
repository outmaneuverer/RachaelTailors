// src/components/Navbar.tsx
import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';

const NavBar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [expanded, setExpanded] = useState(false); // for mobile menu toggle

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = ['home', 'services', 'about', 'gallery', 'contact'];
      const current = sections.find(section => {
        const el = document.getElementById(section);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return;
    const offset = 80; // navbar height
    const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });
    setExpanded(false); // close mobile menu after click
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' },
  ];

  const styles = {
    navbar: {
      background: scrolled ? '#ffffff' : 'transparent',
      padding: scrolled ? '0.75rem 0' : '1.25rem 0',
      boxShadow: scrolled ? '0 2px 15px rgba(0,0,0,0.08)' : 'none',
      transition: 'all 0.4s ease',
      position: 'fixed' as const,
      top: 0,
      width: '100%',
      zIndex: 1000,
    },
    navLink: (active: boolean) => ({
      color: active ? '#FF6B6B' : '#2C3E50',
      fontWeight: active ? 600 : 500,
      fontSize: '0.95rem',
      padding: '0.5rem 1.25rem',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      position: 'relative' as const,
      borderBottom: active ? '2px solid #FF6B6B' : '2px solid transparent',
    }),
    ctaSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      flexWrap: 'wrap' as const,
    },
    phoneLink: {
      color: '#2C3E50',
      textDecoration: 'none',
      fontWeight: 500,
      fontSize: '0.95rem',
      padding: '0.5rem 1rem',
      borderRadius: '8px',
      transition: 'all 0.3s ease',
      background: 'transparent',
    },
    contactBtn: {
      background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
      border: 'none',
      padding: '0.7rem 1.8rem',
      fontWeight: 600,
      fontSize: '0.95rem',
      borderRadius: '50px',
      color: 'white',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(255, 107, 107, 0.3)',
      whiteSpace: 'nowrap' as const,
    },
  };

  return (
    <Navbar
      expand="lg"
      style={styles.navbar}
      expanded={expanded}
    >
      <Container>
        {/* Brand with Logo and Gradient Text */}
        <Navbar.Brand
          onClick={() => scrollToSection('home')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', transition: 'transform 0.3s ease' }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          {/* Logo Circle */}
          <div
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 700,
              fontSize: '18px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            }}
          >
            RT
          </div>

          {/* Gradient Text */}
          <span
            style={{
              fontSize: '1.75rem',
              fontWeight: 700,
              background: 'linear-gradient(to right, #FF6B6B, #FF8E53, #3498DB)',
              WebkitBackgroundClip: 'text' as const,
              WebkitTextFillColor: 'transparent' as const,
              backgroundClip: 'text' as const,
              letterSpacing: '1px',
            }}
          >
            Rachael Tailors
          </span>
        </Navbar.Brand>

        <Navbar.Toggle 
          aria-controls="navbar-nav" 
          onClick={() => setExpanded(!expanded)}
        />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="mx-auto">
            {navLinks.map(link => (
              <Nav.Link
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                style={styles.navLink(activeSection === link.id)}
              >
                {link.label}
              </Nav.Link>
            ))}
          </Nav>

          <div style={styles.ctaSection}>
            <a href="tel:010-020-0340" style={styles.phoneLink} className="d-none d-lg-flex">
              010-020-0340
            </a>
            <Button
              style={styles.contactBtn}
              onClick={() => scrollToSection('contact')}
            >
              Contact Us Now
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
