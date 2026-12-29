'use client';

import Image from 'next/image';
import { useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Bell, Building2, Camera, Check,
  CheckCircle2, ChevronUp, ClipboardList, Droplets, Flower2, House, Menu,
  MessageCircle, Paintbrush, ShieldCheck, Smartphone, Sparkles, Users,
  Wrench, X, Zap, QrCode, Snowflake, Bug,
} from 'lucide-react';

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

type IconType = typeof Wrench;
type ServiceItem = { title: string; summary: string; details: string[]; icon: IconType };

const serviceItems: ServiceItem[] = [
  {
    title: 'Administración de clústeres y residenciales',
    summary: 'Coordinación de la operación y conservación de comunidades residenciales.',
    details: [
      'Coordinación y seguimiento de los servicios contratados para el residencial.',
      'Atención y seguimiento de solicitudes e incidencias de residentes y administración.',
      'Organización y supervisión de actividades de mantenimiento y conservación de áreas comunes.',
      'Coordinación del personal operativo y seguimiento de proveedores, de acuerdo con el alcance contratado.',
    ], icon: Building2,
  },
  {
    title: 'Seguridad y control de accesos',
    summary: 'Servicios de seguridad y control de entradas y salidas en instalaciones residenciales.',
    details: [
      'Prestación y coordinación de servicios de seguridad privada conforme al servicio contratado.',
      'Control y registro de accesos de visitantes y proveedores.',
      'Apoyo en la aplicación de protocolos de acceso del residencial.',
      'Vinculación con el sistema de códigos QR de J D O SERVICES APP cuando el residencial utiliza la plataforma.',
    ], icon: ShieldCheck,
  },
  {
    title: 'Rondines y supervisión',
    summary: 'Recorridos de vigilancia y seguimiento de las condiciones operativas.',
    details: [
      'Recorridos de supervisión en las áreas y puntos definidos por el servicio.',
      'Observación y reporte de incidencias detectadas durante los recorridos.',
      'Seguimiento de novedades y comunicación con la administración correspondiente.',
    ], icon: ClipboardList,
  },
  {
    title: 'Mantenimiento general',
    summary: 'Atención preventiva y correctiva para conservar instalaciones y espacios en condiciones adecuadas.',
    details: [
      'Revisión y atención de necesidades generales de mantenimiento.',
      'Reparaciones y ajustes de acuerdo con el diagnóstico y alcance autorizado.',
      'Conservación de instalaciones, mobiliario y elementos de uso común.',
      'Seguimiento de trabajos ejecutados y reporte de servicio.',
    ], icon: Wrench,
  },
  {
    title: 'Mantenimiento de albercas',
    summary: 'Limpieza y conservación de albercas y sus condiciones de funcionamiento.',
    details: [
      'Limpieza y mantenimiento periódico de la alberca conforme a la frecuencia contratada.',
      'Revisión visual de las condiciones generales del área y del sistema accesible.',
      'Seguimiento de incidencias y reporte de necesidades de atención especializada.',
    ], icon: Droplets,
  },
  {
    title: 'Jardinería profesional',
    summary: 'Cuidado y conservación de jardines y áreas verdes.',
    details: [
      'Riego y cuidado general de áreas verdes.',
      'Poda y conservación de plantas y jardines.',
      'Limpieza y recolección de residuos vegetales.',
      'Fumigación únicamente cuando esté contemplada en el alcance contratado y sea realizada bajo las condiciones correspondientes.',
    ], icon: Flower2,
  },
  {
    title: 'Limpieza general y áreas comunes',
    summary: 'Limpieza y conservación de calles y espacios compartidos del residencial.',
    details: [
      'Limpieza general de las áreas comunes incluidas en el servicio contratado.',
      'Recolección de residuos y conservación del orden de los espacios.',
      'Reporte de condiciones que requieran mantenimiento o atención adicional.',
    ], icon: Sparkles,
  },
  {
    title: 'Electricidad',
    summary: 'Diagnóstico, instalaciones, reparaciones y mantenimiento eléctrico.',
    details: [
      'Revisión de fallas y necesidades eléctricas.',
      'Atención de contactos, apagadores y luminarias.',
      'Reparaciones e instalaciones de acuerdo con la evaluación técnica y el alcance autorizado.',
    ], icon: Zap,
  },
  {
    title: 'Plomería',
    summary: 'Atención de fugas, instalaciones y mantenimiento hidráulico.',
    details: [
      'Revisión y atención de fugas visibles y accesibles.',
      'Reparación o sustitución de llaves y conexiones, según diagnóstico.',
      'Atención de tuberías, instalaciones y componentes hidráulicos accesibles.',
    ], icon: Droplets,
  },
  {
    title: 'Pintura',
    summary: 'Renovación de acabados y mantenimiento de superficies.',
    details: [
      'Preparación y mantenimiento de superficies.',
      'Aplicación de pintura y renovación de acabados.',
      'Resanes y trabajos complementarios conforme a la cotización autorizada.',
    ], icon: Paintbrush,
  },
  {
    title: 'Impermeabilización',
    summary: 'Protección de techos y superficies contra humedad y filtraciones.',
    details: [
      'Revisión de las condiciones de la superficie a tratar.',
      'Preparación del área y aplicación del sistema de impermeabilización cotizado.',
      'Definición de materiales, alcance y garantía en la propuesta específica del servicio.',
    ], icon: House,
  },
  {
    title: 'Lavado de tinacos',
    summary: 'Limpieza preventiva de tinacos para contribuir al cuidado del almacenamiento de agua.',
    details: [
      'Programación del servicio conforme a la propuesta y las condiciones del residencial.',
      'La frecuencia semestral se contempla cuando así esté incluida en el servicio contratado.',
      'Reporte de condiciones observadas que requieran atención adicional.',
    ], icon: Droplets,
  },
  {
    title: 'Servicios para empresas',
    summary: 'Soluciones de mantenimiento para condominios, residenciales y empresas.',
    details: [
      'Evaluación de las necesidades de mantenimiento de la instalación.',
      'Propuesta de servicios y frecuencias de atención de acuerdo con la operación del cliente.',
      'Coordinación, ejecución y seguimiento de los trabajos incluidos en el contrato.',
    ], icon: Users,
  },
];

