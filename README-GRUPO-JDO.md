# GRUPO JDO — Portal corporativo

Portal corporativo desarrollado sobre el proyecto `JDO-SERVICES-WEB-V6-PROPERTY-CARE-LOGO-ACTUALIZADO`.

## Estructura de marca

- **GRUPO JDO**: matriz corporativa / holding.
- **J D O SERVICES**: mantenimiento, conservación, seguridad, administración de clústeres residenciales y servicios generales.
- **JDO PROPERTY CARE**: membresía de mantenimiento residencial, cuidado de inmuebles y JDO Rental Management.

J D O RESIDENTIAL no se crea como marca o unidad independiente: la administración de clústeres forma parte de J D O SERVICES.

## Cambios de esta versión

- La portada (`/`) se convirtió en el portal corporativo de GRUPO JDO.
- Se añadieron dos tarjetas de unidades de negocio con expansión interactiva: J D O SERVICES en verde eléctrico y JDO PROPERTY CARE en morado eléctrico.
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

**Estado de validación de este paquete:** la revisión estática de TypeScript sobre las rutas modificadas y la revisión estructural de las hojas CSS pasaron. No se completó `npm install` ni `next build` en el entorno de preparación porque la resolución DNS hacia `registry.npmjs.org` falló (`EAI_AGAIN`). Por eso, el build real debe ejecutarse en un entorno con acceso al registro npm antes del despliegue de producción.
