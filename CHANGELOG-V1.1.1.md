# GRUPO JDO CORPORATE WEB V1.1.1

Corrección del fallo de compilación reportado en Vercel:

- Eliminados `Facebook` e `Instagram` de los imports de `lucide-react`.
- Sustituidos por componentes SVG locales (`FacebookBrandIcon` e `InstagramBrandIcon`), sin agregar dependencias.
- `npm run build` ejecuta directamente `next build`.
- `vercel.json` limpia la variable npm no soportada `npm_config_cache_dir` y su variante en mayúsculas antes de instalar dependencias y compilar.
- Se conservan Next.js 16.3.3, React 19.2.0, lucide-react 1.96.0 y Node.js 26.x.

No se modificaron los catálogos, los logotipos, los colores de las unidades, las rutas ni el contenido comercial respecto de V1.1.0.