const appFeatures = [
  { title: 'Códigos QR para visitas', text: 'Genera y comparte códigos QR temporales para facilitar el control de acceso de tus visitantes.', icon: QrCode },
  { title: 'Vehículos e historial de accesos', text: 'Administra los vehículos registrados y consulta el historial de accesos desde la plataforma.', icon: ClipboardList },
  { title: 'Notificaciones en tiempo real', text: 'Recibe avisos e información relevante sobre la operación y las áreas comunes.', icon: Bell },
  { title: 'Reportes y seguimiento', text: 'Registra incidencias, adjunta evidencia y consulta su avance con administración y operación.', icon: Camera },
];

const propertyCoverage = [
  { title: 'Plomería y fontanería', text: 'Fugas visibles y accesibles, llaves y conexiones, tuberías accesibles, tinacos y conexiones.' },
  { title: 'Electricidad residencial', text: 'Contactos y apagadores, luminarias, reparaciones eléctricas menores e instalaciones existentes.' },
  { title: 'Pintura y resanes', text: 'Retoques de pintura, resanes menores, detalles en paredes y conservación entre inquilinos.' },
  { title: 'Ajustes y reparaciones generales', text: 'Puertas y ventanas, chapas y bisagras, herrajes y desperfectos domésticos menores.' },
  { title: 'Tinacos y conexiones', text: 'Revisión de accesorios, conexiones hidráulicas y problemas de funcionamiento accesibles.' },
  { title: 'Mantenimiento residencial', text: 'Conservación general, atención de reportes y reparaciones ordinarias dentro de cobertura.' },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState<'services' | 'property' | null>(null);

  const toggle = (unit: 'services' | 'property') => setExpanded((current) => current === unit ? null : unit);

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
            <button type="button" className={`gj-unit-card gj-unit-services ${expanded === 'services' ? 'is-active' : ''}`} onClick={() => toggle('services')} aria-expanded={expanded === 'services'} aria-controls="services-details">
              <span className="gj-unit-top"><span>UNIDAD DE NEGOCIO 01</span><span className="gj-unit-open">{expanded === 'services' ? <ChevronUp /> : <ArrowUpRight />}</span></span>
              <span className="gj-unit-logo gj-services-logo"><Image src="/logo-jdo-services-black.png" alt="J D O SERVICES" width={800} height={222} /></span>
              <span className="gj-unit-title">J D O SERVICES</span>
              <span className="gj-unit-desc">Mantenimiento, conservación y administración de comunidades residenciales y espacios de trabajo.</span>
              <span className="gj-unit-link">{expanded === 'services' ? 'CERRAR INFORMACIÓN' : 'EXPLORAR SERVICIOS'} <ArrowRight size={16} /></span>
            </button>

            <button type="button" className={`gj-unit-card gj-unit-property ${expanded === 'property' ? 'is-active' : ''}`} onClick={() => toggle('property')} aria-expanded={expanded === 'property'} aria-controls="property-details">
              <span className="gj-unit-top"><span>UNIDAD DE NEGOCIO 02</span><span className="gj-unit-open">{expanded === 'property' ? <ChevronUp /> : <ArrowUpRight />}</span></span>
              <span className="gj-property-logo"><Image src="/logo-jdo-property-care.png" alt="JDO SERVICES PROPERTY CARE" width={1358} height={480} /></span>
              <span className="gj-unit-title">JDO PROPERTY CARE</span>
              <span className="gj-unit-desc">Membresías y soluciones especializadas para el cuidado y mantenimiento de inmuebles.</span>
              <span className="gj-unit-link">{expanded === 'property' ? 'CERRAR INFORMACIÓN' : 'EXPLORAR SERVICIOS'} <ArrowRight size={16} /></span>
            </button>
          </div>

          {expanded === 'services' && (
            <section className="gj-detail-panel gj-detail-services" id="services-details" aria-label="Detalle de J D O SERVICES">
              <div className="gj-detail-header">
                <div><span className="gj-kicker gj-green-text">UNIDAD 01 · SERVICIOS INTEGRALES</span><h3>J D O SERVICES</h3><p>Soluciones para el mantenimiento, conservación, seguridad y operación de residenciales, fraccionamientos, condominios y empresas.</p></div>
                <Image src="/logo-jdo-services-white.png" alt="J D O SERVICES" width={450} height={124} />
              </div>
              <div className="gj-detail-subhead"><span className="gj-kicker gj-green-text">CATÁLOGO DE SERVICIOS</span><p>Conoce las actividades que integran nuestra oferta de servicios. El alcance y la frecuencia se establecen en cada propuesta o contrato.</p></div>
              <div className="gj-service-grid">
                {serviceItems.map(({ title, summary, details, icon: Icon }, index) => (
                  <article className="gj-service-card" key={title}>
                    <div className="gj-service-card-top"><span className="gj-service-icon"><Icon size={21} /></span><span>{String(index + 1).padStart(2, '0')}</span></div>
                    <h4>{title}</h4><p>{summary}</p>
                    <ul>{details.map((detail) => <li key={detail}><Check size={14} />{detail}</li>)}</ul>
                  </article>
                ))}
              </div>

              <section className="gj-app-panel" id="plataforma">
                <div className="gj-app-heading">
                  <div><span className="gj-kicker gj-green-text">TECNOLOGÍA AL SERVICIO DE LA OPERACIÓN</span><h3>J D O SERVICES APP</h3><p>Una plataforma para conectar residentes, administración y personal operativo desde un solo lugar.</p></div>
                  <div className="gj-app-symbol"><Smartphone size={38} /></div>
                </div>
                <div className="gj-app-grid">
                  {appFeatures.map(({ title, text, icon: Icon }, index) => <article key={title}><span className="gj-app-icon"><Icon size={21} /></span><small>0{index + 1}</small><h4>{title}</h4><p>{text}</p></article>)}
                </div>
                <div className="gj-app-bottom"><span>RESIDENTES · ADMINISTRACIÓN · OPERACIÓN</span><a href={whatsapp('Hola, quiero conocer J D O SERVICES APP y solicitar una demostración.')} target="_blank" rel="noopener noreferrer">Solicitar demostración <ArrowUpRight size={16} /></a></div>
              </section>

              <div className="gj-workflow">
                <span className="gj-kicker gj-green-text">NUESTRA METODOLOGÍA</span>
                <div className="gj-workflow-grid">
                  {[
                    ['01', 'Diagnóstico', 'Identificamos necesidades y condiciones del servicio.'],
                    ['02', 'Planeación', 'Definimos actividades, alcance y frecuencia.'],
                    ['03', 'Ejecución', 'Realizamos los trabajos acordados.'],
                    ['04', 'Supervisión', 'Verificamos la ejecución y damos seguimiento.'],
                    ['05', 'Reporte y mejora', 'Documentamos avances y oportunidades de mejora.'],
                  ].map(([number, title, text]) => <article key={number}><b>{number}</b><h4>{title}</h4><p>{text}</p></article>)}
                </div>
              </div>
              <div className="gj-detail-cta"><div><strong>¿Necesitas un servicio para tu residencial o empresa?</strong><span>Cuéntanos qué necesitas y preparamos una propuesta de acuerdo con el alcance requerido.</span></div><a href={whatsapp('Hola, quiero solicitar información y cotización de J D O SERVICES.')} target="_blank" rel="noopener noreferrer">Solicitar cotización <ArrowUpRight size={16} /></a></div>
            </section>
          )}

          {expanded === 'property' && (
            <section className="gj-detail-panel gj-detail-property" id="property-details" aria-label="Detalle de JDO PROPERTY CARE">
              <div className="gj-detail-header">
                <div><span className="gj-kicker gj-purple-text">UNIDAD 02 · CUIDADO DE INMUEBLES</span><h3>JDO PROPERTY CARE</h3><p>Un modelo de mantenimiento residencial por membresía, diseñado para atender necesidades ordinarias de conservación de cada inmueble.</p></div>
                <Image src="/logo-jdo-property-care.png" alt="JDO SERVICES PROPERTY CARE" width={500} height={177} />
              </div>
              <div className="gj-membership-stats">
                <article><strong>15</strong><span>VISITAS TÉCNICAS</span><small>Por periodo contractual</small></article>
                <article><strong>12</strong><span>MESES DE VIGENCIA</span><small>Contrato anual</small></article>
                <article><strong>4</strong><span>HORAS POR VISITA</span><small>Hasta cuatro horas</small></article>
                <article><strong>100%</strong><span>MANO DE OBRA</span><small>Incluida en mantenimiento ordinario</small></article>
              </div>
              <div className="gj-property-note"><ShieldCheck size={19} /><p>Las 15 visitas corresponden a cada periodo contractual de 12 meses. Las visitas no utilizadas no son acumulables ni transferibles al siguiente periodo.</p></div>
              <div className="gj-detail-subhead"><span className="gj-kicker gj-purple-text">COBERTURA DE LA MEMBRESÍA</span><p>Especialidades para atender necesidades habituales de mantenimiento residencial, sujetas a los límites de la membresía y a la evaluación técnica correspondiente.</p></div>
              <div className="gj-property-coverage">
                {propertyCoverage.map((item, index) => <article key={item.title}><span>0{index + 1}</span><div><h4>{item.title}</h4><p>{item.text}</p></div></article>)}
              </div>
              <div className="gj-two-columns">
                <article className="gj-property-info-card"><span className="gj-kicker gj-purple-text">SERVICIOS ADICIONALES</span><h4>Atenciones por separado</h4><p>Se cotizan de forma independiente y no están incluidas en la mensualidad de mantenimiento ni consumen las 15 visitas de la membresía.</p><ul><li><Snowflake size={16} /> Mantenimiento preventivo de aires acondicionados.</li><li><Bug size={16} /> Fumigación y control de plagas.</li></ul></article>
                <article className="gj-property-info-card"><span className="gj-kicker gj-purple-text">TRANSPARENCIA EN MATERIALES</span><h4>Mano de obra incluida</h4><p>Los materiales, refacciones y piezas necesarios para realizar cada reparación son cubiertos por el propietario. JDO informa previamente el costo y entrega la nota o comprobante correspondiente.</p></article>
              </div>
              <section className="gj-rental-panel">
                <div><span className="gj-kicker gj-purple-text">JDO RENTAL MANAGEMENT</span><h4>Administración de renta inmobiliaria</h4><p>Servicio opcional e independiente de la membresía de mantenimiento, contratado mediante un acuerdo separado.</p><ul><li>Promoción del inmueble.</li><li>Búsqueda de inquilinos.</li><li>Coordinación de visitas.</li><li>Apoyo en el proceso de arrendamiento.</li><li>Seguimiento de rentas.</li><li>Coordinación de reportes de mantenimiento.</li></ul></div>
                <div className="gj-rental-rate"><span>COMISIÓN DE ADMINISTRACIÓN</span><strong>15<small>%</small></strong><b>DE LA RENTA MENSUAL EFECTIVAMENTE COBRADA</b></div>
              </section>
              <div className="gj-detail-cta gj-property-cta"><div><strong>Conoce la membresía JDO PROPERTY CARE.</strong><span>Consulta las condiciones y encuentra la solución adecuada para tu inmueble.</span></div><div className="gj-cta-actions"><a href="/property-care" className="gj-detail-link">Ver página completa <ArrowRight size={16} /></a><a href={whatsapp('Hola, quiero información sobre la membresía JDO PROPERTY CARE.')} target="_blank" rel="noopener noreferrer">Solicitar información <ArrowUpRight size={16} /></a></div></div>
            </section>
          )}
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
          <div className="gj-footer-units"><span>UNIDADES DE NEGOCIO</span><a href="#unidades" onClick={() => setExpanded('services')}>J D O SERVICES</a><a href="#unidades" onClick={() => setExpanded('property')}>JDO PROPERTY CARE</a></div>
          <small>© 2026 GRUPO JDO. Todos los derechos reservados.</small>
        </div>
      </footer>
      <a className="gj-float-wa" href={whatsapp('Hola, quiero información sobre GRUPO JDO.')} target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp"><MessageCircle size={23} /></a>
    </main>
  );
}
