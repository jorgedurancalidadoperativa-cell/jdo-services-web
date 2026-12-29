'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2, Menu, MessageCircle, X } from 'lucide-react';

// Brand marks are intentionally inline SVGs: lucide-react contains interface icons,
// not official Facebook or Instagram brand exports.
const FacebookBrandIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.6V3.7c-.8-.1-1.5-.2-2.6-.2-2.6 0-4.4 1.6-4.4 4.5v1.9H6.8V13h2.9v8z" />
  </svg>
);

const InstagramBrandIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="17.6" cy="6.7" r="1.1" fill="currentColor" />
  </svg>
);

const WA_NUMBER = '5216568672099';
const whatsapp = (message: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="gj-page">
      <header className="gj-header">
        <div className="gj-nav-inner">
          <a className="gj-brand" href="#inicio" aria-label="GRUPO JDO, inicio">
            <Image src="/logo-grupo-jdo-white.png" alt="Monograma oficial JDO" width={112} height={66} priority />
            <span><strong>GRUPO JDO</strong><small>CORPORATE HOLDING</small></span>
          </a>
          <button className="gj-menu-button" onClick={() => setMenuOpen((v) => !v)} aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
          <nav className={menuOpen ? 'gj-nav gj-nav-open' : 'gj-nav'} aria-label="Navegación principal">
            <a href="#inicio" onClick={() => setMenuOpen(false)}>Inicio</a>
            <a href="#grupo" onClick={() => setMenuOpen(false)}>El grupo</a>
            <a href="#unidades" onClick={() => setMenuOpen(false)}>Unidades de negocio</a>
            <a href="#contacto" onClick={() => setMenuOpen(false)}>Contacto</a>
            <a className="gj-nav-cta" href={whatsapp('Hola, quiero información sobre GRUPO JDO.')} target="_blank" rel="noopener noreferrer">Contáctanos <ArrowUpRight size={15} /></a>
          </nav>
        </div>
      </header>

      <section className="gj-hero" id="inicio">
        <div className="gj-hero-grid" aria-hidden="true" />
        <div className="gj-hero-glow" aria-hidden="true" />
        <div className="gj-container gj-hero-content">
          <div className="gj-eyebrow"><span /> MATRIZ CORPORATIVA · MÉXICO</div>
          <div className="gj-hero-lockup">
            <Image src="/logo-grupo-jdo-white.png" alt="Logotipo oficial GRUPO JDO" width={205} height={122} priority />
            <span>GRUPO JDO</span>
          </div>
          <h1>Una visión.<br /><em>Múltiples soluciones.</em></h1>
          <p>Integramos unidades de negocio especializadas para ofrecer soluciones de mantenimiento, conservación y cuidado de inmuebles.</p>
          <div className="gj-hero-actions">
            <a href="#unidades" className="gj-button gj-button-light">Conoce nuestras unidades <ArrowDown size={17} /></a>
            <a href={whatsapp('Hola, quiero contactar a GRUPO JDO.')} target="_blank" rel="noopener noreferrer" className="gj-button gj-button-outline">Contacto corporativo <MessageCircle size={17} /></a>
          </div>
          <div className="gj-hero-foot"><span>01 / HOLDING EMPRESARIAL</span><span>VERACRUZ · MÉXICO</span></div>
        </div>
        <div className="gj-hero-side" aria-hidden="true"><span>JDO</span><i /></div>
      </section>

      <section className="gj-intro" id="grupo">
        <div className="gj-container gj-intro-grid">
          <div><span className="gj-kicker">SOBRE GRUPO JDO</span><h2>Una estructura.<br /><em>Especialidades distintas.</em></h2></div>
          <div className="gj-intro-copy">
            <p>GRUPO JDO es la matriz corporativa que integra y dirige unidades de negocio con funciones especializadas. Cada unidad conserva su identidad y enfoque, bajo una misma visión empresarial.</p>
            <div className="gj-intro-values"><span><CheckCircle2 /> Dirección corporativa</span><span><CheckCircle2 /> Especialización operativa</span><span><CheckCircle2 /> Visión de crecimiento nacional</span></div>
            <div className="gj-intro-mark"><Image src="/logo-grupo-jdo-black.png" alt="Monograma oficial GRUPO JDO en negro para fondos claros" width={88} height={55} /><span><strong>GRUPO JDO</strong><small>MATRIZ CORPORATIVA</small></span></div>
          </div>
        </div>
      </section>

      <section className="gj-units" id="unidades">
        <div className="gj-container">
          <div className="gj-section-heading">
            <div><span className="gj-kicker">NUESTRAS UNIDADES DE NEGOCIO</span><h2>Dos especialidades.<br /><em>Una misma visión.</em></h2></div>
            <p>Selecciona una unidad para conocer su actividad, servicios y soluciones.</p>
          </div>

          <div className="gj-unit-grid">
            <a
              className="gj-unit-card gj-unit-services"
              href="/services"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir la página completa de J D O SERVICES en una pestaña nueva"
            >
              <span className="gj-unit-top"><span>UNIDAD DE NEGOCIO 01</span><span className="gj-unit-open"><ArrowUpRight /></span></span>
              <span className="gj-unit-logo gj-services-logo"><Image src="/logo-jdo-services-white.png" alt="Logotipo oficial J D O SERVICES para fondo negro" width={800} height={222} /></span>
              <span className="gj-unit-title">J D O SERVICES</span>
              <span className="gj-unit-desc">Administración, seguridad, mantenimiento y conservación integral de comunidades residenciales.</span>
              <span className="gj-unit-link">CONOCER LA UNIDAD COMPLETA <ArrowRight size={16} /></span>
            </a>

            <a
              className="gj-unit-card gj-unit-property"
              href="/property-care"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir la página completa de JDO PROPERTY CARE en una pestaña nueva"
            >
              <span className="gj-unit-top"><span>UNIDAD DE NEGOCIO 02</span><span className="gj-unit-open"><ArrowUpRight /></span></span>
              <span className="gj-property-logo"><Image src="/logo-jdo-property-care.png" alt="Logotipo oficial JDO PROPERTY CARE" width={1358} height={480} /></span>
              <span className="gj-unit-title">JDO PROPERTY CARE</span>
              <span className="gj-unit-desc">Membresías y soluciones especializadas para el cuidado y mantenimiento de inmuebles.</span>
              <span className="gj-unit-link">CONOCER LA UNIDAD COMPLETA <ArrowRight size={16} /></span>
            </a>
          </div>
        </div>
      </section>

      <section className="gj-principles">
        <div className="gj-container gj-principles-inner">
          <div><span className="gj-kicker">DIRECCIÓN CORPORATIVA</span><h2>Una misma visión.<br /><em>Estándares compartidos.</em></h2></div>
          <p>GRUPO JDO establece la dirección estratégica y promueve una operación ordenada, con especialización, seguimiento y mejora continua en cada unidad de negocio.</p>
        </div>
      </section>

      <section className="gj-contact" id="contacto">
        <div className="gj-container gj-contact-inner">
          <div><span className="gj-kicker">CONTACTO CORPORATIVO</span><h2>Construyamos<br /><em>la siguiente solución.</em></h2><p>Para información institucional, alianzas comerciales o servicios de nuestras unidades de negocio, ponte en contacto con nosotros.</p></div>
          <div className="gj-contact-card"><span>GRUPO JDO</span><a href="tel:+5216568672099">656 867 2099</a><a href="mailto:jdoservicesresidencial@gmail.com">jdoservicesresidencial@gmail.com</a><a className="gj-contact-button" href={whatsapp('Hola, quiero contactar a GRUPO JDO.')} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /> Contactar por WhatsApp</a><div className="gj-social-links"><a href="https://www.facebook.com/share/1BpJ1kDTvk/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer"><FacebookBrandIcon size={16} /> Facebook</a><a href="https://www.instagram.com/jdo.services?igsi=eGdwcTltaDB4NDRi" target="_blank" rel="noopener noreferrer"><InstagramBrandIcon size={16} /> Instagram</a></div></div>
        </div>
      </section>

      <footer className="gj-footer">
        <div className="gj-container gj-footer-inner">
          <a className="gj-footer-brand" href="#inicio"><Image src="/logo-grupo-jdo-white.png" alt="Monograma oficial GRUPO JDO" width={95} height={56} /><span><strong>GRUPO JDO</strong><small>CORPORATE HOLDING</small></span></a>
          <div className="gj-footer-units"><span>UNIDADES DE NEGOCIO</span><a href="/services" target="_blank" rel="noopener noreferrer">J D O SERVICES</a><a href="/property-care" target="_blank" rel="noopener noreferrer">JDO PROPERTY CARE</a></div>
          <small>© 2026 GRUPO JDO. Todos los derechos reservados.</small>
        </div>
      </footer>
      <a className="gj-float-wa" href={whatsapp('Hola, quiero información sobre GRUPO JDO.')} target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp"><MessageCircle size={23} /></a>
    </main>
  );
}
