import Image from 'next/image';
import {
  ArrowRight, ArrowUpRight, BadgeCheck, Check, Clock3, DoorOpen,
  Droplets, House, MessageCircle, Paintbrush, ShieldCheck,
  Snowflake, Wrench, Zap, Bug, CalendarCheck, Sparkles,
} from 'lucide-react';
import './property-care.css';

const WA_NUMBER = '5216568672099'; // Número empresarial ya configurado en el sitio V5.
const whatsapp = (message: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

const coverage = [
  {
    number: '01', title: 'Plomería y fontanería', icon: Droplets,
    items: ['Fugas visibles y accesibles', 'Llaves y conexiones', 'Tuberías accesibles', 'Tinacos y conexiones'],
  },
  {
    number: '02', title: 'Electricidad residencial', icon: Zap,
    items: ['Contactos y apagadores', 'Luminarias', 'Reparaciones eléctricas menores', 'Instalaciones existentes'],
  },
  {
    number: '03', title: 'Pintura y resanes', icon: Paintbrush,
    items: ['Retoques de pintura', 'Resanes menores', 'Detalles en paredes', 'Conservación entre inquilinos'],
  },
  {
    number: '04', title: 'Ajustes y reparaciones generales', icon: DoorOpen,
    items: ['Puertas y ventanas', 'Chapas y bisagras', 'Herrajes', 'Desperfectos domésticos menores'],
  },
  {
    number: '05', title: 'Tinacos y conexiones', icon: House,
    items: ['Revisión de accesorios', 'Conexiones hidráulicas', 'Problemas de funcionamiento accesibles'],
  },
  {
    number: '06', title: 'Mantenimiento residencial', icon: Wrench,
    items: ['Conservación general', 'Atención de reportes', 'Reparaciones ordinarias dentro de cobertura'],
  },
];

export const metadata = {
  title: 'JDO PROPERTY CARE | Una unidad de negocio de GRUPO JDO',
  description: 'Membresía de mantenimiento residencial, cuidado de inmuebles y servicios de administración inmobiliaria de JDO PROPERTY CARE, una unidad de negocio de GRUPO JDO.',
};

export default function PropertyCarePage() {
  const membershipMessage = 'Hola, me interesa conocer y contratar la membresía de JDO PROPERTY CARE.';
  const generalMessage = 'Hola, quiero información sobre JDO PROPERTY CARE.';
  const rentalMessage = 'Hola, me interesa el servicio de administración inmobiliaria JDO RENTAL MANAGEMENT.';

  return (
    <main className="pc-page">
      <header className="pc-header">
        <a className="pc-header-logo" href="/" aria-label="Regresar al portal corporativo GRUPO JDO">
          <Image src="/logo-jdo-property-care.png" alt="J D O SERVICES PROPERTY CARE" width={1358} height={480} priority />
          <span>UNA UNIDAD DE NEGOCIO DE GRUPO JDO</span>
        </a>
        <nav className="pc-nav" aria-label="Navegación PROPERTY CARE">
          <a href="#membresia">Membresía</a>
          <a href="#cobertura">Cobertura</a>
          <a href="#adicionales">Servicios adicionales</a>
          <a href="#rental">Administración</a>
        </nav>
        <a className="pc-nav-cta" href={whatsapp(generalMessage)} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={16} /> WhatsApp
        </a>
      </header>

      <section className="pc-hero">
        <div className="pc-hero-photo" aria-hidden="true" />
        <div className="pc-hero-shade" aria-hidden="true" />
        <div className="pc-container pc-hero-content">
          <div className="pc-eyebrow"><span /> UNA UNIDAD DE NEGOCIO DE GRUPO JDO</div>
          <h1>JDO PROPERTY<br /><em>CARE.</em></h1>
          <p className="pc-hero-subtitle">MANTENIMIENTO RESIDENCIAL Y ADMINISTRACIÓN INMOBILIARIA</p>
          <p className="pc-hero-copy">Nos encargamos de mantener tu propiedad en óptimas condiciones. Disfruta de la tranquilidad de contar con un equipo técnico para atender las necesidades de mantenimiento de tu inmueble.</p>
          <div className="pc-hero-actions">
            <a className="pc-button pc-button-primary" href={whatsapp(membershipMessage)} target="_blank" rel="noopener noreferrer">QUIERO INFORMACIÓN <ArrowUpRight size={17} /></a>
            <a className="pc-button pc-button-outline" href="#membresia">CONOCE LA MEMBRESÍA <ArrowRight size={16} /></a>
          </div>
          <div className="pc-hero-note"><ShieldCheck size={16} /> Un aliado técnico para cuidar tu propiedad durante todo el año.</div>
        </div>
        <div className="pc-hero-index">PROPERTY CARE <span> / </span> 01—06</div>
      </section>

      <section id="membresia" className="pc-section pc-membership">
        <div className="pc-container">
          <div className="pc-section-heading pc-heading-centered">
            <span className="pc-kicker">CUIDADO CONTINUO PARA TU INMUEBLE</span>
            <h2>Tu propiedad siempre<br /><em>en óptimas condiciones.</em></h2>
            <p>Con nuestra membresía tendrás disponibles visitas técnicas durante el año para atender los desperfectos ordinarios de tu propiedad, sin tener que buscar diferentes técnicos cada vez que surja una necesidad.</p>
          </div>
          <div className="pc-benefits">
            <article><div className="pc-benefit-icon"><Wrench /></div><strong>15</strong><span>VISITAS TÉCNICAS</span><small>Por periodo contractual</small></article>
            <article><div className="pc-benefit-icon"><CalendarCheck /></div><strong>12</strong><span>MESES DE VIGENCIA</span><small>Por contrato anual</small></article>
            <article><div className="pc-benefit-icon"><Clock3 /></div><strong>4</strong><span>HORAS POR VISITA</span><small>Hasta cuatro horas</small></article>
            <article><div className="pc-benefit-icon"><BadgeCheck /></div><strong className="pc-word-benefit">INCLUIDA</strong><span>MANO DE OBRA</span><small>En mantenimiento ordinario</small></article>
          </div>
          <div className="pc-membership-note"><Sparkles size={18} /><p>Las 15 visitas corresponden a cada periodo contractual de 12 meses. Las visitas no utilizadas no son acumulables ni transferibles al siguiente periodo.</p></div>
        </div>
      </section>

      <section id="cobertura" className="pc-section pc-coverage">
        <div className="pc-container">
          <div className="pc-section-heading pc-heading-row">
            <div><span className="pc-kicker">COBERTURA DE LA MEMBRESÍA</span><h2>¿Qué incluye<br /><em>PROPERTY CARE?</em></h2></div>
            <p>Un conjunto de especialidades para atender necesidades habituales de mantenimiento residencial y conservar tu inmueble en buenas condiciones.</p>
          </div>
          <div className="pc-coverage-grid">
            {coverage.map(({ number, title, icon: Icon, items }) => (
              <article className="pc-coverage-card" key={number}>
                <div className="pc-card-top"><div className="pc-service-icon"><Icon size={22} /></div><span>{number}</span></div>
                <h3>{title}</h3>
                <ul>{items.map((item) => <li key={item}><Check size={14} />{item}</li>)}</ul>
              </article>
            ))}
          </div>
          <p className="pc-coverage-footnote">Los trabajos están sujetos a los límites de la membresía, las condiciones de seguridad y la evaluación técnica correspondiente.</p>
        </div>
      </section>

      <section className="pc-materials">
        <div className="pc-container pc-materials-inner">
          <div className="pc-materials-copy">
            <span className="pc-kicker">TRANSPARENCIA EN CADA SERVICIO</span>
            <h2>La mano de obra<br /><em>está incluida.</em></h2>
            <p>Los materiales, refacciones y piezas necesarias para realizar cada reparación son cubiertos por el propietario.</p>
            <div className="pc-materials-rule"><ShieldCheck size={22} /><span>JDO informará previamente el coste y entregará la nota o comprobante correspondiente de los materiales adquiridos.</span></div>
            <a className="pc-button pc-button-primary" href={whatsapp('Hola, quiero conocer más sobre la membresía y el proceso de materiales de JDO PROPERTY CARE.')} target="_blank" rel="noopener noreferrer">CONSULTAR POR WHATSAPP <ArrowUpRight size={17} /></a>
          </div>
          <div className="pc-material-visual">
            <div className="pc-material-photo" />
            <div className="pc-material-stamp"><span>JDO</span><b>TRABAJO<br />TRANSPARENTE</b><small>PROPERTY CARE</small></div>
          </div>
        </div>
      </section>

      <section id="adicionales" className="pc-section pc-extras">
        <div className="pc-container">
          <div className="pc-section-heading pc-heading-centered">
            <span className="pc-kicker">SOLUCIONES COMPLEMENTARIAS</span>
            <h2>Servicios <em>adicionales.</em></h2>
            <p>Atenciones especializadas disponibles bajo cotización independiente, de acuerdo con las características de tu inmueble.</p>
          </div>
          <div className="pc-extra-grid">
            <article className="pc-extra-card pc-extra-ac">
              <div className="pc-extra-icon"><Snowflake size={26} /></div><span className="pc-extra-tag">SERVICIO POR SEPARADO</span>
              <h3>Mantenimiento preventivo de aires acondicionados</h3>
              <p>Limpieza y mantenimiento de equipos, revisión de funcionamiento y limpieza de filtros y componentes accesibles.</p>
              <a href={whatsapp('Hola, quiero cotizar mantenimiento preventivo de aires acondicionados.')} target="_blank" rel="noopener noreferrer">Cotizar servicio <ArrowUpRight size={16} /></a>
            </article>
            <article className="pc-extra-card pc-extra-pest">
              <div className="pc-extra-icon"><Bug size={26} /></div><span className="pc-extra-tag">SERVICIO POR SEPARADO</span>
              <h3>Fumigación y control de plagas</h3>
              <p>Tratamientos preventivos y control de plagas mediante un servicio especializado según las características del inmueble.</p>
              <a href={whatsapp('Hola, quiero cotizar fumigación y control de plagas.')} target="_blank" rel="noopener noreferrer">Cotizar servicio <ArrowUpRight size={16} /></a>
            </article>
          </div>
          <div className="pc-extra-disclaimer"><Check size={16} /> Estos servicios no están incluidos en la mensualidad de mantenimiento ni consumen las 15 visitas de la membresía.</div>
        </div>
      </section>

      <section id="rental" className="pc-rental">
        <div className="pc-rental-image" aria-hidden="true" />
        <div className="pc-container pc-rental-inner">
          <div className="pc-rental-copy">
            <span className="pc-kicker">JDO RENTAL MANAGEMENT</span>
            <h2>Nosotros nos encargamos<br />de <em>rentar tu propiedad.</em></h2>
            <p>Además de conservar tu inmueble, podemos apoyarte con su promoción, búsqueda de inquilinos y administración de la renta para que no tengas que ocuparte personalmente de todo el proceso.</p>
            <div className="pc-rental-services">
              {['Promoción del inmueble', 'Búsqueda de inquilinos', 'Coordinación de visitas', 'Apoyo en el proceso de arrendamiento', 'Seguimiento de rentas', 'Coordinación de reportes de mantenimiento'].map((item) => <span key={item}><Check size={15} />{item}</span>)}
            </div>
            <a className="pc-button pc-button-primary" href={whatsapp(rentalMessage)} target="_blank" rel="noopener noreferrer">ME INTERESA LA ADMINISTRACIÓN <ArrowUpRight size={17} /></a>
          </div>
          <div className="pc-commission-card">
            <span>COMISIÓN DE ADMINISTRACIÓN</span>
            <strong>15<small>%</small></strong>
            <b>DE LA RENTA MENSUAL EFECTIVAMENTE COBRADA</b>
            <div className="pc-commission-line" />
            <p>Servicio opcional e independiente de la membresía de mantenimiento. Se contrata mediante un acuerdo separado.</p>
          </div>
        </div>
      </section>

      <section className="pc-final-cta">
        <div className="pc-container pc-final-inner">
          <div><span className="pc-kicker">TU PROPIEDAD, EN BUENAS MANOS</span><h2>Cuida tu inversión.<br /><em>Nosotros te ayudamos.</em></h2><p>Conoce la membresía JDO PROPERTY CARE y encuentra la solución adecuada para tu inmueble.</p></div>
          <div className="pc-final-actions">
            <a className="pc-button pc-button-primary" href={whatsapp(membershipMessage)} target="_blank" rel="noopener noreferrer">CONTRATAR MEMBRESÍA <ArrowUpRight size={17} /></a>
            <a className="pc-button pc-button-outline" href={whatsapp(generalMessage)} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /> CONTACTAR POR WHATSAPP</a>
          </div>
        </div>
      </section>

      <footer className="pc-footer">
        <div className="pc-container pc-footer-inner">
          <a href="/" aria-label="Regresar al portal corporativo GRUPO JDO"><Image src="/logo-jdo-property-care.png" alt="J D O SERVICES PROPERTY CARE" width={1358} height={480} /></a>
          <p>Una unidad de negocio de GRUPO JDO.<br />Mantenimiento residencial y cuidado de inmuebles.</p>
          <span>© 2026 GRUPO JDO. Todos los derechos reservados.</span>
        </div>
      </footer>
      <a className="pc-float-wa" href={whatsapp(generalMessage)} target="_blank" rel="noopener noreferrer" aria-label="Contactar a JDO PROPERTY CARE por WhatsApp"><MessageCircle size={25} /><span>WhatsApp</span></a>
    </main>
  );
}
