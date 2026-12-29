# GRUPO JDO CORPORATE WEB V1.1.2

Base obligatoria: GRUPO JDO CORPORATE WEB V1.1.1 (despliegue estable confirmado por el usuario).

## Cambios incluidos

- Se reemplazó el comportamiento de expansión parcial de las tarjetas de unidades en la portada.
- Las dos tarjetas ahora usan superficies negras, sus logotipos oficiales sobre fondo negro y marcos de color por unidad: verde eléctrico para J D O SERVICES y morado eléctrico para JDO PROPERTY CARE.
- Cada tarjeta abre su página comercial completa en una pestaña nueva: `/services` y `/property-care`.
- Se creó la página comercial independiente `/services` para J D O SERVICES.
- El contenido de la página J D O SERVICES se organizó a partir de la propuesta corporativa entregada: seguridad y control de acceso, jardinería y conservación de áreas verdes, mantenimiento integral de albercas, procedimiento de cloro y pH, beneficios adicionales y rango de tarifa por vivienda.
- Se incorporaron fotografías originales suministradas por el usuario de albercas, colaboradores y trabajos de conservación.
- Del PDF de propuesta se extrajeron exclusivamente las fotografías de albercas y el comparador de cloro/pH de la página de mantenimiento de albercas; no se incluyeron otras imágenes del PDF.
- Se añadió una sección extensa de J D O SERVICES APP basada en la presentación V8.6.2, con las funciones descritas y una galería de capturas originales de sus pantallas.
- Las capturas de app se agruparon en acceso/panel, estados y avisos, QR/control de accesos, reservación de palapa y reportes/incidencias.
- No se agregaron módulos o pantallas no documentados en la presentación.
- Se actualizaron `package.json` y este changelog a V1.1.2; no se agregaron dependencias.

## Material visual integrado

- Fotografías originales del usuario: albercas, prueba comparativa de cloro/pH y labores de jardinería/conservación.
- PDF `JDO SERVICES PROPUESTA DE SERVICIOS.pdf`: únicamente fotografías de albercas y el comparador de cloro/pH.
- Presentación `J D O APP V.8.6.2.pptx`: capturas visuales originales de la interfaz móvil y del reporte diario de accesos.

## Validación

La compilación y las pruebas quedan sujetas al resultado indicado en el registro de entrega; no se declara despliegue remoto ni publicación en Vercel desde este paquete.

## Resultado de validación en este entorno

- Verificación estática de TS/TSX con el compilador TypeScript disponible: aprobada, usando declaraciones temporales para Next.js, React y Lucide porque los paquetes del proyecto no pudieron instalarse.
- Hojas CSS parseadas localmente y referencias locales de imágenes verificadas.
- `npm install` no pudo descargar paquetes del registro npm por error de resolución DNS `EAI_AGAIN`.
- No hay runtime Node.js 26.x instalado en el entorno de preparación (solo Node.js 22.16.0); por ello no se afirma ejecución de `next build` ni compilación de producción.
- No se ejecutó despliegue remoto a Vercel.
