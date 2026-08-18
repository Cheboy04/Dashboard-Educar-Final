/* =========================================================================
   Dashboard de cierre SEO - U.E. Bilingüe Educar
   Fuente unica de verdad: "Informe de optimizacion SEO.md"

   COMO EDITAR: todo el contenido vive en el objeto DATA de abajo.
   Cada bloque esta comentado con la seccion del dashboard que alimenta.
   El resto del archivo solo dibuja lo que DATA contiene.
   ========================================================================= */

const DATA = {

  /* --- Encabezado y pie ------------------------------------------------ */
  meta: {
    autor: "Mindsoft · mindsoft.biz",
    titulo: "Informe de optimización SEO",
    colegio: "U.E. Bilingüe Educar",
    corte: "Agosto de 2026",
    etapasTerminadas: "4 de 5",
    footer: "Mindsoft · mindsoft.biz · Informe de cierre de la optimización SEO de la U.E. Bilingüe Educar."
  },

  /* --- Navegación superior (id de sección + etiqueta) ------------------- */
  nav: [
    { id: "resumen",     label: "Resumen" },
    { id: "etapas",      label: "Etapas" },
    { id: "rendimiento", label: "Velocidad" },
    { id: "onpage",      label: "On-Page" },
    { id: "local",       label: "Posicionamiento local" },
    { id: "trafico",     label: "Tráfico" },
    { id: "ctr",         label: "CTR" },
    { id: "visitantes",  label: "Visitantes" },
    { id: "criterios",   label: "Criterios" },
    { id: "proximos",    label: "Próximos pasos" }
  ],

  /* --- Sección 1: KPIs del encabezado ---------------------------------- */
  resumen: {
    lead: "El trabajo se concentró en tres frentes: eliminar el error de portada activo desde 2023, escribir los textos que Google muestra en cada página y dirigir el posicionamiento a las búsquedas locales del Valle de los Chillos y Sangolquí.",
    honestidad: "<strong>La experiencia real de carga siempre estuvo en verde: el contenido principal aparece en ~2 segundos.</strong> El puntaje bajo del laboratorio provenía de un error de configuración del video de portada, activo desde 2023, no de un sitio lento de fondo. La ganancia real es haber estabilizado ese error de 3 años y dejar el sitio medible."
  },
  kpis: [
    {
      valor: "6 de 6",
      label: "Consultas locales que subieron",
      sub: "Las 6 búsquedas locales medidas mejoraron su posición. 4 ya están en el top 10.",
      semaforo: "verde"
    },
    {
      valor: "18 / 19",
      label: "Páginas con título y descripción propios",
      sub: "En julio eran 2 de 19. El resto usaba una plantilla genérica sin señal geográfica.",
      semaforo: "verde",
      progreso: 95
    },
    {
      valor: "3 de 3",
      label: "Core Web Vitals en verde",
      sub: "Carga (~2,0 s), bloqueo de interacción (54 ms) y estabilidad visual (0,00) en móvil.",
      semaforo: "verde"
    },
    {
      valor: "4,98 %",
      label: "CTR de la portada",
      sub: "Antes 3,64 %. Es el porcentaje de personas que hacen clic al ver el sitio en Google.",
      semaforo: "verde"
    }
  ],

  /* --- Sección 2: estado por etapa ------------------------------------- */
  etapas: [
    { nombre: "Etapa 1 - Core Web Vitals", estado: "Terminado", detalle: "Portada corregida e implementada (video propio, sin YouTube)." },
    { nombre: "Etapa 2 - Herramientas", estado: "Terminado", detalle: "Search Console, Clarity y Perfil de Google operativos y generando datos." },
    { nombre: "Etapa 3 - SEO On-Page", estado: "Terminado", detalle: "18 de 19 páginas con título y descripción propios. H1 de portada aplicado." },
    { nombre: "Etapa 4 - Palabras clave", estado: "Terminado", detalle: "Investigación cerrada con datos reales. 3 keywords objetivo definidas y posición base registrada." },
    { nombre: "Etapa 5 - Monitoreo y entrega", estado: "En curso", detalle: "Este reporte. Metodología reproducible aplicada; datos de campo y CTR madurando." }
  ],

  /* --- Sección 3: rendimiento y velocidad ------------------------------ */
  rendimiento: {
    lead: "Qué se encontró: la portada servía dos versiones del video de fondo desde YouTube y, por una limitación de la caché del servidor, a veces entregaba la versión equivocada o cargaba las dos a la vez. En ese estado la página pesaba el doble y el puntaje se desplomaba. Qué se corrigió: se reemplazó el video de YouTube por video propio alojado en el servidor, que se adapta al dispositivo. Con eso desaparecieron el reparto aleatorio del video, el bug que apilaba dos videos en tablets, la doble carga y ~1 MB de scripts de terceros.",
    honestidad: "<strong>La métrica que mide cuándo el usuario ve el contenido principal (LCP) estuvo siempre entre 1,5 y 2,3 segundos, en verde.</strong> Este reporte no promete \"de 53 a 85\" ni \"de 19 s a 2 s\": sería inflar el resultado. El logro es haber estabilizado un error de 3 años y hecho el sitio medible.",
    metodologia: "Metodología: PageSpeed Insights sobre la URL raíz. Se corrieron múltiples pruebas y se conservaron solo las 8 con capacidad de CPU asignada por Google suficiente para ser fiables (benchmarkIndex ≥ 700), descartando el resto. Se reporta la mediana.",
    metricas: [
      { nombre: "Experiencia de carga (LCP real)", explicacion: "Cuándo el visitante ve el contenido principal.", movil: "~2,0 s", escritorio: "1,2 s", meta: "< 2,5 s", lectura: "Verde", semaforo: "verde" },
      { nombre: "Bloqueo de interacción (TBT)", explicacion: "Cuánto tiempo la página no responde al toque.", movil: "54 ms", escritorio: "39 ms", meta: "< 200 ms", lectura: "Verde", semaforo: "verde" },
      { nombre: "Estabilidad visual (CLS)", explicacion: "Cuánto se mueve el contenido mientras carga.", movil: "0,00", escritorio: "0,00", meta: "< 0,1", lectura: "Verde", semaforo: "verde" },
      { nombre: "Puntaje de laboratorio", explicacion: "Nota simulada de Google, no es la experiencia real.", movil: "62", escritorio: "97", meta: "85+", lectura: "Ver nota", semaforo: "ambar" },
      { nombre: "Peso de la página", explicacion: "Cuántos datos descarga el visitante.", movil: "~2,8 MB", escritorio: "~3,5 MB", meta: "reducir", lectura: "A optimizar", semaforo: "ambar" }
    ],
    nota: {
      titulo: "Sobre el puntaje móvil de 62",
      texto: "No llega al 85+ nominal, y la razón no es la experiencia del usuario, que está en verde en las tres métricas Core Web Vitals, sino el peso del video de portada, que PageSpeed penaliza en su simulación. Escritorio, en cambio, está en 97. El puntaje móvil terminará de subir al comprimir más el video. Mientras tanto, la métrica que Google usa para ranking es el dato de campo, que se consolidará en las próximas semanas en Search Console."
    },
    estado: [
      { titulo: "Hecho", semaforo: "verde", items: [
        "Portada corregida: video propio, sin YouTube, sin doble carga, sin bug de tablet.",
        "H1 de portada aplicado.",
        "Optimización de fuentes.",
        "Análisis de LCP cerrado: en verde, sin acción."
      ]},
      { titulo: "En curso", semaforo: "ambar", items: [
        "Compresión adicional del video de escritorio, que hoy sirve un formato más pesado del necesario y es el mayor peso de la página."
      ]},
      { titulo: "Pendiente", semaforo: "gris", items: [
        "Diferir los scripts de seguimiento (Google Tag Manager y Facebook Pixel, ~325 KB).",
        "Activar la compresión de imágenes del servidor."
      ]}
    ]
  },

  /* --- Sección 4: SEO On-Page ------------------------------------------ */
  onpage: {
    lead: "El objetivo de esta etapa es que cada página le diga a Google con claridad de qué trata y que el texto del resultado de búsqueda invite al clic. Punto de partida documentado el 24 de julio: solo 2 de 19 páginas tenían título y descripción propios; el resto usaba una plantilla genérica que desperdiciaba ~65 % del espacio disponible y no incluía ninguna señal geográfica.",
    avance: [
      { indicador: "Páginas con título y descripción propios", inicio: "2 / 19", actual: "18 / 19", semaforo: "verde" },
      { indicador: "Señal local (Sangolquí / Valle) en los textos", inicio: "0 %", actual: "Todas las aplicadas", semaforo: "verde" },
      { indicador: "Encabezado principal (H1) de la portada", inicio: "Ausente / duplicado", actual: "1 solo H1, con keyword + zona", semaforo: "verde" },
      { indicador: "Direcciones canónicas correctas (sin duplicados)", inicio: "Sanas", actual: "Sanas (18 / 18)", semaforo: "verde" }
    ],
    pendientes: [
      { titulo: "Enlace roto de admisiones", detalle: "El pie de página y la tarjeta de destacados apuntan a una dirección que devuelve \"página no encontrada\". Un padre que hace clic en \"Admisiones\" desde ahí aterriza en un error: es pérdida de contacto directa.", prioridad: "Alta", semaforo: "rojo" },
      { titulo: "Texto alternativo del popup de admisiones", detalle: "La única imagen que Google marca sin texto alternativo es la del popup; el plugin que la genera no hereda el texto de la biblioteca de medios. Se resuelve en mantenimiento.", prioridad: "Menor", semaforo: "ambar" },
      { titulo: "Contraste del menú (accesibilidad)", detalle: "Los ítems del menú no alcanzan el umbral de contraste recomendado.", prioridad: "Menor", semaforo: "ambar" }
    ]
  },

  /* --- Sección 5: salto de posicionamiento local (gráfico de barras) ---- */
  local: {
    lead: "Aunque el volumen total de tráfico todavía no crece, el posicionamiento en el clúster local, que es el objetivo real del proyecto, mejoró de forma marcada entre el período anterior y el actual.",
    // "antes: null" = la consulta no tenía posición registrada antes.
    salto: [
      { consulta: "colegios valle de los chillos", antes: 28.5, ahora: 11.2 },
      { consulta: "colegio valle de los chillos", antes: 19, ahora: 8.4 },
      { consulta: "colegios del valle de los chillos", antes: 16, ahora: 8.6 },
      { consulta: "colegios en sangolquí", antes: null, ahora: 7.8 },
      { consulta: "escuelas valle de los chillos", antes: 61, ahora: 14.5 },
      { consulta: "colegios privados en el valle de los chillos", antes: 35, ahora: 3 }
    ],
    impresiones: "Las impresiones locales también subieron: \"colegios valle de los chillos\" pasó de <strong>8 a 58 impresiones</strong>. El sitio se está haciendo visible en la zona.",
    keywordsLead: "Estas son las 3 palabras clave objetivo del proyecto, con su posición registrada hoy como línea base para medir la evolución en los próximos meses. La estrategia se concentra en el Valle de los Chillos y Sangolquí, donde el sitio ya está en página 1-2, en lugar de las búsquedas amplias de \"colegio bilingüe Quito\", donde está en posiciones 27-46 y la competencia es mucho mayor.",
    keywords: [
      { keyword: "colegios del valle de los chillos", volumen: "~500 / mes", posicion: "9", meta: "Top 5" },
      { keyword: "colegios en / de sangolquí", volumen: "~500 / mes", posicion: "7-8", meta: "Top 5" },
      { keyword: "colegios valle de los chillos", volumen: "~500 / mes", posicion: "11", meta: "Top 10" }
    ],
    bonus: "Bonus sin costo: \"mejores colegios del valle de los chillos\" ya está en posición 7 y \"mejores colegios valle de los chillos\" en 7,4."
  },

  /* --- Sección 6: tráfico ---------------------------------------------- */
  trafico: {
    lead: "El volumen total de tráfico bajó en este corte. Aquí está el dato completo y por qué ocurre.",
    filas: [
      { indicador: "Clics orgánicos", anterior: "251", actual: "202" },
      { indicador: "Impresiones", anterior: "7.401", actual: "4.494" }
    ],
    contexto: {
      titulo: "Por qué esto es esperable y no un retroceso del trabajo",
      parrafos: [
        "La caída se concentra en las búsquedas de marca (\"educar\", \"educar 2000\", \"educar ecuador\") y en escritorio, y coincide con temporada baja de búsqueda de colegios en Ecuador (agosto) y con la volatilidad normal que sigue a cambiar títulos y descripciones. No proviene del clúster local, que creció.",
        "El SEO orgánico se consolida en 3 a 6 meses. Este es un corte a las pocas semanas de aplicar los cambios: muestra el punto de partida y las primeras señales, no el resultado final. Las primeras señales, posiciones locales y CTR, apuntan en la dirección correcta."
      ]
    }
  },

  /* --- Sección 7: CTR --------------------------------------------------- */
  ctr: {
    lead: "El CTR es el porcentaje de personas que hacen clic cuando el sitio aparece en Google. Es la atribución más limpia del trabajo de textos.",
    filas: [
      { pagina: "Portada /", antes: "3,64 %", ahora: "4,98 %", cambio: "+1,34 puntos" },
      { pagina: "/trabaja-con-nosotros/", antes: "8,08 %", ahora: "11,31 %", cambio: "+3,23 puntos" }
    ],
    nota: "Pese a menos impresiones, el porcentaje de clics mejora justo en las páginas con metadatos optimizados: el sitio convierte mejor el tráfico que llega, que es lo que se mueve antes que el volumen."
  },

  /* --- Sección 8: comportamiento (Clarity) ----------------------------- */
  clarity: {
    lead: "Datos de Microsoft Clarity, del 22 de julio al 11 de agosto de 2026. Portada: 172 vistas en móvil y 133 en computador. Profundidad de scroll promedio del sitio: 62,7 %.",
    clics: [
      { elemento: "Popup de admisiones → WhatsApp", movil: "33,2 %", computador: "35,0 %", destacar: true },
      { elemento: "Menú de navegación", movil: "5,8 %", computador: "4,5 %" },
      { elemento: "Botón / CTA de sección", movil: "2,7 %", computador: "1,6 %" }
    ],
    lectura: "La imagen del popup de \"Inscripciones abiertas\" es, por amplio margen, el elemento más tocado del sitio, y su clic lleva a un chat de WhatsApp. Es, en la práctica, el principal embudo de contacto de la portada. Dos implicaciones: conviene confirmar que los mensajes de WhatsApp se responden con agilidad, porque ahí llega el interés; y como todo el embudo depende de un solo popup, vale la pena una llamada a la acción secundaria visible para quien lo cierra.",
    scroll: [
      { punto: "Ve el inicio (5 %)", movil: "99 %", computador: "97 %" },
      { punto: "Llega al 15 %", movil: "62 %", computador: "56 %" },
      { punto: "Llega al 40 %", movil: "50 %", computador: "40 %", destacar: true }
    ],
    destacado: {
      numero: "50 %",
      texto: "de los visitantes móviles se ha ido al llegar al 40 % de la página. El contenido que explica la propuesta de valor del colegio (bilingüismo, Diploma Dual, campus) está por debajo de ese punto."
    }
  },

  /* --- Sección 9: criterios de éxito ------------------------------------ */
  criterios: {
    lead: "Estado de cada indicador comprometido en la propuesta, a este corte.",
    filas: [
      { indicador: "LCP móvil < 2,5 s", estado: "Cumplido", comentario: "Real ~2 s (siempre estuvo en verde)" },
      { indicador: "TBT móvil < 200 ms", estado: "Cumplido", comentario: "54 ms" },
      { indicador: "CLS < 0,1", estado: "Cumplido", comentario: "0,00" },
      { indicador: "Puntaje móvil 85+", estado: "Incumplido", comentario: "Escritorio 97; móvil 62, limitado por peso de video (en optimización)" },
      { indicador: "Indexación 100 % páginas clave", estado: "Cumplido", comentario: "Canonicalización sana, sin duplicados" },
      { indicador: "Aparición en ≥ 5 keywords prioritarias", estado: "Cumplido", comentario: "Aparece en múltiples búsquedas locales" },
      { indicador: "Top 20 en ≥ 3 keywords locales", estado: "Cumplido", comentario: "Varias ya en top 10" },
      { indicador: "Mejora de CTR", estado: "Cumplido", comentario: "Medible ya en portada y trabaja-con-nosotros" },
      { indicador: "Clarity activo + punto de fuga", estado: "Cumplido", comentario: "Datos activos; embudo popup → WhatsApp identificado" }
    ],
    alcance: {
      titulo: "Nota de alcance",
      texto: "La propuesta contemplaba Rank Math SEO PRO. En la ejecución se decidió mantener Yoast SEO, ya instalado y sin costo adicional, que cubre el mismo alcance; la única función que Yoast no trae, el schema de SEO Local, se implementa manualmente. Es una mejora de eficiencia, sin impacto en los resultados ni en el costo para el cliente."
    }
  },

  /* --- Sección 10: próximos pasos --------------------------------------- */
  proximos: {
    lead: "El trabajo de esta fase dejó el sitio estable, medible y con el posicionamiento local en marcha. A partir de aquí, el mayor retorno ya no está en corregir errores técnicos, sino en construir sobre la base que ahora existe.",
    pasos: [
      {
        titulo: "Diseño y experiencia de usuario",
        dato: "50 % se va antes del 40 % de la página",
        descripcion: "Los mapas de calor mostraron dos cosas que ninguna optimización técnica puede compensar: la mitad de los visitantes móviles se va justo donde empiezan los diferenciadores del colegio, y todo el contacto depende de un solo popup.",
        acciones: [
          "Reestructurar la portada para subir la propuesta de valor a la zona que sí se ve: un cambio de diseño, no de código.",
          "Diseñar un embudo de admisiones propio: una página de admisiones con llamados a la acción visibles y un formulario medible, además del WhatsApp."
        ]
      },
      {
        titulo: "Contenido y autoridad (blog)",
        dato: "Demanda real sobre el Diploma Dual",
        descripcion: "Hay demanda de búsqueda sobre el Diploma Dual donde el colegio aún no aparece. Una estrategia de contenido sostenida capta esa demanda y, a largo plazo, es el camino para pelear términos más amplios como \"colegio bilingüe Quito\", hoy fuera de alcance.",
        acciones: [
          "\"Qué es el Diploma Dual americano\"",
          "\"Para qué sirve el Bachillerato Dual\"",
          "\"5 beneficios del Diploma Dual\"",
          "Cada artículo se enlaza internamente a la página de Diploma Dual. Puede ejecutarse con un responsable interno del colegio o con producción asistida por nuestro equipo."
        ]
      },
      {
        titulo: "Presencia local y reputación (Google Maps)",
        dato: "\"colegio bilingüe cerca de mí\": posición 31",
        descripcion: "Ese es un terreno que se gana desde el Perfil de Google (Maps), no desde el sitio.",
        acciones: [
          "Reseñas.",
          "Fotos actualizadas.",
          "Publicaciones.",
          "Datos de contacto consistentes."
        ]
      },
      {
        titulo: "Medios pagados",
        dato: "Idealmente en temporada de matrículas",
        descripcion: "Con el sitio ya optimizado y rápido, tiene sentido complementar el crecimiento orgánico con campañas pagadas. El tráfico pagado ahora llegaría a páginas que cargan bien y están bien optimizadas.",
        acciones: [
          "Google Ads para captar a quien ya busca colegio en la zona.",
          "Meta Ads (Facebook e Instagram) para generar demanda entre el perfil de familia ideal."
        ]
      },
      {
        titulo: "Sitio bilingüe",
        dato: "Versión en inglés no documentada",
        descripcion: "Detectamos que el sitio tiene una versión en inglés indexada que no estaba documentada.",
        acciones: [
          "Revisar si se mantiene, se ordena técnicamente (etiquetas de idioma, canónicas) o se consolida."
        ]
      },
      {
        titulo: "Continuidad y medición",
        dato: "Revisión a los 3 y 6 meses",
        descripcion: "El posicionamiento orgánico se consolida entre 3 y 6 meses, y sin mantenimiento tiende a erosionarse. Un acompañamiento continuo permite sostener lo ganado e ir aplicando las mejoras de forma ordenada.",
        acciones: [
          "Revisión formal del posicionamiento a los 3 y 6 meses contra la línea base registrada en este reporte.",
          "Reportes periódicos con la evolución real de posiciones, tráfico y conversión."
        ]
      }
    ]
  }
};

