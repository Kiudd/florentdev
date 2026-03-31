'use client';

import { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import Image from 'next/image';
import './portfolio.css';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    sujet: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Initialize EmailJS
    emailjs.init('service_f4m5324');

    // Hamburger menu functionality
    const handleMenuToggle = () => {
      setIsMenuOpen(!isMenuOpen);
    };

    // Close menu when clicking on links
    const handleLinkClick = () => {
      setIsMenuOpen(false);
    };

    // Smooth scroll for anchor links
    const handleAnchorClick = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.matches('a[href^="#"]')) {
        const href = target.getAttribute('href');
        if (href && href !== '#') {
          e.preventDefault();
          const element = document.querySelector(href);
          if (element) {
            element.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        }
      }
    };

    // Intersection Observer for animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLElement;
          target.style.opacity = '1';
          target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    // Observe cards
    const cards = document.querySelectorAll('.competence-card, .projet-card, .formation-content');
    cards.forEach(card => {
      const element = card as HTMLElement;
      element.style.opacity = '0';
      element.style.transform = 'translateY(30px)';
      element.style.transition = 'all 0.5s ease';
      observer.observe(element);
    });

    // Real-time form validation
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', (e) => {
        const target = e.target as HTMLInputElement;
        if (target.value.trim() === '') {
          target.style.borderColor = '#e74c3c';
        } else {
          target.style.borderColor = '#27ae60';
        }
      });

      input.addEventListener('focus', (e) => {
        const target = e.target as HTMLInputElement;
        target.style.borderColor = '#3b82f6';
      });
    });

    // Scroll effect for navbar
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar') as HTMLElement;

    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      if (scrollTop > lastScrollTop) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
      } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
      }

      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    };

    // Event listeners
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger) {
      hamburger.addEventListener('click', handleMenuToggle);
    }

    navLinks.forEach(link => {
      link.addEventListener('click', handleLinkClick);
    });

    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('scroll', handleScroll);

    // Cleanup
    return () => {
      if (hamburger) {
        hamburger.removeEventListener('click', handleMenuToggle);
      }
      navLinks.forEach(link => {
        link.removeEventListener('click', handleLinkClick);
      });
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, [isMenuOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.nom || !formData.email || !formData.sujet || !formData.message) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Veuillez entrer une adresse email valide');
      return;
    }

    setIsSubmitting(true);

    try {
      await emailjs.send('service_f4m5324', 'template_0uoxsbr', {
        from_name: formData.nom,
        from_email: formData.email,
        subject: formData.sujet,
        message: formData.message,
        reply_to: formData.email
      });

      alert(`Merci ${formData.nom}! Votre message a été envoyé avec succès. Je vous répondrai à ${formData.email} dans les plus brefs délais.`);
      setFormData({ nom: '', email: '', sujet: '', message: '' });
    } catch (error) {
      console.error('Erreur EmailJS:', error);
      alert('Erreur : ' + (error instanceof Error ? error.message : 'Erreur inconnue'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* Navigation */}
      <nav className="navbar">
        <div className="container nav-container">
          <div className="logo">
            <i className="fas fa-server"></i> Florent Penneçot
          </div>
          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="#accueil" className="nav-link">Accueil</a></li>
            <li><a href="#competences" className="nav-link">Compétences</a></li>
            <li><a href="#projets" className="nav-link">Projets</a></li>
            <li><a href="#formation" className="nav-link">Formation</a></li>
            <li><a href="#contact" className="nav-link">Contact</a></li>
          </ul>
          <div className={`hamburger ${isMenuOpen ? 'active' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </nav>

      {/* Accueil */}
      <section id="accueil" className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>Technicien Réseaux &amp; Systèmes</h1>
              <p className="subtitle">Étudiant en Bac Pro CIEL, futur BTS SIO SISR</p>
              <p className="description">
                Passionné d&apos;informatique depuis mon plus jeune âge, j&apos;explore l&apos;infrastructure IT,
                la virtualisation et la cybersécurité. Autodidacte curieux, j&apos;apprends en milieu professionnel
                et développe une expertise pratique à travers mes plusieurs stages technicien.
              </p>
              <div className="hero-buttons">
                <a href="#competences" className="btn btn-primary">Voir mes compétences</a>
                <a href="/assets/cv/CV-Florent-Pennecot.pdf" target="_blank" className="btn btn-primary">Voir CV</a>
                <a href="#contact" className="btn btn-secondary">Me contacter</a>
              </div>
            </div>
            <div className="photo-container">
              <Image
                src="/images/Florent-Pennecot.jpeg"
                alt="Florent Penneçot"
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Compétences */}
      <section id="competences" className="competences">
        <div className="container">
          <h2 className="section-title">Compétences Techniques</h2>

          <div className="competences-grid">
            <div className="competence-card">
              <div className="competence-header">
                <i className="fas fa-windows"></i>
                <h3>Systèmes d&apos;Exploitation</h3>
              </div>
              <div className="competence-list">
                <span className="tag">Windows 10/11</span>
                <span className="tag">Windows Server</span>
                <span className="tag">Linux (Ubuntu) / Kali Linux</span>
                <span className="tag">Installation/Configuration</span>
              </div>
            </div>

            <div className="competence-card">
              <div className="competence-header">
                <i className="fas fa-globe"></i>
                <h3>Réseaux &amp; Protocoles</h3>
              </div>
              <div className="competence-list">
                <span className="tag">TCP/IP</span>
                <span className="tag">DHCP/DNS</span>
                <span className="tag">Cablage réseau</span>
                <span className="tag">Cisco Packet Tracer</span>
                <span className="tag">Diagnostic réseau</span>
              </div>
            </div>

            <div className="competence-card">
              <div className="competence-header">
                <i className="fas fa-cube"></i>
                <h3>Matériel &amp; Support</h3>
              </div>
              <div className="competence-list">
                <span className="tag">Assemblage PC</span>
                <span className="tag">Diagnostique matériel</span>
                <span className="tag">Remplacement composants</span>
                <span className="tag">Support technique</span>
              </div>
            </div>

            <div className="competence-card">
              <div className="competence-header">
                <i className="fas fa-server"></i>
                <h3>Virtualisation</h3>
              </div>
              <div className="competence-list">
                <span className="tag">VirtualBox</span>
                <span className="tag">VMware</span>
                <span className="tag">Infrastructure virtuelle</span>
                <span className="tag">Conteneurs (notions)</span>
                <span className="tag">Hyper-V</span>
              </div>
            </div>

            <div className="competence-card">
              <div className="competence-header">
                <i className="fas fa-shield-alt"></i>
                <h3>Cybersécurité Appliquée</h3>
              </div>
              <div className="competence-list">
                <span className="tag">Sécurité réseau</span>
                <span className="tag">Gestion accès utilisateur</span>
                <span className="tag">Bonnes pratiques</span>
                <span className="tag">Audit documenté</span>
              </div>
            </div>

            <div className="competence-card">
              <div className="competence-header">
                <i className="fas fa-tools"></i>
                <h3>Outils &amp; Compétences</h3>
              </div>
              <div className="competence-list">
                <span className="tag">Office 365</span>
                <span className="tag">Draw.io/Visio</span>
                <span className="tag">Ticketing IT</span>
                <span className="tag">Teamwork &amp; Communication</span>
                <span className="tag">WireShark</span>
                <span className="tag">NMAP</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projets */}
      <section id="projets" className="projets">
        <div className="container">
          <h2 className="section-title">Mes Projets</h2>

          <div className="projets-grid">
            <div className="projet-card">
              <div className="projet-icon">
                <i className="fas fa-diagram-project"></i>
              </div>
              <h3>Diagramme Infrastructure Tecsol</h3>
              <p className="projet-description">
                Réalisation d&apos;un diagramme architectural complet de l&apos;infrastructure de virtualisation
                et conteneurs de Tecsol. Documentation de l&apos;infrastructure multi-tiers avec le détail
                des réseaux virtuels, serveurs et services.
              </p>
              <div className="projet-tags">
                <span className="tag-small">TECSOL</span>
                <span className="tag-small">Infrastructure</span>
                <span className="tag-small">Virtualisation</span>
                <span className="tag-small">Documentation</span>
              </div>
            </div>

            <div className="projet-card">
              <div className="projet-icon">
                <i className="fas fa-network-wired"></i>
              </div>
              <h3>Technicien Réseaux &amp; Développement - Tecsol</h3>
              <p className="projet-description">
                Stage terminal d&apos;une durée de 3 semaines (23/03/2026 - 10/04/2026) en tant que
                technicien réseaux et développement. Mise en pratique des compétences réseautiques
                et infrastructures réelles en environnement professionnel.
              </p>
              <div className="projet-tags">
                <span className="tag-small">TECSOL</span>
                <span className="tag-small">Support</span>
                <span className="tag-small">Réseaux</span>
                <span className="tag-small">Développement</span>
              </div>
            </div>

            <div className="projet-card">
              <div className="projet-icon">
                <i className="fas fa-laptop"></i>
              </div>
              <h3>Installation &amp; Diagnostique - LDLC</h3>
              <p className="projet-description">
                Stage de 3 semaines (03/11/2025 - 21/11/2025) consacré à l&apos;installation et
                diagnostique de matériel informatique. Expérience pratique en dépannage matériel,
                tests et configuration de dispositifs clients.
              </p>
              <div className="projet-tags">
                <span className="tag-small">LDLC</span>
                <span className="tag-small">Installation</span>
                <span className="tag-small">Conseiller</span>
                <span className="tag-small">Diagnostique</span>
              </div>
            </div>

            <div className="projet-card">
              <div className="projet-icon">
                <i className="fas fa-server"></i>
              </div>
              <h3>Réseaux &amp; Programmation - LOG66</h3>
              <p className="projet-description">
                Stage de 1 mois (12/05/2025 - 11/06/2025) en 1ère année. Installation, Support
                et dépannage de systèmes réseaux. Première expérience significative en administration
                et configuration réseautique.
              </p>
              <div className="projet-tags">
                <span className="tag-small">LOG66</span>
                <span className="tag-small">Réseaux</span>
                <span className="tag-small">Installation</span>
              </div>
            </div>

            <div className="projet-card">
              <div className="projet-icon">
                <i className="fas fa-tools"></i>
              </div>
              <h3>Installation &amp; Dépannage - PHENIXPC</h3>
              <p className="projet-description">
                Stage de 4 semaines (13/01/2025 - 07/02/2025) dédié à l&apos;installation, diagnostique
                et dépannage informatique. Consolidation des compétences en technicien.
              </p>
              <div className="projet-tags">
                <span className="tag-small">PHENIXPC</span>
                <span className="tag-small">Support</span>
                <span className="tag-small">Dépannage</span>
              </div>
            </div>

            <div className="projet-card">
              <div className="projet-icon">
                <i className="fas fa-wrench"></i>
              </div>
              <h3>Apprenti Technicien - LDLC</h3>
              <p className="projet-description">
                Stage de 4 semaines en classe de 2nde (21/05/2024 - 14/06/2024). Premiers pas en
                installation et diagnostique informatique. Développement des compétences fondamentales
                en technicien support.
              </p>
              <div className="projet-tags">
                <span className="tag-small">LDLC</span>
                <span className="tag-small">Débutant</span>
                <span className="tag-small">Formation</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formation */}
      <section id="formation" className="formation">
        <div className="container">
          <h2 className="section-title">Formation &amp; Certifications</h2>

          <div className="formation-timeline">
            <div className="formation-item">
              <div className="formation-marker">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <div className="formation-content">
                <h3>Bac Pro CIEL - Formation en cours</h3>
                <p className="formation-institution">Lycée Professionnel</p>
                <p className="formation-date">
                  <i className="fas fa-calendar"></i> 2023 - 2026
                </p>
                <p className="formation-description">
                  Diplôme en Cybersécurité, Informatique et réseaux, Électronique. Formation complète
                  en électronique, informatique et réseaux avec mise en pratique par 7 stages
                  en entreprise.
                </p>
              </div>
            </div>

            <div className="formation-item">
              <div className="formation-marker">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <div className="formation-content">
                <h3>BTS SIO SISR - Futur</h3>
                <p className="formation-institution">À partir de septembre 2026</p>
                <p className="formation-date">
                  <i className="fas fa-calendar"></i> 2026 - 2028
                </p>
                <p className="formation-description">
                  Brevet de Technicien Supérieur option SISR
                  (Solutions d&apos;Infrastructure, Systèmes et Réseaux).
                  Spécialisation en administration système et réseaux entreprise.
                </p>
              </div>
            </div>

            <div className="formation-item">
              <div className="formation-marker certification">
                <i className="fas fa-certificate"></i>
              </div>
              <div className="formation-content">
                <h3>B1V - Habilitation Électrique</h3>
                <p className="formation-institution">Certification Professionnelle</p>
                <p className="formation-date">
                  <i className="fas fa-calendar"></i> Obtenue
                </p>
                <p className="formation-description">
                  Habilitation B1V permettant d&apos;intervenir sur les installations électriques
                  en basse tension. Attestation de compétence.
                </p>
              </div>
            </div>

            <div className="formation-item">
              <div className="formation-marker certification">
                <i className="fas fa-certificate"></i>
              </div>
              <div className="formation-content">
                <h3>Brevet des Collèges</h3>
                <p className="formation-institution">Diplôme National</p>
                <p className="formation-date">
                  <i className="fas fa-calendar"></i> Obtenu
                </p>
                <p className="formation-description">
                  Brevet des collèges avec mention .
                </p>
              </div>
            </div>

            <div className="formation-item">
              <div className="formation-marker">
                <i className="fas fa-globe"></i>
              </div>
              <div className="formation-content">
                <h3>Compétences Linguistiques</h3>
                <p className="formation-institution">Anglais - Niveau B1V (76%)</p>
                <p className="formation-date">
                  <i className="fas fa-calendar"></i> En développement
                </p>
                <p className="formation-description">
                  Amélioration continue de mon niveau d&apos;anglais, notamment dans un contexte technique (IT).
                  Participation à des mobilités européennes Erasmus en Irlande et en Croatie, visant à renforcer mes compétences linguistiques à l&apos;oral et à l&apos;écrit dans un environnement international.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Contactez-moi</h2>

          <div className="contact-content">
            <div className="contact-form">
              <form id="formulaire-contact" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="nom">Nom</label>
                  <input
                    type="text"
                    id="nom"
                    name="nom"
                    value={formData.nom}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="sujet">Sujet</label>
                  <input
                    type="text"
                    id="sujet"
                    name="sujet"
                    value={formData.sujet}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                </button>
              </form>
            </div>

            <div className="contact-info">
              <h3>Informations de Contact</h3>

              <div className="info-item">
                <i className="fas fa-envelope"></i>
                <div>
                  <h4>Email</h4>
                  <p><a href="mailto:florent.pennecot@gmail.com">florent.pennecot@gmail.com</a></p>
                </div>
              </div>

              <div className="info-item">
                <i className="fas fa-phone"></i>
                <div>
                  <h4>Téléphone</h4>
                  <p><a href="tel:+33603692812">+33 6 03 69 28 12</a></p>
                </div>
              </div>

              <div className="info-item">
                <i className="fas fa-map-marker-alt"></i>
                <div>
                  <h4>Localisation</h4>
                  <p>Rivesaltes, France (Occitanie)</p>
                </div>
              </div>

              <h3 className="socials-title">Réseaux Sociaux</h3>
              <div className="social-links">
                <a href="https://www.linkedin.com/in/florent-penneçot-8b000138a" target="_blank" className="social-link">
                  <i className="fab fa-linkedin"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 Florent Penneçot . Tous droits réservés.</p>
          <p>Portfolio créé avec Next.js et React</p>
        </div>
      </footer>
    </div>
  );
}
