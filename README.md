# Traza · Documento de Diseño Detallado

**Práctica 2 · Tu primera startup digital**  
**Entrega individual autorizada · Marta Vilches Mateos**  
Fundamentos de la Ingeniería Informática · 1.º, Grupo 2, B2 · Universidad Francisco de Vitoria

Traza propone una forma de seguir el recorrido de una evidencia digital. Desde la [portada](index.html) se puede abrir el caso de un portátil, comparar dos copias de un registro y redactar un hallazgo. Todo funciona en el navegador.

| Datos de entrega | Estado del prototipo |
| --- | --- |
| Repositorio de la práctica | [mVilchesMateos/Traza](https://github.com/mVilchesMateos/Traza) |
| GitHub Pages | Dirección prevista `https://mvilchesmateos.github.io/Traza/`. Pendiente de publicación y comprobación. |
| Acceso del profesor | Comprobar el acceso de `hectormolgar` antes de la entrega. |
| Perfiles | El organigrama muestra los cuatro perfiles de la startup. Esta versión utiliza iniciales como imagen provisional. |
| Historial | El historial para Canvas se exportará desde este repositorio al finalizar el desarrollo. |

Para probar la web en local, abre `index.html`. La demo incluye el caso EV-024 y funciona sin instalar paquetes. La [guía de entrega](docs/entrega.md) reúne las comprobaciones y los pasos para generar el ZIP de Canvas.

## 1. Diseño del producto

### De la investigación al producto

La memoria *Informática forense. Investigación de evidencias digitales y retos actuales* distingue entre obtener una copia, conservarla y extraer conclusiones. Esa distinción plantea un problema práctico. Si un técnico recibe dos archivos llamados `actividad.log`, ¿cómo sabe cuál coincide con la copia que recibió el laboratorio? Y aun cuando coincida, ¿qué afirmaciones permite sostener el registro?

Traza se dirige a peritos y equipos pequeños de respuesta a incidentes. La propuesta reúne en una ficha la identificación del soporte, el responsable, los cambios de custodia, las huellas y el origen de cada hallazgo. Así, la siguiente persona que revise el expediente puede contrastar el trabajo anterior sin pedir que se le reenvíen los archivos por correo.

| Punto de la memoria | Decisión de diseño |
| --- | --- |
| § 3.2.1, adquisición y preservación | El caso parte de una copia ya obtenida. Se muestra una referencia SHA-256 y se registra la ubicación del original. |
| § 3.2.2, examen y análisis | Los eventos del sistema y los traspasos de custodia figuran por separado. Las horas del ejercicio están en UTC. |
| § 3.2.3, herramientas | El informe identifica el método de comparación utilizado. |
| § 3.3, casos de uso | El ejemplo de posible fuga mediante USB se convierte en una demo. BTK y Silk Road se desarrollan en el blog. |
| §§ 3.4 y 3.5, límites y ética | La demo separa una observación de una atribución personal. Solo admite muestras ficticias. |

### Qué puede probar un usuario

En [EV-024](public/demo.html), el portátil registra la conexión de un USB, la apertura de la carpeta Clientes y la retirada del dispositivo. Entre las muestras A y B cambia la hora de apertura. A coincide con la referencia. B se descarta para este ejercicio. Una alteración del registro no permite conocer por sí sola el motivo del cambio.

La copia verificada permite elegir una conclusión. El ejercicio explica cada respuesta y habilita la descarga de un informe de texto cuando la formulación se ajusta a los datos. El registro carece de información suficiente para confirmar o descartar una transferencia.

**Límite del prototipo.** La web corporativa muestra las funciones previstas de un servicio comercial. La demo es local, no custodia archivos reales y carece de cuentas, permisos y registro inalterable. En una versión operativa harían falta un sistema de identificación, autorizaciones por caso, almacenamiento protegido, una referencia de confianza independiente, auditoría y revisión profesional.

### Modelo de negocio

Proponemos una suscripción mensual por equipo. La variable de precio es el volumen simultáneo de trabajo. Cobrar por cada archivo podría desincentivar el registro de un elemento necesario.

| Plan | Cuota mensual propuesta | Usuarios | Casos abiertos |
| --- | ---: | ---: | ---: |
| Individual | 29 € | 1 | 5 |
| Equipo | 89 € | 5 | 25 |
| Laboratorio | 219 € | 15 | 100 |

Las cuotas financiarían mantenimiento, alojamiento seguro, formación y soporte. Como ejemplo, diez suscripciones individuales y cinco de equipo generarían 735 € al mes antes de costes. Para saber si la propuesta es sostenible habría que medir el gasto por expediente y las horas de atención. Los precios son hipótesis, no ventas realizadas.

## 2. Mapa y arquitectura de navegación

![Mapa de navegación de Traza, desde Inicio a las secciones, los perfiles y los artículos](docs/mapa.svg)

El mapa se preparó antes de programar la interfaz. Producto conduce a la demo y a los planes. Estos abren Contacto con el motivo seleccionado. Desde Equipo se entra en las cuatro páginas personales y desde Blog en los tres artículos. El pie da acceso a los textos legales desde cualquier página.

| Ruta | Finalidad |
| --- | --- |
| `index.html` | Punto de entrada en la raíz y acceso al caso de ejemplo. |
| `public/producto.html`, `public/demo.html` | Problema, funcionalidades, aplicaciones, planes y caso EV-024. |
| `public/empresa.html`, `public/equipo.html` | Historia, misión, visión, objetivos, negocio y organigrama. |
| `public/laura.html`, `public/rodrigo.html`, `public/gema.html`, `public/marta.html` | Biografía académica, currículum breve y responsabilidades propuestas. |
| `public/blog.html`, `public/btk.html`, `public/silk-road.html`, `public/fechas.html` | Índice y artículos con fuentes. |
| `public/socios.html`, `public/contacto.html`, `public/faq.html`, `public/legal.html` | Empresas reales, formulario, preguntas frecuentes y condiciones de uso. |
| `css/estilos.css`, `js/` | Estilos compartidos y lógica del menú, el formulario y el ejercicio. |
| `images/`, `fonts/`, `docs/` | Ilustraciones, tipografía con su licencia, mapa y guía. |
| `LICENSE`, `.gitignore`, `.nojekyll` | Licencia MIT del código, exclusión de archivos locales y publicación estática directa. |

## 3. Criterios de asignación de roles

Laura Antón Arias, Rodrigo Barrios Kartika, Gema Sánchez Jiménez y Marta Vilches Mateos son los cuatro autores de la memoria de la Práctica 1. Los cuatro aparecen en el organigrama de Traza para representar cómo funcionaría el equipo de desarrollo de la empresa. La siguiente tabla describe sus funciones en esa organización.

La Práctica 2 es una entrega individual de Marta Vilches Mateos. El desarrollo de la web y la documentación corresponden a esta modalidad, con la asistencia de IA que se detalla en el apartado 9.

| Integrante | Funciones propuestas | Criterio y responsabilidad |
| --- | --- | --- |
| Laura Antón Arias | CEO y COO | La coordinación de entregas exige planificación y comunicación entre áreas. Dirección y operaciones comparten la definición del recorrido de una evidencia y la revisión de la entrega. |
| Rodrigo Barrios Kartika | CTO | Conviene reunir la lógica de comparación y sus pruebas en una misma área. El trabajo requiere entender promesas, revisar resultados y detectar errores de estado. |
| Gema Sánchez Jiménez | CMO y CFO | Los planes deben poder explicarse a los mismos perfiles para los que se calculan las cuotas. El área combina análisis de costes, búsqueda de fuentes y redacción de casos. |
| Marta Vilches Mateos | CPO y responsable UX/UI | La decisión de qué información debe consultar el usuario condiciona la interfaz. El área reúne diseño, priorización de funciones, navegación y revisión de mensajes. |

Para trasladar el organigrama a una práctica individual, Marta asume la definición del producto, la organización del proyecto, el diseño y la implementación de la web, la estimación de costes y las pruebas. El apartado 6 explica cómo se relacionan estas tareas.

## 4. Tecnologías y decisiones técnicas

- **HTML5.** Las 17 páginas son documentos independientes. Los enlaces y el contenido principal siguen disponibles sin ejecutar scripts. Los elementos `details` y `summary` resuelven las preguntas desplegables.
- **CSS.** Una hoja global define variables de color, rejillas, componentes y consultas de medios. El organigrama cambia de distribución horizontal a vertical sin variar el orden de lectura. DM Sans se sirve desde el repositorio.
- **JavaScript.** Los archivos se cargan con `defer`. El menú actualiza `aria-expanded`. Contacto usa `preventDefault()`, valida el texto sin espacios laterales, señala el primer error y muestra una confirmación local.
- **Web Crypto.** `TextEncoder` convierte la muestra en bytes UTF-8. `crypto.subtle.digest` calcula SHA-256 de forma asíncrona. Cada byte se presenta con dos dígitos hexadecimales. Si falta esa API, la interfaz informa de la comparación de valores precalculados exclusivamente para estas muestras fijas.
- **Descarga.** Un `Blob` reúne el texto y una URL temporal permite guardarlo. La página libera la URL tras iniciar la descarga.
- **Git y documentación.** Se ha separado el código en etapas de trabajo y se usa Markdown para revisar el DDD con las mismas herramientas que el código. Los HTML se prepararon con una plantilla local para mantener una cabecera común. El resultado se edita directamente, sin compilación. Se utilizó un navegador Chromium para las pruebas.

Un aprendizaje concreto es que la respuesta de una función asíncrona puede llegar cuando el usuario ya ha cambiado de muestra. La variable `version` permite comprobar si el resultado todavía corresponde a la vista activa. También hay que distinguir la validación local de un envío real y la hora del suceso de la hora de recepción de una evidencia.

## 5. Selección de empresas

Los enlaces remiten a empresas del sector. No hay acuerdos, patrocinios ni integraciones activas.

| Empresa | Relación con el producto |
| --- | --- |
| [Exterro](https://www.exterro.com/) | Las utilidades de adquisición de la familia FTK sirven de referencia para registrar cómo se creó la copia. |
| [Magnet Forensics](https://www.magnetforensics.com/) | El análisis de varias fuentes motiva conservar el vínculo entre hallazgo y dispositivo. |
| [OpenText](https://www.opentext.com/products/forensic) | El examen de soportes con herramientas especializadas ilustra la necesidad de anotar su versión y sus resultados. |
| [Google Cloud y Mandiant](https://cloud.google.com/security/consulting/mandiant-incident-response-services) | La respuesta a incidentes conecta a soporte y analistas. El relevo entre ambos está representado en EV-024. |

## 6. Trabajo realizado y organización

Primero se identificaron los apartados de la memoria que podían convertirse en funciones. Después se trazó el mapa, se construyó la portada y se añadió la comparación de registros. Las siguientes etapas incorporaron la empresa y las fichas, el cuaderno de casos, el formulario y las pruebas. El historial local del prototipo recoge esas etapas bajo la identidad del asistente.

En esta primera versión, la demo permite verificar una copia del registro del portátil. El usuario elige una conclusión y puede descargar el resultado. Una de las decisiones de diseño ha sido mantener el informe bloqueado hasta que la copia coincida con la referencia y el usuario haya identificado qué hechos acredita el registro.

## 7. Problemas encontrados y comprobaciones

| Problema | Solución aplicada y forma de comprobarla |
| --- | --- |
| Las páginas secundarias están un nivel por debajo del inicio. Una ruta desde la raíz del dominio fallaría bajo el nombre del repositorio. | Se han utilizado rutas relativas y se ha revisado el destino de cada enlace, recurso y ancla interna. |
| Un cambio de muestra podía dejar una conclusión anterior habilitada. | Cada selección invalida el resultado previo, desmarca las respuestas y bloquea la exportación. |
| Los valores SHA-256 son más anchos que algunas pantallas. | Se permite el salto dentro de la cadena sin recortar el valor. El caso pasa a una columna en pantallas estrechas. |
| La memoria contiene nombres, pero no fotografías ni perfiles verificados. | Se usan iniciales provisionales. Cada perfil contiene dos comentarios para localizar los datos que debe completar su titular. |
| Una confirmación genérica podría hacer creer que se envió un correo. | El botón indica que se simula el envío y el mensaje indica qué ha ocurrido con los datos. |

Se han comprobado las 17 páginas y 460 referencias internas. En el navegador se probaron la portada de escritorio, el menú móvil, el cambio de copia, las dos verificaciones, la respuesta incorrecta y la correcta, la descarga, el reinicio y la validación del formulario con el plan Equipo. La prueba en el dominio público de GitHub Pages queda pendiente.

## 8. Conclusiones

El ejercicio resulta útil cuando el usuario ve que puede verificar la copia y seguir sin saber si hubo una fuga. Una versión que mostrase «caso resuelto» al coincidir las huellas trasladaría una conclusión equivocada.

Las páginas estáticas facilitan la revisión del código y la ejecución sin conexión. A cambio, cada modificación de la barra de navegación exige revisar todas las páginas y el navegador no ofrece las garantías de un depósito forense. Antes de ampliar el producto convendría observar un relevo entre dos usuarios y comprobar qué parte de la ficha necesitan consultar de nuevo.

La memoria conjunta de la primera práctica proporcionó el caso de la memoria USB. En el desarrollo individual de la web, la principal dificultad consiste en explicar la diferencia entre verificar una copia del registro y demostrar que se produjo una transferencia de datos.

## 9. Procedencia y apoyo de IA

El contenido parte de la memoria del Grupo 2, entregada el 16 de noviembre de 2026, especialmente §§ 3.2–3.5, y de las indicaciones de la Práctica 2. El caso EV-024, los precios y la marca son ficticios. El prototipo se ha generado con asistencia de IA para el diseño, la programación, las ilustraciones y la redacción inicial. El gráfico de disco duro procede de la portada de la memoria. La huella decorativa se generó para esta web. No se han generado retratos de los estudiantes.

Referencias de apoyo y documentación técnica

- [NIST SP 800-86, técnicas forenses y respuesta a incidentes](https://csrc.nist.gov/pubs/sp/800/86/final).
- [NIST IR 8354, Digital Investigation Techniques](https://www.nist.gov/publications/digital-investigation-techniques-nist-scientific-foundation-review).
- [MDN, SubtleCrypto.digest](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest).
- [AEPD, principios de protección de datos](https://www.aepd.es/derechos-y-deberes/cumple-tus-deberes/principios).
- [GitHub, configuración del origen de publicación](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
- [Licencia de DM Sans](fonts/OFL.txt) y [licencia del código](LICENSE).