/* =========================================================================
   RENDERIZADO - a partir de aquí solo se dibuja lo que hay en DATA
   ========================================================================= */

const $ = (id) => document.getElementById(id);
const setText = (id, txt) => { const el = $(id); if (el) el.textContent = txt; };
const setHTML = (id, html) => { const el = $(id); if (el) el.innerHTML = html; };

/* Semáforo con color y etiqueta de texto (no solo color, por accesibilidad) */
function pill(semaforo, etiqueta) {
  return `<span class="status-pill ${semaforo}"><span class="dot dot-${semaforo}" aria-hidden="true"></span>${etiqueta}</span>`;
}

/* --- Encabezado y navegación ------------------------------------------ */
function renderMeta() {
  const m = DATA.meta;
  setText("hdr-autor", m.autor);
  setText("hdr-titulo", m.titulo);
  setText("hdr-colegio", m.colegio);
  setText("hdr-corte", m.corte);
  setText("hdr-etapas", m.etapasTerminadas);
  setText("footer-texto", m.footer);
}

function renderNav() {
  $("nav-inner").innerHTML = DATA.nav
    .map((n) => `<a class="tab" href="#${n.id}">${n.label}</a>`)
    .join("");
}

/* --- Sección 1: resumen y KPIs ---------------------------------------- */
function renderResumen() {
  setText("resumen-lead", DATA.resumen.lead);
  setHTML("resumen-honestidad", DATA.resumen.honestidad);

  $("kpi-grid").innerHTML = DATA.kpis.map((k) => `
    <article class="kpi sem-${k.semaforo}">
      <p class="kpi-value">${k.valor}</p>
      <p class="kpi-label">${k.label}</p>
      <p class="kpi-sub">${k.sub}</p>
      ${k.progreso ? `<div class="progress"><span style="width:${k.progreso}%"></span></div>` : ""}
    </article>`).join("");
}

