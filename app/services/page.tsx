import Image from 'next/image';
import type { Metadata } from 'next';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Bell, Building2, CalendarDays,
  Check, ClipboardCheck, Droplets, FileText, LockKeyhole, MessageCircle,
  QrCode, ShieldCheck, Smartphone, Sprout, Waves, Wrench,
} from 'lucide-react';
import './services.css';

const PHONE = '5216568672099';
const contactUrl = (message: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

export const metadata: Metadata = {
  title: 'J D O SERVICES | Administración, mantenimiento y conservación residencial',
  description: 'Servicios integrales de seguridad, control de accesos, jardinería, mantenimiento de albercas y operación residencial de J D O SERVICES, una unidad de GRUPO JDO.',
};

const serviceSections = [
  {
    number: '01', title: 'Seguridad y control de acceso', icon: ShieldCheck,
    lead: 'Personal de seguridad con herramientas digitales para registrar y dar seguimiento a los movimientos del residencial.',
    points: [
      'Guardias de seguridad capacitados en turnos de 12 horas.',
      'Vigilancia continua y verificación de entradas y salidas de residentes, visitantes, proveedores y vehículos.',
      'Registro digital de fecha, hora, persona, vivienda, vehículo y motivo de ingreso, según corresponda.',
      'Accesos de visitantes mediante códigos QR con vigencia determinada, gestionados desde la aplicación para residentes.',
      'Rondas de seguridad en las áreas y puntos definidos para el residencial.',
      'Registro de rondines mediante escaneo de puntos QR, con evidencia de puntos visitados, fecha y hora.',
      'Registro de incidentes, novedades y reporte diario de actividades para la administración.',
      'Respuesta y reporte oportuno ante emergencias e incidentes de seguridad.',
      'Monitoreo de CCTV únicamente en residenciales que cuenten con equipo de monitoreo y cuando forme parte del servicio contratado.',
    ],
  },
  {
    number: '02', title: 'Jardinería y conservación de áreas verdes', icon: Sprout,
    lead: 'Cuidado de jardines privados y espacios verdes comunes, incluidos accesos, banquetas y perímetros del clúster.',
    points: [
      'Riego de jardines privados y áreas verdes comunes, con frecuencia ajustada a las necesidades estacionales.',
      'Mantenimiento y corte de césped; la propuesta establece poda de pasto cada 15 días.',
      'Poda de plantas y arbustos para conservar su forma y crecimiento.',
      'Fertilización y control de plagas en la vegetación.',
      'Retiro de maleza y limpieza de áreas verdes en jardines, banquetas, accesos y exteriores del clúster.',
      'Conservación de árboles y trabajos preventivos como el encalado de la parte inferior de los troncos.',
    ],
  },
  {
    number: '03', title: 'Mantenimiento integral de albercas', icon: Waves,
    lead: 'Atención enfocada en mantener las albercas limpias, seguras y en condiciones adecuadas de uso, con registro digital de cada jornada.',
    points: [
      'Inspección general del agua, superficies, equipos y sistemas de filtrado.',
      'Limpieza de residuos, hojas, insectos y suciedad en fondo y paredes.',
      'Verificación del funcionamiento de bombas, filtros y componentes del sistema.',
      'Medición y ajuste del cloro y de los productos necesarios para el agua.',
      'Medición y ajuste de pH para mantener el balance del agua.',
      'Revisión preventiva de bombas, calentadores, iluminación y demás equipos.',
      'Registro de las actividades y evidencia mediante J D O SERVICES APP.',
      'Consulta del estatus y disponibilidad de la alberca. En la presentación, los cambios se muestran automáticamente conforme a la actividad que realiza el alberquero.',
    ],
  },
];

const poolPhotos = [
  { src: '/images/services/pool-user-01.webp', alt: 'Alberca residencial con andadores y área de descanso', caption: 'Instalaciones residenciales' },
  { src: '/images/services/pool-user-02.webp', alt: 'Alberca residencial con pérgola y áreas comunes', caption: 'Áreas de alberca y convivencia' },
  { src: '/images/services/pool-user-03.webp', alt: 'Vista de alberca y entorno residencial', caption: 'Alberca y entorno del clúster' },
  { src: '/images/services/pool-residential-01.webp', alt: 'Fotografía de alberca residencial de la propuesta corporativa', caption: 'Referencia fotográfica de la propuesta' },
  { src: '/images/services/pool-residential-02.webp', alt: 'Fotografía de alberca residencial de la propuesta corporativa', caption: 'Referencia fotográfica de la propuesta' },
  { src: '/images/services/pool-residential-03.webp', alt: 'Fotografía de alberca residencial de la propuesta corporativa', caption: 'Referencia fotográfica de la propuesta' },
];

const teamPhotos = [
  { src: '/images/services/employee-gardening-poolside.webp', alt: 'Colaborador realizando labores de jardinería junto a una alberca', caption: 'Cuidado de jardinería en área residencial' },
  { src: '/images/services/employee-whitewashing-palm.webp', alt: 'Colaborador realizando encalado preventivo en una palmera', caption: 'Conservación preventiva del arbolado' },
  { src: '/images/services/employee-garden-bed-01.webp', alt: 'Colaborador preparando un área de jardín junto a la alberca', caption: 'Preparación y mantenimiento de jardineras' },
  { src: '/images/services/employee-garden-bed-02.webp', alt: 'Colaborador trabajando en una franja verde junto a la banqueta', caption: 'Conservación de áreas verdes exteriores' },
];

type AppScreen = { src: string; title: string; alt: string; width: number; height: number; wide?: boolean };
type AppGroup = { id: string; title: string; description: string; screens: AppScreen[] };
const appGallery: AppGroup[] = [
  {
    id: 'residentes', title: 'Acceso, panel y notificaciones',
    description: 'Ingreso individual, consulta del panel del residente y avisos relacionados con el clúster.',
    screens: [
      { src: '/images/app/app-login.webp', title: 'Acceso individual', alt: 'Pantalla de acceso de JDO SERVICES APP', width: 563, height: 1150 },
      { src: '/images/app/resident-dashboard.webp', title: 'Panel del residente', alt: 'Panel principal de JDO SERVICES APP para residente', width: 529, height: 1150 },
      { src: '/images/app/push-notifications-on.webp', title: 'Notificaciones activadas', alt: 'Configuración de notificaciones activadas en la aplicación', width: 528, height: 1150 },
      { src: '/images/app/push-notifications-off.webp', title: 'Notificaciones desactivadas', alt: 'Configuración de notificaciones desactivadas en la aplicación', width: 529, height: 1150 },
    ],
  },
  {
    id: 'albercas', title: 'Estatus de alberca y avisos operativos',
    description: 'La presentación muestra tres estatus de alberca y avisos temporales cuando se realizan actividades de poda o fumigación.',
    screens: [
      { src: '/images/app/pool-maintenance-status.webp', title: 'Alberca en mantenimiento', alt: 'Pantalla de estatus alberca en mantenimiento', width: 767, height: 1150 },
      { src: '/images/app/pool-chemical-closure.webp', title: 'Alberca cerrada por químicos', alt: 'Pantalla de estatus alberca cerrada por químicos', width: 767, height: 1150 },
      { src: '/images/app/pool-available-status.webp', title: 'Alberca disponible al público', alt: 'Pantalla de estatus alberca disponible al público', width: 767, height: 1150 },
      { src: '/images/app/gardening-alerts.webp', title: 'Avisos de poda y fumigación', alt: 'Pantalla de avisos de actividades de jardinería y fumigación', width: 767, height: 1150 },
    ],
  },
  {
    id: 'qr', title: 'Códigos QR y control de accesos',
    description: 'El residente registra a su visita, comparte el QR y puede mostrarlo al guardia. La presentación también muestra el reporte diario de accesos.',
    screens: [
      { src: '/images/app/qr-visitor-form.webp', title: 'Datos de la visita', alt: 'Formulario original para generar código QR de visita', width: 530, height: 1150 },
      { src: '/images/app/qr-visitor-card.webp', title: 'Código QR generado', alt: 'Pantalla original del código QR de visita generado', width: 562, height: 1150 },
      { src: '/images/app/daily-access-report.webp', title: 'Reporte diario de accesos', alt: 'Ejemplo original de reporte diario de control de accesos', width: 1604, height: 720, wide: true },
    ],
  },
  {
    id: 'palapa', title: 'Reservación de palapa',
    description: 'Selección de fecha y tipo de horario, consulta del estatus de la reservación y opción para reagendar en una fecha disponible.',
    screens: [
      { src: '/images/app/palapa-reservation-menu.webp', title: 'Acceso a reservaciones', alt: 'Pantalla del menú de la aplicación con acceso a reservación de palapa', width: 563, height: 1150 },
      { src: '/images/app/palapa-date-calendar.webp', title: 'Selección de fecha', alt: 'Calendario original para seleccionar fecha de reservación de palapa', width: 575, height: 1150 },
      { src: '/images/app/palapa-reservation-status.webp', title: 'Estatus de reservación', alt: 'Pantalla original con el estatus de reservación de palapa', width: 532, height: 1150 },
      { src: '/images/app/palapa-reschedule.webp', title: 'Reagendar', alt: 'Pantalla original para reagendar una reservación de palapa', width: 530, height: 1150 },
    ],
  },
  {
    id: 'reportes', title: 'Reportes e incidencias',
    description: 'Registro de la categoría, descripción, ubicación y evidencia; asignación al personal responsable y seguimiento hasta el cierre con evidencia.',
    screens: [
      { src: '/images/app/incident-reports-list.webp', title: 'Listado de reportes', alt: 'Pantalla original con listado de reportes en JDO SERVICES APP', width: 579, height: 1150 },
      { src: '/images/app/incident-report-form.webp', title: 'Nuevo reporte', alt: 'Formulario original para levantar un reporte de incidencia', width: 532, height: 1150 },
      { src: '/images/app/incident-report-evidence.webp', title: 'Evidencia de la incidencia', alt: 'Pantalla original con evidencia fotográfica de una incidencia', width: 575, height: 1150 },
      { src: '/images/app/incident-report-progress.webp', title: 'Seguimiento de solución', alt: 'Pantalla original de seguimiento y solución de un reporte', width: 592, height: 1150 },
      { src: '/images/app/incident-report-history.webp', title: 'Historial de reportes', alt: 'Pantalla original con historial de reportes', width: 570, height: 1150 },
    ],
  },
];

export default function ServicesPage() {
  return (
    <main className="svc-page">
      <header className="svc-header">
        <div className="svc-header-inner">
          <a href="/" className="svc-brand" aria-label="Regresar a GRUPO JDO">
            <Image src="/logo-jdo-services-white.png" alt="J D O SERVICES" width={430} height={120} priority />
            <span>UNA UNIDAD DE NEGOCIO DE GRUPO JDO</span>
          </a>
          <nav aria-label="Navegación J D O SERVICES">
            <a href="#servicios">Servicios</a><a href="#albercas">Albercas</a><a href="#app">JDO APP</a><a href="#propuesta">Propuesta</a>
          </nav>
          <a className="svc-header-contact" href={contactUrl('Hola, quiero información y una propuesta de servicios de J D O SERVICES.')} target="_blank" rel="noopener noreferrer">Contacto <ArrowUpRight size={15} /></a>
        </div>
      </header>

      <section className="svc-hero">
        <div className="svc-hero-image" aria-hidden="true" /><div className="svc-hero-shade" aria-hidden="true" />
        <div className="svc-container svc-hero-content">
          <span className="svc-eyebrow"><i /> ADMINISTRACIÓN · MANTENIMIENTO · CONSERVACIÓN RESIDENCIAL</span>
          <Image className="svc-hero-logo" src="/logo-jdo-services-white.png" alt="Logotipo oficial J D O SERVICES" width={550} height={152} priority />
          <h1>Una sola administración.<br /><em>Un solo equipo.</em></h1>
          <p>Una solución integral para la operación, seguridad, mantenimiento y conservación de su clúster residencial.</p>
          <div className="svc-hero-actions">
            <a className="svc-btn svc-btn-light" href={contactUrl('Hola, quiero solicitar una propuesta de servicios para mi residencial.')} target="_blank" rel="noopener noreferrer">Solicitar propuesta <ArrowUpRight size={17} /></a>
            <a className="svc-btn svc-btn-outline" href="#servicios">Conocer servicios <ArrowDown size={17} /></a>
          </div>
          <div className="svc-hero-foot"><span>J D O SERVICES</span><span>VERACRUZ, MÉXICO</span></div>
        </div>
      </section>

      <section className="svc-intro" id="servicios">
        <div className="svc-container svc-intro-grid">
          <div><span className="svc-kicker">SOLUCIONES INTEGRALES</span><h2>Cuidamos la operación<br /><em>de su comunidad.</em></h2></div>
          <div><p>J D O SERVICES es una empresa dedicada a la conservación y embellecimiento del hogar y la comunidad. Nuestra propuesta integra coordinación, supervisión y mantenimiento de las diferentes áreas y servicios del clúster bajo una sola administración.</p><p>El objetivo es contribuir a la seguridad, funcionalidad y estética de los espacios residenciales y facilitar la operación cotidiana de la comunidad.</p><div className="svc-intro-tags"><span><ShieldCheck /> Seguridad</span><span><Wrench /> Conservación</span><span><Sprout /> Áreas verdes</span><span><Droplets /> Albercas</span></div></div>
        </div>
      </section>

      <section className="svc-service-sections"><div className="svc-container">
        {serviceSections.map(({ number, title, icon: Icon, lead, points }) => (
          <article className="svc-service-row" id={number === '03' ? 'albercas' : number === '01' ? 'seguridad' : 'jardineria'} key={number}>
            <div className="svc-service-heading"><span>{number}</span><div className="svc-service-icon"><Icon size={27} /></div><h3>{title}</h3><p>{lead}</p></div>
            <ul>{points.map((point) => <li key={point}><Check size={16} />{point}</li>)}</ul>
          </article>
        ))}
      </div></section>

      <section className="svc-pool-section"><div className="svc-container">
        <div className="svc-section-heading"><div><span className="svc-kicker">MANTENIMIENTO DE ALBERCAS</span><h2>Control del agua.<br /><em>Registro de cada jornada.</em></h2></div><p>La revisión del cloro y del pH forma parte del procedimiento de mantenimiento. Las fotografías muestran instalaciones y material de medición proporcionados para esta presentación.</p></div>
        <div className="svc-pool-feature-grid">
          <figure className="svc-water-test-photo"><Image src="/images/services/water-testing-user.webp" alt="Comparador físico utilizado para observar cloro y pH en el agua de alberca" width={1152} height={1536} /><figcaption>Comparador de cloro y pH proporcionado por J D O SERVICES.</figcaption></figure>
          <div className="svc-water-test-copy"><span className="svc-kicker">CONTROL DE QUÍMICOS Y pH</span><h3>Medición y ajuste del agua.</h3><p>El procedimiento contempla medir y ajustar el cloro y los productos necesarios, así como revisar y ajustar los niveles de pH para mantener el balance del agua.</p><div className="svc-water-test-note"><Droplets size={20} /><span>Las imágenes son referencias visuales del equipo y las instalaciones; no se publican lecturas numéricas de una medición puntual.</span></div><Image className="svc-proposal-tester" src="/images/services/chlorine-ph-water-test-from-proposal.webp" alt="Comparador de cloro y pH mostrado en la propuesta de servicios" width={535} height={434} /></div>
        </div>
        <div className="svc-pool-gallery">{poolPhotos.map((photo) => <figure key={photo.src}><Image src={photo.src} alt={photo.alt} width={900} height={650} /><figcaption>{photo.caption}</figcaption></figure>)}</div>
      </div></section>

      <section className="svc-team-section"><div className="svc-container">
        <div className="svc-section-heading svc-team-heading"><div><span className="svc-kicker">TRABAJO EN CAMPO</span><h2>Personal operativo.<br /><em>Trabajo visible.</em></h2></div><p>Fotografías reales compartidas para mostrar actividades de conservación y jardinería realizadas en espacios residenciales.</p></div>
        <div className="svc-team-gallery">{teamPhotos.map((photo) => <figure key={photo.src}><Image src={photo.src} alt={photo.alt} width={1000} height={900} /><figcaption>{photo.caption}</figcaption></figure>)}</div>
      </div></section>

      <section className="svc-app-intro" id="app"><div className="svc-container svc-app-intro-grid">
        <div><span className="svc-kicker">PLATAFORMA DIGITAL PROPIA</span><h2>J D O SERVICES<br /><em>APP.</em></h2><p>Aplicación móvil presentada para residentes y colaboradores. La presentación de referencia V8.6.2 describe especialmente los flujos de residentes, acceso de visitas, estatus de áreas comunes, reservaciones y reportes.</p><a className="svc-btn svc-btn-light" href="#app-funciones">Explorar funciones <ArrowDown size={16} /></a></div>
        <div className="svc-app-intro-mark"><Image src="/logo-jdo-services-white.png" alt="Logotipo J D O SERVICES" width={430} height={120} /><span>APP MÓVIL · PRESENTACIÓN V8.6.2</span><Smartphone size={78} /></div>
      </div></section>

      <section className="svc-app-features" id="app-funciones"><div className="svc-container">
        <div className="svc-section-heading"><div><span className="svc-kicker">FUNCIONES DOCUMENTADAS</span><h2>Lo que permite hacer<br /><em>la aplicación.</em></h2></div><p>Las siguientes descripciones se basan en las funciones y secuencias mostradas en la presentación J D O APP V8.6.2.</p></div>
        <div className="svc-app-feature-grid">
          <article><span><LockKeyhole /></span><h3>Acceso individual</h3><p>Usuario propio y contraseña distinta por residente. Las credenciales son asignadas por el administrador de J D O SERVICES.</p></article>
          <article><span><Building2 /></span><h3>Panel del residente</h3><p>Muestra nombre, clúster, número de edificio y departamento, QR activos, reportes activos, el conteo de accesos con QR y sin QR, y la última actualización del estatus de áreas comunes.</p></article>
          <article><span><QrCode /></span><h3>Generación y consulta de QR</h3><p>Cada residente genera códigos únicamente para las visitas de su propio domicilio. Registra nombre de visita, teléfono opcional, marca/modelo de vehículo y placas opcionales; el sistema coloca fecha y hora de inicio y permite establecer vencimiento.</p></article>
          <article><span><ArrowUpRight /></span><h3>Compartir y guardar QR</h3><p>El código puede compartirse con la visita y guardarse en la galería del teléfono para presentarlo al guardia. La opción de uso único invalida el QR después de un escaneo.</p></article>
          <article><span><Bell /></span><h3>Notificaciones push</h3><p>El residente puede activar o desactivar los avisos del teléfono. Hay notificaciones por cambios de estatus de alberca, actividades de poda y fumigación y reservaciones de palapa.</p></article>
          <article><span><Waves /></span><h3>Estatus de alberca</h3><p>La pantalla muestra: “Alberca en mantenimiento”, “Alberca cerrada por químicos” y “Alberca disponible al público”.</p></article>
          <article><span><Sprout /></span><h3>Avisos de jardinería</h3><p>Al iniciar poda se muestra “¡ATENCIÓN! PODANDO ÁREAS VERDES”. En fumigación aparece “¡ATENCIÓN! PERSONAL FUMIGANDO, NO EXPONER MASCOTAS Y NIÑOS”. Al concluir cada actividad, el aviso desaparece; los cambios también generan notificación push.</p></article>
          <article><span><CalendarDays /></span><h3>Reservación de palapa</h3><p>Permite adelantar mes y año, seleccionar fecha y reservar por día completo o por horas/minutos en horario personalizado. El residente consulta el estatus y puede reagendar a una fecha disponible. Cinco días antes se envía notificación push a todos los residentes y se muestra un aviso en la pantalla de inicio; al terminar el horario del evento, el aviso desaparece.</p></article>
          <article><span><ClipboardCheck /></span><h3>Reportes de incidencias</h3><p>El residente selecciona categoría, escribe el problema y su descripción, indica ubicación y adjunta evidencia. El reporte se asigna al coordinador de J D O SERVICES, quien lo canaliza al personal responsable; se consulta el estatus y la solución. Al validar la solución, el administrador cierra el folio y adjunta evidencia.</p></article>
          <article><span><FileText /></span><h3>Reporte diario de guardia</h3><p>Cuando una visita no presenta QR, aporta los datos solicitados, presenta identificación oficial y, si ingresa en vehículo, se realiza revisión del maletero. Al finalizar el turno, el guardia comparte con la administración un PDF de entradas y salidas del día con las identificaciones adjuntas.</p></article>
        </div>
        <div className="svc-app-security-note"><ShieldCheck size={21} /><p>La presentación describe usuarios individuales, credenciales asignadas por administración y un código cifrado de extremo a extremo para proteger los datos de residentes y visitas, con acceso reservado a roles autorizados. La presentación se enfoca principalmente en los flujos del residente y en procesos de control de acceso; no se atribuyen módulos internos de colaboradores que no estén ilustrados o descritos en el documento.</p></div>
      </div></section>

      <section className="svc-app-gallery"><div className="svc-container">
        <div className="svc-section-heading"><div><span className="svc-kicker">CAPTURAS ORIGINALES DE LA PRESENTACIÓN</span><h2>Así se muestra<br /><em>J D O SERVICES APP.</em></h2></div><p>Las imágenes de esta galería se extrajeron de la presentación original de J D O APP V8.6.2, sin redibujar ni sustituir sus pantallas.</p></div>
        {appGallery.map((group) => <section className="svc-app-gallery-group" key={group.id}>
          <div className="svc-app-gallery-group-heading"><h3>{group.title}</h3><p>{group.description}</p></div>
          <div className={`svc-app-screen-grid ${group.id === 'qr' ? 'svc-app-screen-grid-qr' : ''}`}>
            {group.screens.map((screen) => <figure className={`svc-app-screen ${screen.wide ? 'is-wide' : ''}`} key={screen.src}>
              <div className="svc-app-screen-image"><Image src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} /></div><figcaption>{screen.title}</figcaption>
            </figure>)}
          </div>
        </section>)}
      </div></section>

      <section className="svc-benefits" id="propuesta"><div className="svc-container">
        <div className="svc-section-heading"><div><span className="svc-kicker">COMPROMISO DE CONSERVACIÓN</span><h2>Beneficios adicionales<br /><em>de la propuesta.</em></h2></div><p>Los beneficios siguientes se publican con las condiciones y límites expresados en la propuesta corporativa.</p></div>
        <div className="svc-benefit-grid">
          <article><div><Wrench /></div><span>AL CUMPLIR EL PRIMER AÑO</span><h3>Mantenimiento y retoque de pintura en elementos comunes</h3><p>La propuesta contempla absorber materiales y operación para retocar elementos determinados: protecciones metálicas perimetrales, puertas y accesos del área de alberca, puertas de cuartos de máquinas, protecciones, barandales, herrería y orillas de banquetas.</p><small>No incluye remodelaciones, modificaciones estructurales, sustitución de elementos, reparaciones mayores ni pintura general de edificios o viviendas.</small></article>
          <article><div><Droplets /></div><span>BENEFICIO PARA RESIDENTES AL CORRIENTE</span><h3>Limpieza de tinacos cada seis meses</h3><p>La propuesta establece la limpieza de los tinacos de las viviendas cada seis meses para residentes que se encuentren al corriente con sus pagos.</p></article>
        </div>
        <div className="svc-price-panel"><div><span className="svc-kicker">REFERENCIA ECONÓMICA DE LA PROPUESTA</span><h3>Una administración integral para el clúster.</h3><p>La tarifa indicada en la propuesta se establece según el número de viviendas, las características del clúster y las necesidades específicas de operación y mantenimiento.</p></div><div className="svc-price"><strong>$350–$500</strong><span>MXN MENSUALES POR VIVIENDA</span></div></div>
      </div></section>

      <section className="svc-contact"><div className="svc-container svc-contact-inner">
        <div><span className="svc-kicker">J D O SERVICES</span><h2>Hablemos de su<br /><em>comunidad.</em></h2><p>Comparta las características de su residencial y las necesidades de operación para solicitar información y una propuesta de servicios.</p></div>
        <div className="svc-contact-card"><Image src="/logo-jdo-services-white.png" alt="J D O SERVICES" width={360} height={100} /><span>ADMINISTRACIÓN, MANTENIMIENTO Y CONSERVACIÓN RESIDENCIAL</span><a href="tel:+526568672099"><MessageCircle size={17} /> 65 68 67 20 99</a><a href="mailto:jdoservicesresidencial@gmail.com"><FileText size={17} /> jdoservicesresidencial@gmail.com</a><a className="svc-btn svc-btn-light" href={contactUrl('Hola, me interesa conocer la propuesta de J D O SERVICES para mi clúster.')} target="_blank" rel="noopener noreferrer">Solicitar información <ArrowUpRight size={17} /></a><small>Veracruz, México · Una unidad de negocio de GRUPO JDO</small></div>
      </div></section>

      <footer className="svc-footer"><div className="svc-container"><a href="/" aria-label="Regresar a GRUPO JDO">GRUPO JDO</a><span>J D O SERVICES · UNA UNIDAD DE NEGOCIO DE GRUPO JDO</span><small>© 2026 GRUPO JDO. Todos los derechos reservados.</small></div></footer>
      <a className="svc-floating-contact" href={contactUrl('Hola, quiero información sobre J D O SERVICES.')} target="_blank" rel="noopener noreferrer" aria-label="Contactar a J D O SERVICES por WhatsApp"><MessageCircle size={22} /></a>
    </main>
  );
}
