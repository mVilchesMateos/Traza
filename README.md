# Traza · Documento de Diseño Detallado

**Práctica 2 · Tu primera startup digital**  
**Entrega individual autorizada · Marta Vilches Mateos**  
Fundamentos de la Ingeniería Informática · 1.º, Grupo 2, B2 · Universidad Francisco de Vitoria

Traza es un programa por suscripción para peritos informáticos y equipos de seguridad que investigan posibles fugas de datos. En la [portada](https://mvilchesmateos.github.io/Traza/) se puede ver cómo cambia un informe al añadir un segundo registro. La [demo](https://mvilchesmateos.github.io/Traza/public/demo.html) permite comparar las copias de cada expediente y descargar las conclusiones.

| Datos de entrega | Estado del prototipo |
| --- | --- |
| Repositorio de la práctica | [mVilchesMateos/Traza](https://github.com/mVilchesMateos/Traza) |
| Perfil de la autora | [Marta Vilches Mateos](https://github.com/mVilchesMateos) |
| Web pública | [Traza en GitHub Pages](https://mvilchesmateos.github.io/Traza/) |
| Acceso del profesor | Comprobar el acceso de `hectormolgar` antes de la entrega. |
| Perfiles | La maqueta conserva los cuatro perfiles de la startup y sus avatares provisionales. |
| Historial | El historial para Canvas se exportará desde este repositorio al finalizar el desarrollo. |

Para probar la web en local, abre `index.html`. La demo incluye tres casos ficticios y funciona sin instalar paquetes. La [guía de entrega](docs/entrega.md) reúne las comprobaciones y los pasos para generar el ZIP de Canvas.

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

La demo plantea tres encargos. El perito elige una copia y Traza compara su huella con la del original. Una vez localizada la copia coincidente, el perito puede incorporar una segunda fuente para responder a la pregunta de la empresa.

| Expediente | Copia coincidente | Qué añade el segundo registro | Qué queda por saber |
| --- | --- | --- | --- |
| [EV-024 · USB](https://mvilchesmateos.github.io/Traza/public/demo.html?caso=usb) | A, 08:43 | La transferencia de `clientes.xlsx` a USB-16 terminó a las 08:45. | Quién hizo la copia. |
| [EV-031 · Correo](https://mvilchesmateos.github.io/Traza/public/demo.html?caso=correo) | B, 11:22 | El servidor rechazó M-84 a las 11:24, aunque se había guardado en Enviados. | Si hubo otro envío del contrato. |
| [EV-042 · Enlace](https://mvilchesmateos.github.io/Traza/public/demo.html?caso=nube) | A, 15:10 | Hubo una vista previa a las 15:14. El portal no registraba las descargas. | Si se descargó una copia. |

El informe identifica la fuente de cada hecho y separa las observaciones del analista. El resumen se puede imprimir o guardar en PDF desde el navegador. El archivo de texto añade las huellas, la custodia y los datos de las muestras.

### Decisiones de producto y experiencia de usuario

La primera portada hablaba de organizar pruebas digitales. Durante la revisión surgió una duda concreta sobre la actividad de la empresa. ¿Se contrata a alguien para investigar o se compra una herramienta? La nueva portada presenta el software, el público al que va dirigido y el precio mensual. Un usuario puede probarlo con datos de muestra antes de consultar un plan.

El [recorrido del caso del USB](https://mvilchesmateos.github.io/Traza/public/producto.html#como-funciona) sigue una pregunta desde el encargo hasta la entrega. Cada paso muestra el documento que lo respalda, desde la ficha de recepción hasta el extracto del informe. En la portada, la cronología y el extracto comparten el mismo caso y las mismas fuentes. Al quitar el registro de transferencias desaparece la afirmación de que se copió el archivo.

En la primera demo se elegía la respuesta de un cuestionario. Ahora el visitante actúa sobre la prueba y ve cambiar la cronología. El correo se incluyó para mostrar que una segunda fuente puede desmentir la primera impresión. El enlace público sirve para explicar por qué a veces sigue faltando información. El estado del informe se expresa con palabras y color para que se entienda incluso al imprimir en blanco y negro.

Para evaluar el diseño con usuarios, se propone enseñar la portada durante diez segundos y preguntar qué se vende, quién lo usaría y para qué. Después, se puede pedir que localicen la fuente del rechazo del correo sin darles instrucciones. Aún no se ha hecho esa prueba con usuarios externos.

**Límite del prototipo.** La web corporativa muestra las funciones previstas de un servicio comercial. La demo es local, no custodia archivos reales y carece de cuentas, permisos y registro inalterable. En una versión operativa harían falta un sistema de identificación, autorizaciones por caso, almacenamiento protegido, una referencia de confianza independiente, auditoría y revisión profesional.

### Modelo de negocio

Proponemos una suscripción mensual por equipo. La variable de precio es el volumen simultáneo de trabajo. Cobrar por cada archivo podría desincentivar el registro de un elemento necesario.

| Plan | Cuota mensual propuesta | Usuarios | Casos abiertos |
| --- | ---: | ---: | ---: |
| Individual | 29 € | 1 | 5 |
| Equipo | 89 € | 5 | 25 |
| Laboratorio | 219 € | 15 | 100 |

La [calculadora](https://mvilchesmateos.github.io/Traza/public/producto.html#planes) recomienda la cuota más económica que cubra a la vez los usuarios y los casos. Un laboratorio de cinco personas con 26 expedientes supera el límite de Equipo. Un perito con cinco casos puede seguir en Individual. La cuota de Equipo repartida entre cinco personas equivale a 17,80 € al mes por persona.

#### ¿En qué condiciones se cubrirían los costes?

El siguiente ejercicio utiliza importes supuestos para poner a prueba los precios. No hay clientes, ventas ni presupuestos reales. Se estiman 4 €, 19 € y 49 € de coste variable al mes por suscripción, respectivamente, para cubrir el uso de infraestructura y el tiempo de atención. El importe más alto contempla también repartir el coste de la formación inicial a lo largo de la suscripción.

| Ejemplo de cartera | Ingresos al mes | Costes variables | Margen antes de gastos fijos |
| --- | ---: | ---: | ---: |
| 10 individuales | 290 € | 40 € | 250 € |
| 5 equipos | 445 € | 95 € | 350 € |
| 1 laboratorio | 219 € | 49 € | 170 € |
| **16 suscripciones** | **954 €** | **184 €** | **770 €** |

Si durante un piloto se destinan 2.800 € mensuales a desarrollo, mantenimiento y administración, tres carteras iguales dejarían un déficit de 490 €. Con cuatro carteras, 64 suscripciones, sobrarían 280 € al mes. Bastarían 5 € más de coste por suscripción para convertir ese saldo en una pérdida de 40 €. Antes de fijar las tarifas habría que medir el almacenamiento por caso y el tiempo de soporte. El piloto presupone dedicación parcial y no cubre cuatro salarios a jornada completa.

## 2. Mapa y arquitectura de navegación

![Mapa de navegación de Traza, desde Inicio a las secciones, los perfiles y los artículos](docs/mapa.svg)

El mapa se preparó antes de programar la interfaz. La cabecera actual da acceso directo a la demo. Precios conduce al cálculo de la cuota y a los planes. Estos abren Contacto con el motivo seleccionado. Desde Equipo se entra en las cuatro páginas personales y desde Blog en los tres artículos. El pie da acceso a los textos legales desde cualquier página.

| Ruta | Finalidad |
| --- | --- |
| `index.html` | Punto de entrada en la raíz y acceso al caso de ejemplo. |
| `public/producto.html`, `public/demo.html` | Proceso, simulador de cuotas, planes y tres expedientes de muestra. |
| `public/empresa.html`, `public/equipo.html` | Historia, misión, visión, objetivos, negocio y organigrama. |
| `public/laura.html`, `public/rodrigo.html`, `public/gema.html`, `public/marta.html` | Biografía académica, currículum breve y responsabilidades propuestas. |
| `public/blog.html`, `public/btk.html`, `public/silk-road.html`, `public/fechas.html` | Índice y artículos con fuentes. |
| `public/socios.html`, `public/contacto.html`, `public/faq.html`, `public/legal.html` | Empresas reales, formulario, preguntas frecuentes y condiciones de uso. |
| `css/estilos.css`, `js/` | Estilos compartidos, expedientes, menú, verificación, cálculo de cuotas, formulario y búsqueda en preguntas frecuentes. |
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
- **JavaScript.** Los archivos se cargan con `defer`. El menú actualiza `aria-expanded`. Los datos ficticios están en `js/casos.js` y la lógica que comparten portada y demo, en `js/expediente.js`. Al elegir otro caso se vuelven a generar la cronología y el informe. El enlace `?caso=correo&registro=correo` conserva la elección del caso de correo con ambas fuentes. Las notas del usuario no se incluyen en la dirección.
- **Formularios.** En `js/planes.js`, `find` selecciona el primer plan que cubre los dos límites, ordenados por precio. Los datos fuera de catálogo dan paso a una consulta. En `js/contacto.js` el parámetro del plan se contrasta con las opciones admitidas. El formulario enfoca el primer error y simula la confirmación localmente. La búsqueda de `js/preguntas.js` normaliza los acentos para que «verificacion» encuentre «verificación».

- **Web Crypto.** `TextEncoder` convierte la muestra en bytes UTF-8. `crypto.subtle.digest` calcula SHA-256 de forma asíncrona. Cada byte se presenta con dos dígitos hexadecimales. Si falta esa API, la interfaz informa de la comparación de valores precalculados exclusivamente para estas muestras fijas.
- **Descarga.** Un `Blob` reúne el texto y una URL temporal permite guardarlo. La página libera la URL tras iniciar la descarga. El texto libre se escribe en la vista previa con `textContent` para que se muestre como texto. La nota se borra al cambiar de caso, de copia o al reiniciar.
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

| Versión en el repositorio | Qué se puede comprobar |
| --- | --- |
| [Prototipo inicial · edb19d0](https://github.com/mVilchesMateos/Traza/commit/edb19d0) | La portada presenta el recorrido de una evidencia. En la demo del USB se verifica una copia antes de valorar tres posibles conclusiones. |
| [Rediseño de la aplicación · e1f6511](https://github.com/mVilchesMateos/Traza/commit/e1f6511) | Se puede añadir o retirar una segunda fuente para ver cómo cambia el informe. La misma interacción permite investigar un correo y un enlace público. La página de producto incluye el cálculo de las cuotas. |

Primero se identificaron los apartados de la memoria que podían convertirse en funciones. Después se trazó el mapa, se construyó la portada y se añadió la comparación de registros. Las siguientes etapas incorporaron la empresa y las fichas, el cuaderno de casos, el formulario y las pruebas. El repositorio agrupa estos cambios en versiones. El apartado 9 detalla en qué tareas se utilizó IA.

La pregunta que guio la revisión de la web fue qué podía averiguar una empresa con Traza. A partir de esa duda se revisaron la portada, la explicación del producto y la demo del USB. El mismo caso permite comprobar si el texto de la web, el comportamiento de los botones y el informe descargado coinciden cuando se añade o se retira la segunda prueba. En la modalidad individual, este recorrido sirve para revisar en conjunto el contenido, el diseño y el funcionamiento del programa.

## 7. Problemas encontrados y comprobaciones

| Problema | Solución aplicada y forma de comprobarla |
| --- | --- |
| El repositorio privado impedía activar Pages con el plan gratuito. | Se cambió la visibilidad a pública y se publicó la web desde la raíz de la rama `main`. El archivo `index.html` ya estaba en esa carpeta. |
| Las páginas secundarias están un nivel por debajo del inicio. Una ruta desde la raíz del dominio fallaría bajo el nombre del repositorio. | Se han utilizado rutas relativas y se ha revisado el destino de cada enlace, recurso y ancla interna. |
| Un cambio de muestra podía dejar una conclusión anterior habilitada. | Cada selección invalida el resultado previo, oculta el informe y bloquea la exportación. |
| Los valores SHA-256 son más anchos que algunas pantallas. | Se permite el salto dentro de la cadena sin recortar el valor. El caso pasa a una columna en pantallas estrechas. |
| La memoria contiene nombres, pero no fotografías ni perfiles verificados. | La maqueta utiliza avatares de *Tomb Raider* identificados como tales. La ficha de Marta enlaza a su cuenta de GitHub. Quedan pendientes las fotografías reales y los enlaces profesionales de Laura, Rodrigo y Gema. |
| Una confirmación genérica podría hacer creer que se envió un correo. | El botón indica que se simula el envío y el mensaje indica qué ha ocurrido con los datos. |

Se comprobaron las 17 páginas y sus 532 referencias internas. La web enlaza a nueve destinos externos. Las seis muestras coinciden con sus respectivas huellas precalculadas. Se comprobaron las dos cronologías de cada expediente y 1.616 combinaciones de la calculadora, de 1 a 16 personas y de 1 a 101 casos. En la primera versión publicada se verificó la copia A en la demo del USB. Al elegir la conclusión respaldada por el registro, se habilitó la descarga del informe.

| Prueba en el navegador | Resultado observado |
| --- | --- |
| Portada a 320, 390 y 920 píxeles, demo a 360 y planes a 320 | El contenido principal sigue visible. La demo y los planes se reorganizan en una columna en móvil. |
| Añadir y quitar el registro de accesos en el extracto de la portada | La vista previa de las 15:14 solo aparece al incorporar el registro. En ningún momento se afirma que alguien descargara el archivo. |
| Abrir el correo desde la portada con la segunda fuente activa | Tras descartar A y comprobar B aparece el rechazo del mensaje sin tener que volver a añadir la fuente. |
| Escribir una nota y cambiar de expediente | La nota anterior desaparece. Se exige una nueva verificación. |
| Descargar en los tres casos y reiniciar el del USB | Se inicia la descarga en cada caso. El reinicio oculta el informe y devuelve la selección a A. |
| Cambiar de 5 a 6 casos para una persona | La cuota pasa de 29 € a 89 €. Con 16 personas se ofrece consultar una ampliación. |
| Abrir el contacto desde Equipo | Se conserva el plan. Saltan avisos si faltan datos y una solicitud válida se confirma sin enviar nada. |
| Buscar «verificacion» en Ayuda | Se encuentra la pregunta aunque se omita la tilde. |

## 8. Conclusiones

El ejercicio resulta útil cuando el usuario ve que puede verificar la copia y seguir sin saber si hubo una fuga. Una versión que mostrase «caso resuelto» al coincidir las huellas trasladaría una conclusión equivocada.

Las páginas estáticas facilitan la revisión del código y la ejecución sin conexión. A cambio, cada modificación de la barra de navegación exige revisar todas las páginas y el navegador no ofrece las garantías de un depósito forense. Antes de ampliar el producto convendría observar un relevo entre dos usuarios y comprobar qué parte de la ficha necesitan consultar de nuevo.

La colaboración en la primera práctica permitió reunir los casos de informática forense que sirven de base para Traza. En esta segunda práctica, el principal reto de trabajar de forma individual ha sido separar lo que conoce quien diseña el producto de lo que entiende una persona al abrir la web por primera vez. En el caso del USB, mostrar la diferencia entre abrir una carpeta y copiar un archivo permite explicar por qué hace falta consultar dos registros.

## 9. Procedencia y apoyo de IA

El contenido parte de la memoria del Grupo 2, entregada el 16 de noviembre de 2026, especialmente §§ 3.2–3.5, y de las indicaciones de la Práctica 2. Los tres expedientes, la marca y las hipótesis económicas son ficticios. El prototipo se ha generado con asistencia de IA para el diseño, la programación, las ilustraciones y la redacción inicial. La imagen de la sección de origen de la empresa procede de la portada de la memoria. La huella, la memoria USB, las imágenes del blog y el disco duro de la sección de producto se han generado para esta web. Los retratos con traje son avatares generados con IA. Se tomaron como referencia los personajes de los juegos indicados en cada ficha. Las instrucciones de la práctica exigen que la versión de entrega incluya fotografías reales aportadas por los estudiantes.

Referencias visuales para los retratos

- [Lara Croft, Tomb Raider (2013)](https://imgur.com/gallery/close-up-screenshot-taken-of-lara-crofts-face-on-pc-version-of-new-tomb-raider-on-max-settings-during-gameplay-gRyzxUT) y [Sam Nishimura](https://www.pinterest.com/pin/samantha-nishimura--582090320598363372/).
- [Ana, Rise of the Tomb Raider](https://tenor.com/view/ana-croft-tomb-raider-rise-of-the-tomb-raider-i-love-her-gif-12252931140344976305).
- [Jonah Maiava, Shadow of the Tomb Raider](https://www.mobygames.com/game/112862/shadow-of-the-tomb-raider/screenshots/windows/1117455/).

Referencias de apoyo y documentación técnica

- [NIST SP 800-86, técnicas forenses y respuesta a incidentes](https://csrc.nist.gov/pubs/sp/800/86/final).
- [NIST IR 8354, Digital Investigation Techniques](https://www.nist.gov/publications/digital-investigation-techniques-nist-scientific-foundation-review).
- [MDN, SubtleCrypto.digest](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest).
- [AEPD, principios de protección de datos](https://www.aepd.es/derechos-y-deberes/cumple-tus-deberes/principios).
- [GitHub, configuración del origen de publicación](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
- [Licencia de DM Sans](fonts/OFL.txt) y [licencia del código](LICENSE).
