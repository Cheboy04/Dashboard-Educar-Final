# Dashboard de cierre SEO - U.E. Bilingüe Educar

Página única con el informe de cierre de la optimización SEO. HTML, CSS y JavaScript puro, sin framework y sin dependencias de red en runtime.

## Archivos

| Archivo | Qué contiene |
| --- | --- |
| `index.html` | Estructura de las 10 secciones y la navegación fija |
| `app.js` | Objeto `DATA` con todo el contenido, y el código que lo renderiza |
| `styles.css` | Estilos y tokens de marca Mindsoft (navy + rojo) |
| `mindsoft_logo.png` | Logo del encabezado |

## Cómo editar las cifras

Todo el contenido vive en el objeto `DATA`, al inicio de `app.js`. Cada bloque está comentado con la sección que alimenta: `meta`, `nav`, `resumen`, `kpis`, `etapas`, `rendimiento`, `onpage`, `local`, `trafico`, `ctr`, `clarity`, `criterios`, `proximos`. Cambiar un número ahí lo actualiza en la página.

## Cómo abrirlo localmente

Basta con abrir `index.html` en el navegador (doble clic). Para servirlo por HTTP:

```bash
cd dashboard
python3 -m http.server 8000
```

Luego abrir http://localhost:8000

## Cómo desplegarlo en Vercel

### Opción A: CLI

```bash
npm i -g vercel
cd dashboard
vercel          # despliegue de prueba
vercel --prod   # despliegue a producción
```

Vercel detecta un sitio estático; no hace falta configuración ni build.

### Opción B: desde un repositorio

1. Subir el contenido de `dashboard/` a un repositorio de GitHub (que `index.html` quede en la raíz del repo).
2. En vercel.com: **Add New > Project**, elegir el repositorio.
3. Framework Preset: **Other**. Build Command y Output Directory: vacíos.
4. **Deploy**.

Si el repositorio contiene esta carpeta anidada, indicar `dashboard` en **Root Directory**.

## Dependencias de red

Ninguna. El gráfico de barras es SVG generado en línea, la tipografía es la del sistema y el logo es un archivo local. La página funciona sin conexión.