/* --- Sección 2: etapas ------------------------------------------------- */
function renderEtapas() {
  const total = DATA.etapas.length;
  const hechas = DATA.etapas.filter((e) => e.estado === "Terminado").length;
  const pct = Math.round((hechas / total) * 100);

  setText("avance-texto", `${hechas} de ${total} etapas terminadas (${pct} %)`);
  $("avance-barra").style.width = pct + "%";

  $("etapas-lista").innerHTML = DATA.etapas.map((e) => {
    const terminado = e.estado === "Terminado";
    return `
      <li class="etapa ${terminado ? "done" : "curso"}">
        <div class="etapa-marca" aria-hidden="true"></div>
        <div class="etapa-cuerpo">
          <h3 class="etapa-titulo">${e.nombre} ${pill(terminado ? "verde" : "ambar", e.estado)}</h3>
          <p class="etapa-detalle">${e.detalle}</p>
        </div>
      </li>`;
  }).join("");
}

/* --- Sección 3: rendimiento ------------------------------------------- */
function renderRendimiento() {
  const r = DATA.rendimiento;
  setText("rendimiento-lead", r.lead);
  setHTML("rendimiento-honestidad", r.honestidad);
  setText("metricas-metodologia", r.metodologia);
  setText("nota-titulo", r.nota.titulo);
  setText("nota-texto", r.nota.texto);

  $("metricas-body").innerHTML = r.metricas.map((m) => `
    <tr class="row-${m.semaforo}">
      <td><span class="cell-strong">${m.nombre}</span><br><span class="muted-txt">${m.explicacion}</span></td>
      <td>${m.movil}</td>
      <td>${m.escritorio}</td>
      <td>${m.meta}</td>
      <td>${pill(m.semaforo, m.lectura)}</td>
    </tr>`).join("");

  $("rendimiento-estado").innerHTML = r.estado.map((c) => `
    <div class="estado-col">
      <h3><span class="dot dot-${c.semaforo}" aria-hidden="true"></span>${c.titulo}</h3>
      <ul>${c.items.map((i) => `<li>${i}</li>`).join("")}</ul>
    </div>`).join("");
}

