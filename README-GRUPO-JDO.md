# GRUPO JDO — Portal corporativo

Portal corporativo GRUPO JDO V1.1.1, desarrollado directamente sobre el ZIP `JDO-SERVICES-WEB-V6-PROPERTY-CARE-LOGO-ACTUALIZADO` proporcionado por el usuario.

## Estructura de marca

- **GRUPO JDO**: matriz corporativa / holding.
- **J D O SERVICES**: mantenimiento, conservación, seguridad, administración de clústeres residenciales y servicios generales.
- **JDO PROPERTY CARE**: membresía de mantenimiento residencial, cuidado de inmuebles y JDO Rental Management.

J D O RESIDENTIAL no se crea como marca o unidad independiente: la administración de clústeres forma parte de J D O SERVICES.

## Cambios de esta versión

- La portada (`/`) se convirtió en el portal corporativo de GRUPO JDO.
- Se añadieron dos tarjetas de unidades de negocio con expansión interactiva y relleno eléctrico: J D O SERVICES en verde y JDO PROPERTY CARE en morado. El logotipo SERVICES negro se usa sobre verde; PROPERTY CARE conserva su logotipo original sobre una placa oscura dentro de la tarjeta morada.
- El panel de J D O SERVICES contiene el catálogo de servicios y el apartado J D O SERVICES APP.
- El panel de JDO PROPERTY CARE refleja la membresía, cobertura, servicios adicionales y JDO Rental Management a partir del contenido existente en la versión V6.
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

- Next.js: `16.3.3` (se conserva la versión de V6).
- React / React DOM: `19.2.0` (se conserva la versión de V6).
- Lucide React: `1.96.0` (versión fijada para evitar el alias flotante `latest`).
- Los iconos oficiales de Facebook e Instagram se renderizan mediante SVG locales; ya no se solicitan como exports inexistentes de `lucide-react`.
- `vercel.json` elimina `npm_config_cache_dir`/`NPM_CONFIG_CACHE_DIR` del entorno de los comandos de instalación y compilación para suprimir la advertencia de configuración desconocida de npm.
- Node.js: `26.x` mediante `engines.node`, conforme a la versión disponible por defecto en Vercel.

## Versión

- Paquete: `1.1.1`.
- Base: ZIP original V6; se conserva la ruta `/property-care` y los archivos de la aplicación original.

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

**Estado de validación de este paquete:** se verificó la sintaxis TS/TSX de todas las páginas, la eliminación de los imports inexistentes de Facebook e Instagram, la configuración de `vercel.json`, la presencia de los logotipos y la estructura del ZIP. La compilación completa de Next.js no se ejecutó en este entorno de preparación; el build de producción debe confirmarse con el registro de Vercel.

**Estado del despliegue:** este ZIP contiene la corrección preparada para el siguiente despliegue. No modifica directamente la página pública hasta que Vercel construya y publique esta versión.
