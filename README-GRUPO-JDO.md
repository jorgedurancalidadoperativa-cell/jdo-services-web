# GRUPO JDO — Portal corporativo

Portal corporativo GRUPO JDO V1.1.2, desarrollado sobre la versión estable GRUPO JDO CORPORATE WEB V1.1.1 confirmada por el usuario.

## Estructura de marca

- **GRUPO JDO**: matriz corporativa / holding.
- **J D O SERVICES**: mantenimiento, conservación, seguridad, administración de clústeres residenciales y servicios generales.
- **JDO PROPERTY CARE**: membresía de mantenimiento residencial, cuidado de inmuebles y JDO Rental Management.

J D O RESIDENTIAL no se crea como marca o unidad independiente: la administración de clústeres forma parte de J D O SERVICES.

## Cambios de esta versión

- La portada (`/`) se convirtió en el portal corporativo de GRUPO JDO.
- Las dos tarjetas de unidad de negocio tienen superficie negra, sus logotipos oficiales y marcos eléctricos: verde para J D O SERVICES y morado para JDO PROPERTY CARE.
- Al hacer clic en cada tarjeta se abre en una pestaña nueva su página comercial completa: `/services` y `/property-care`.
- La nueva página `/services` presenta el contenido documentado de J D O SERVICES y su propuesta corporativa, con fotografías reales compartidas por el usuario.
- J D O SERVICES APP incluye funciones descritas en la presentación V8.6.2 y una galería de capturas originales de sus pantallas.
- La página `/property-care` conserva la membresía, cobertura, servicios adicionales y JDO Rental Management que ya existían en V1.1.1.
- Se conserva la ruta `/property-care` como página especializada de PROPERTY CARE, ahora identificada como unidad de negocio de GRUPO JDO.
- Se incorporaron las variantes de logotipo entregadas por el usuario, utilizando las versiones claras u oscuras según el fondo. No se redibujó ni alteró el monograma.
- Se conservaron el WhatsApp, correo y enlaces sociales configurados en el sitio base.

## Variantes de logotipo incorporadas

- `public/logo-grupo-jdo-black.png`: monograma negro para fondos claros.
- `public/logo-grupo-jdo-white.png`: monograma blanco para fondos oscuros.
- `public/logo-jdo-services-black.png`: logotipo J D O SERVICES negro para fondos claros.
- `public/logo-jdo-services-white.png`: logotipo J D O SERVICES blanco para fondos oscuros.
- `public/logo-jdo-property-care.png`: logotipo completo de PROPERTY CARE con acento morado.
- `app/icon.png` y `public/favicon.png`: monograma negro oficial sobre fondo blanco, sin modificar su geometría.

## Entorno de compilación

- Next.js: `16.3.3` (se conserva la versión de V1.1.1).
- React / React DOM: `19.2.0` (se conserva la versión de V1.1.1).
- Lucide React: `1.96.0` (versión fijada para evitar el alias flotante `latest`).
- Los iconos oficiales de Facebook e Instagram se renderizan mediante SVG locales; ya no se solicitan como exports inexistentes de `lucide-react`.
- `vercel.json` elimina `npm_config_cache_dir`/`NPM_CONFIG_CACHE_DIR` del entorno de los comandos de instalación y compilación para suprimir la advertencia de configuración desconocida de npm.
- Node.js requerido/configurado: `26.x` mediante `engines.node`.

## Versión

- Paquete: `1.1.2`.
- Base obligatoria: GRUPO JDO CORPORATE WEB V1.1.1, versión estable desplegada.
- Se conserva la ruta `/property-care` y el contenido de PROPERTY CARE que ya existía en V1.1.1.

## Ejecución local

```bash
npm install
npm run dev
```

## Compilación de producción

```bash
npm run build
npm start
```

**Estado de validación de este paquete:** la verificación estática de TS/TSX con TypeScript global y declaraciones temporales para las dependencias ausentes terminó sin errores; la sintaxis de las hojas CSS y las rutas de imágenes también fue comprobada. No se pudo ejecutar `npm install` ni `npm run build`: el registro de npm no resolvió por DNS (`EAI_AGAIN`) y este entorno solo tiene Node.js 22.16.0, no Node.js 26.x. La compilación real de Next.js debe confirmarse en un entorno con dependencias disponibles y Node 26.

**Estado del despliegue:** ZIP de entrega V1.1.2 preparado. No se afirma que haya sido publicado en Vercel; el despliegue remoto no se ejecutó.