/* --- Sección 4: on-page ------------------------------------------------ */
function renderOnPage() {
  const o = DATA.onpage;
  setText("onpage-lead", o.lead);

  $("onpage-body").innerHTML = o.avance.map((a) => `
    <tr class="row-${a.semaforo}">
      <td><span class="cell-strong">${a.indicador}</span></td>
      <td><span class="muted-txt">${a.inicio}</span></td>
      <td><strong class="real-good">${a.actual}</strong></td>
    </tr>`).join("");

  $("onpage-pendientes").innerHTML = o.pendientes.map((p) => `
    <tr class="row-${p.semaforo}">
      <td><span class="cell-strong">${p.titulo}</span></td>
      <td>${p.detalle}</td>
      <td>${pill(p.semaforo, p.prioridad)}</td>
    </tr>`).join("");
}

/* --- Sección 5: gráfico de barras "antes vs ahora" (SVG en línea) ------ */
function renderLocal() {
  const l = DATA.local;
  setText("local-lead", l.lead);
  setHTML("impresiones-nota", l.impresiones);
  setText("keywords-lead", l.keywordsLead);
  setText("keywords-bonus", l.bonus);

  /* Escala: la barra más larga es la peor posición registrada. */
  const maxPos = Math.max(...l.salto.flatMap((s) => [s.antes || 0, s.ahora]));
  const ancho = (pos) => (pos / maxPos) * 100;
  const num = (n) => String(n).replace(".", ",");

  const barra = (pos, color) =>
    `<svg class="bar-svg" viewBox="0 0 100 14" preserveAspectRatio="none" role="presentation">
       <rect x="0" y="0" width="${ancho(pos).toFixed(2)}" height="14" fill="${color}"></rect>
     </svg>`;

  $("salto-local").innerHTML = l.salto.map((s) => `
    <div class="bar-row">
      <p class="bar-name">${s.consulta}</p>
      <div class="bar-line antes">
        <span class="bar-tag">Antes</span>
        ${s.antes === null
          ? `<span class="bar-nueva">Sin posición registrada</span><span class="bar-num">nueva</span>`
          : `<span class="bar-track">${barra(s.antes, "#7E91B8")}</span><span class="bar-num">${num(s.antes)}</span>`}
      </div>
      <div class="bar-line ahora">
        <span class="bar-tag">Ahora</span>
        <span class="bar-track">${barra(s.ahora, "#2A7A3E")}</span>
        <span class="bar-num">${num(s.ahora)}</span>
      </div>
    </div>`).join("");

  $("keywords-body").innerHTML = l.keywords.map((k) => `
    <tr class="row-verde">
      <td><span class="cell-strong">${k.keyword}</span></td>
      <td>${k.volumen}</td>
      <td><strong>${k.posicion}</strong></td>
      <td>${pill("verde", k.meta)}</td>
    </tr>`).join("");
}

/* --- Sección 6: tráfico ----------------------------------------------- */
function renderTrafico() {
  const t = DATA.trafico;
  setText("trafico-lead", t.lead);

  $("trafico-body").innerHTML = t.filas.map((f) => `
    <tr>
      <td><span class="cell-strong">${f.indicador}</span></td>
      <td>${f.anterior}</td>
      <td>${f.actual}</td>
    </tr>`).join("");

  $("trafico-contexto").innerHTML =
    `<h3>${t.contexto.titulo}</h3>` +
    t.contexto.parrafos.map((p) => `<p>${p}</p>`).join("");
}

/* --- Sección 7: CTR ---------------------------------------------------- */
function renderCtr() {
  const c = DATA.ctr;
  setText("ctr-lead", c.lead);
  setText("ctr-nota", c.nota);

  $("ctr-body").innerHTML = c.filas.map((f) => `
    <tr class="row-verde">
      <td><span class="cell-strong">${f.pagina}</span></td>
      <td><span class="muted-txt">${f.antes}</span></td>
      <td><strong class="real-good">${f.ahora}</strong></td>
      <td>${pill("verde", f.cambio)}</td>
    </tr>`).join("");
}

/* --- Sección 8: Clarity ------------------------------------------------ */
function renderClarity() {
  const c = DATA.clarity;
  setText("clarity-lead", c.lead);
  setText("clics-lectura", c.lectura);
  setText("scroll-num", c.destacado.numero);
  setText("scroll-texto", c.destacado.texto);

  $("clics-body").innerHTML = c.clics.map((f) => `
    <tr class="${f.destacar ? "row-reco" : ""}">
      <td><span class="cell-strong">${f.elemento}</span></td>
      <td><strong>${f.movil}</strong></td>
      <td><strong>${f.computador}</strong></td>
    </tr>`).join("");

  $("scroll-body").innerHTML = c.scroll.map((f) => `
    <tr class="${f.destacar ? "row-ambar" : ""}">
      <td><span class="cell-strong">${f.punto}</span></td>
      <td>${f.movil}</td>
      <td>${f.computador}</td>
    </tr>`).join("");
}

/* --- Sección 9: criterios ---------------------------------------------- */
function renderCriterios() {
  const c = DATA.criterios;
  setText("criterios-lead", c.lead);

  $("criterios-body").innerHTML = c.filas.map((f) => {
    const sem = f.estado === "Cumplido" ? "verde" : "rojo";
    return `
      <tr class="row-${sem}">
        <td><span class="cell-strong">${f.indicador}</span></td>
        <td>${pill(sem, f.estado)}</td>
        <td>${f.comentario}</td>
      </tr>`;
  }).join("");

  $("criterios-alcance").innerHTML =
    `<h3>${c.alcance.titulo}</h3><p>${c.alcance.texto}</p>`;
}

/* --- Sección 10: próximos pasos ---------------------------------------- */
function renderProximos() {
  const p = DATA.proximos;
  setText("proximos-lead", p.lead);

  $("roadmap").innerHTML = p.pasos.map((paso, i) => `
    <article class="paso">
      <div class="paso-head">
        <span class="paso-num" aria-hidden="true">${i + 1}</span>
        <h3>${paso.titulo}</h3>
      </div>
      <span class="paso-dato">${paso.dato}</span>
      <p>${paso.descripcion}</p>
      <ul class="paso-acciones">${paso.acciones.map((a) => `<li>${a}</li>`).join("")}</ul>
    </article>`).join("");
}

/* --- Navegación: marca la sección visible ------------------------------ */
function activarNav() {
  const links = [...document.querySelectorAll(".tab")];
  const secciones = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-72px 0px -60% 0px", threshold: 0 });

  secciones.forEach((s) => obs.observe(s));
}

/* --- Arranque ---------------------------------------------------------- */
renderMeta();
renderNav();
renderResumen();
renderEtapas();
renderRendimiento();
renderOnPage();
renderLocal();
renderTrafico();
renderCtr();
renderClarity();
renderCriterios();
renderProximos();
activarNav();
