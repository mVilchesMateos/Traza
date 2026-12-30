# Traza · Documento de Diseño Detallado

**Práctica 2 · Tu primera startup digital**  
**Marta Vilches Mateos · Entrega individual**  
Fundamentos de la Ingeniería Informática · 1.º, Grupo 2, B2 · Universidad Francisco de Vitoria

[Web de Traza](https://mvilchesmateos.github.io/Traza/) · [Demo interactiva](https://mvilchesmateos.github.io/Traza/public/demo.html) · [Repositorio](https://github.com/mVilchesMateos/Traza) · [Mi perfil de GitHub](https://github.com/mVilchesMateos)

**Traza es un programa para investigar posibles fugas de datos.** Está pensado para peritos informáticos y equipos de seguridad y se ofrece por suscripción mensual. Les permite comprobar con qué copia de un archivo están trabajando, reconstruir lo ocurrido y justificar cada conclusión del informe con las pruebas que han encontrado.

Imagina que en una empresa sospechan que alguien se ha llevado la lista de clientes en un USB. En el portátil de ventas consta que se conectó la memoria y se abrió la carpeta de clientes. ¿Basta con eso para asegurar que se copió la lista?

Para verlo, abre la [portada](https://mvilchesmateos.github.io/Traza/) y pulsa **Añadir «Transferencias USB»**. Aparecerá una entrada nueva en la cronología. Fíjate en cómo cambia la conclusión del informe al quitar y volver a añadir ese registro.

Para probarla en el ordenador, basta con descomprimir el proyecto y abrir `index.html` en el navegador. La demo incluye tres casos ficticios y funciona sin instalar nada. En la [guía de entrega](docs/entrega.md) explico cómo comprobar la web y preparar el ZIP para Canvas.

## 1. Diseño del producto

### Cómo surgió la idea

En la primera práctica, mis compañeros y yo estudiamos cómo se obtienen y se conservan las pruebas digitales. También vimos cómo se documenta quién ha tenido cada prueba a su cargo y cuándo la ha entregado. Es lo que se conoce como cadena de custodia. Para la segunda quise centrarme en una duda que le puede surgir a un perito al revisar el material que le han entregado.

Si recibe dos archivos llamados `actividad.log`, ¿cómo sabe cuál debe utilizar? En uno figura que la carpeta de clientes se abrió a las 08:43 y en el otro, a las 08:48. Parecen cinco minutos sin importancia hasta que se descubre que a las 08:45 se copió un archivo de esa carpeta. Según la copia que consulte, la carpeta se abrió antes o después de la transferencia.

Por eso, además de comprobar las copias, Traza reúne en un expediente los registros consultados, los datos del dispositivo y la ubicación del original. Si cambia el responsable del caso, el siguiente perito puede revisar el informe sin tener que buscar los archivos entre varios correos.

La tabla recoge las ideas que aproveché de nuestra memoria, *Informática forense. Investigación de evidencias digitales y retos actuales*.

| Apartado de la memoria | Aplicación en Traza |
| --- | --- |
| 3.2.1. Adquisición y preservación | El ejercicio empieza cuando el laboratorio ya ha recibido la copia. La ficha indica dónde se guarda el original y cuál es su huella SHA-256 de referencia. |
| 3.2.2. Examen y análisis | Separé la actividad del dispositivo de la cadena de custodia. Una cosa es cuándo se abrió la carpeta y otra cuándo recibió el perito el registro. Todas las horas se expresan en UTC. |
| 3.2.3. Herramientas | El informe recoge el método que se ha utilizado para comprobar la copia. |
| 3.3. Casos de uso | Elegí el ejemplo del USB para la demo y reservé los casos de BTK y Silk Road para el blog. |
| 3.4 y 3.5. Límites y ética | Los datos son ficticios. El informe indica qué se puede demostrar y evita atribuir una acción a una persona si los registros no la identifican. |

### Cómo funciona la demo

En cada expediente hay dos copias del mismo registro. Al elegir una y pulsar **Comprobar**, Traza compara su huella digital con la del original. La huella se calcula a partir del contenido del archivo. Si las dos huellas coinciden, se puede consultar el informe y añadir un segundo registro. Elegí tres casos en los que esa segunda prueba cambia la respuesta de forma distinta.

| Expediente | Copia que coincide con el original | Qué aporta el segundo registro | Qué queda por aclarar |
| --- | --- | --- | --- |
| [EV-024 · Memoria USB](https://mvilchesmateos.github.io/Traza/public/demo.html?caso=usb) | A · 08:43 | La copia de `clientes.xlsx` en la memoria USB-16 terminó a las 08:45. | ¿Quién hizo la copia? |
| [EV-031 · Correo externo](https://mvilchesmateos.github.io/Traza/public/demo.html?caso=correo) | B · 11:22 | Aunque el mensaje M-84 figuraba en la carpeta Enviados, el servidor rechazó la entrega a las 11:24. | ¿Se envió el contrato por otra vía? |
| [EV-042 · Enlace compartido](https://mvilchesmateos.github.io/Traza/public/demo.html?caso=nube) | A · 15:10 | A las 15:14 alguien abrió una vista previa del presupuesto. El portal no registraba las descargas. | ¿Llegó a descargarse el archivo? |

El informe indica de dónde procede cada dato y reserva un espacio para las observaciones del perito. El resumen se puede imprimir o guardar en PDF desde el navegador. El archivo de texto incluye también las huellas, la cadena de custodia y los registros consultados.

### Por qué cambié la portada

La primera portada hablaba de pruebas digitales y de la cadena de custodia, pero dejaba una duda bastante básica. ¿Al contratar Traza, la empresa encarga la investigación a un perito o paga por utilizar un programa?

Decidí explicar desde el principio que se paga por el programa y enseñar cómo se utiliza antes de entrar en términos como SHA-256. En la página de producto se puede seguir [el caso del USB paso a paso](https://mvilchesmateos.github.io/Traza/public/producto.html#como-funciona), desde que el laboratorio recibe el registro hasta que entrega el informe, y consultar el precio de cada plan.

También cambié el final de la demo. Antes había que elegir la respuesta correcta en un test. Ahora, al quitar el registro de transferencias, desaparecen tanto la entrada de las 08:45 como la frase que confirma la copia. El informe expresa el resultado con palabras y con colores para que se entienda incluso al imprimirlo en blanco y negro.

Me queda por probar la portada con personas que no conozcan el proyecto. Les enseñaría la página durante diez segundos y les preguntaría qué vende Traza y quién lo usaría. Después les pediría que averiguasen por qué no llegó el correo y que me enseñasen dónde lo han visto.

### Alcance del prototipo

La demo se ejecuta en el navegador y trabaja con ejemplos preparados. No permite subir pruebas reales ni dispone de cuentas de usuario. Para utilizar el programa en una investigación haría falta controlar quién accede a cada expediente, proteger los originales y conservar un historial de cambios que se pudiera auditar. También habría que guardar la huella de referencia de forma independiente y contar con la revisión de un profesional.

### Modelo de negocio

He planteado una cuota mensual que depende de cuántas personas usan el programa y cuántos expedientes tienen abiertos a la vez. Descarté cobrar por archivo porque, si cada registro adicional encareciese la investigación, un equipo podría acabar dejando fuera información útil.

| Plan | Cuota mensual | Usuarios incluidos | Casos abiertos a la vez |
| --- | ---: | ---: | ---: |
| Individual | 29 € | 1 | 5 |
| Equipo | 89 € | 5 | 25 |
| Laboratorio | 219 € | 15 | 100 |

La [calculadora de precios](https://mvilchesmateos.github.io/Traza/public/producto.html#planes) propone el plan más barato que cubre ambas necesidades. A un perito con cinco casos le basta el plan Individual. Un despacho de cinco personas pagaría 17,80 € al mes por persona con el plan Equipo. Al abrir el expediente número 26 tendría que pasar a Laboratorio.

#### ¿Cuántas suscripciones harían falta para cubrir gastos?

Para comprobar si las cuotas eran viables, estimé el coste de los servidores y de la asistencia técnica por suscripción. Partí de 4 € al mes para el plan Individual, 19 € para Equipo y 49 € para Laboratorio. En este último repartí también el coste de la formación inicial entre los meses de suscripción. Todas las cifras son ficticias.

| Suscripciones del ejemplo | Ingresos al mes | Costes variables al mes | Margen antes de gastos fijos |
| --- | ---: | ---: | ---: |
| 10 del plan Individual | 290 € | 40 € | 250 € |
| 5 del plan Equipo | 445 € | 95 € | 350 € |
| 1 del plan Laboratorio | 219 € | 49 € | 170 € |
| **16 en total** | **954 €** | **184 €** | **770 €** |

Con unos gastos fijos de 2.800 € al mes en desarrollo, mantenimiento y administración, 48 suscripciones en esa misma proporción dejarían un déficit de 490 €. Con 64 quedarían 280 € al mes después de pagar los gastos.

El margen es bastante ajustado. Si atender a cada cliente costase 5 € más al mes, esas 64 suscripciones supondrían una pérdida de 40 €. Antes de fijar los precios mediría cuánto espacio ocupa cada expediente y cuántas horas de asistencia necesita cada equipo. El cálculo parte de una dedicación parcial durante la fase de prueba y no cubre cuatro sueldos a jornada completa.

## 2. Mapa y estructura de la web

![Mapa de navegación de Traza con las secciones de la web, las fichas del equipo y los artículos del blog](docs/mapa.svg)

Dibujé el mapa antes de empezar a programar. Desde la cabecera se puede entrar directamente en la demo. En **Precios** se calcula la cuota y, al elegir un plan, se abre el formulario de **Contacto** con esa opción ya seleccionada.

Desde **Equipo** se accede a las cuatro fichas personales y desde el **Blog**, a los tres artículos. El aviso legal y la política de privacidad están en el pie de todas las páginas.

| Archivos y carpetas | Contenido |
| --- | --- |
| `index.html` | Página de inicio con el ejemplo interactivo. Está en la raíz del repositorio. |
| `public/producto.html`, `public/demo.html` | Explicación del programa, calculadora de precios y demo con los tres expedientes. |
| `public/empresa.html`, `public/equipo.html` | Origen de Traza, misión, visión, objetivos, modelo de negocio y organigrama. |
| `public/laura.html`, `public/rodrigo.html`, `public/gema.html`, `public/marta.html` | Presentación, currículum breve y funciones de cada integrante. |
| `public/blog.html`, `public/btk.html`, `public/silk-road.html`, `public/fechas.html` | Índice del blog, artículos y fuentes consultadas. |
| `public/socios.html`, `public/contacto.html`, `public/faq.html`, `public/legal.html` | Empresas del sector, formulario, preguntas frecuentes y textos legales. |
| `css/estilos.css`, `js/` | Hoja de estilos común y scripts que controlan la parte interactiva de la web. |
| `images/`, `fonts/`, `docs/` | Imágenes, tipografía y licencia, mapa de navegación y guía de entrega. |
| `LICENSE`, `.gitignore`, `.nojekyll` | Licencia MIT del código, archivos que Git debe ignorar y configuración para publicar la web sin procesarla con Jekyll. |

## 3. Reparto de funciones en Traza

En la primera práctica trabajé con Laura Antón Arias, Rodrigo Barrios Kartika y Gema Sánchez Jiménez. He mantenido a los cuatro en el organigrama para explicar cómo nos repartiríamos el trabajo si pusiéramos en marcha la empresa.

**He realizado la segunda práctica de forma individual**, desde el diseño y la programación de la web hasta el cálculo de costes, las pruebas y la documentación. En el apartado 9 explico en qué tareas he utilizado IA.

| Integrante | Cargo en la empresa | Motivo del reparto |
| --- | --- | --- |
| Laura Antón Arias | Dirección y operaciones (CEO y COO) | Coordinar las entregas exige saber quién se ocupa de cada fase. Laura organizaría el trabajo y comprobaría que en el expediente figurase la fecha de entrega del registro al laboratorio y quién lo entregó. |
| Rodrigo Barrios Kartika | Tecnología (CTO) | Rodrigo se ocuparía de programar y probar la verificación de las copias. Para evitar que aparezca el resultado de un archivo al seleccionar otro hace falta entender cómo funciona el código asíncrono. |
| Gema Sánchez Jiménez | Comunicación y finanzas (CMO y CFO) | He unido ambas áreas porque para explicar cuándo compensa cambiar de plan hay que conocer los costes y las necesidades del cliente. Gema prepararía las tarifas y contrastaría las fuentes del blog. |
| Marta Vilches Mateos | Producto y diseño de la interfaz (CPO y UX/UI) | Me interesaba cómo explicar una investigación a alguien sin conocimientos de informática forense. Me ocuparía de decidir qué datos mostrar primero y cómo distinguir una sospecha de un hecho probado. |

## 4. Tecnologías y decisiones técnicas

### HTML y CSS

Preparé las 17 páginas HTML con una plantilla local para que compartiesen la cabecera. Se pueden editar directamente y el contenido principal se puede leer con JavaScript desactivado. Para desplegar las preguntas frecuentes utilicé las etiquetas `details` y `summary` de HTML5.

En `css/estilos.css` definí los colores con variables y adapté la distribución al ancho de pantalla con CSS Grid y *media queries*. En el móvil, por ejemplo, las fichas del organigrama se colocan una debajo de otra sin alterar el orden de lectura. La tipografía DM Sans se guarda en el propio proyecto para poder usarla sin conexión.

### JavaScript

Los scripts se cargan con `defer`, de forma que el navegador termina de leer el HTML antes de ejecutarlos. He separado los datos de los casos del código que los muestra en pantalla para que la portada y la demo utilicen siempre los mismos registros.

| Archivo | Qué hace |
| --- | --- |
| `js/casos.js` | Guarda las dos copias, los sucesos, las fuentes y las conclusiones de cada expediente ficticio. |
| `js/expediente.js` | Actualiza la cronología y el informe al cambiar de caso o añadir una prueba. La dirección `?caso=correo&registro=correo` permite abrir la demo del correo con las dos fuentes seleccionadas. |
| `js/demo.js` | Comprueba la copia, muestra la cadena de custodia y prepara el informe para descargarlo. |
| `js/planes.js` | Recorre los planes de menor a mayor precio. Con `find` selecciona el primero que cubre tanto los usuarios como los casos abiertos. Si ninguno encaja, ofrece la opción de consultar una ampliación. |
| `js/contacto.js` | Comprueba que el plan recibido en la URL existe, valida los campos y lleva el cursor al primer error. El envío es simulado. |
| `js/preguntas.js` | Permite buscar sin tildes. Si se escribe «verificacion», también encuentra «verificación». |
| `js/menu.js` | Abre y cierra el menú del móvil y actualiza `aria-expanded` para indicar si está desplegado. |

### Cómo se comprueba una copia

`TextEncoder` convierte el texto del registro en bytes con codificación UTF-8. Después, `crypto.subtle.digest` calcula la huella SHA-256 de forma asíncrona. Cada byte del resultado se representa con dos dígitos hexadecimales. Si el navegador no dispone de Web Crypto, la demo avisa de que utiliza las huellas calculadas previamente para esas seis muestras.

¿Qué pasa si el usuario selecciona la copia B mientras el navegador sigue comprobando la A? Cada vez que cambia la selección, aumenta el valor de la variable `version`. Al acabar el cálculo, el programa compara ese valor con el que tenía al principio. Si son distintos, descarta el resultado. Así se evita que la respuesta de A aparezca en la ficha de B.

### Cómo se genera el informe

La nota del analista se muestra con `textContent` para que el navegador la interprete como texto. Se incluye en el informe descargado y queda fuera de la URL. Al cambiar de caso, elegir otra copia o reiniciar el ejercicio, la nota se borra.

Para generar el archivo de texto utilizo un `Blob` y creo una URL temporal que se libera una vez iniciada la descarga.

## 5. Selección de socios

Elegí cuatro empresas del sector para explicar qué parte del trabajo de un perito cubre cada una. Traza es una empresa ficticia y no mantiene acuerdos comerciales con ellas.

| Empresa | Por qué la elegí |
| --- | --- |
| [Exterro](https://www.exterro.com/) | Las herramientas de la familia FTK sirven de ejemplo para explicar cómo se obtiene una copia y qué datos conviene anotar sobre el proceso. |
| [Magnet Forensics](https://www.magnetforensics.com/) | Me interesaba cómo relacionar información de distintas fuentes sin perder de vista de qué dispositivo procede cada dato. Es el problema que plantea el caso del USB. |
| [OpenText](https://www.opentext.com/products/forensic) | Al examinar un dispositivo con una herramienta especializada, otro perito puede necesitar saber qué versión se utilizó y qué resultados se obtuvieron para repetir el análisis. |
| [Google Cloud y Mandiant](https://cloud.google.com/security/consulting/mandiant-incident-response-services) | Elegí esta referencia por el trabajo de respuesta a incidentes. En el expediente EV-024, el equipo de soporte entrega el registro al laboratorio y el analista puede consultar cuándo lo recibió. |

## 6. Organización y desarrollo de la práctica

Empecé por elegir un ejemplo de la memoria que pudiera explicarse en una página web. Con el caso del USB como punto de partida, dibujé el mapa de navegación y preparé la portada y la primera demo. Después desarrollé las fichas del equipo, el blog y el formulario de contacto.

Utilicé Git para conservar las distintas versiones del proyecto y redacté el Documento de Diseño Detallado en Markdown para poder revisar sus cambios junto con los del código. El historial de GitHub recoge tres etapas.

| Versión | Cambios principales |
| --- | --- |
| [Primera versión · edb19d0](https://github.com/mVilchesMateos/Traza/commit/edb19d0) | Estructura de la web, diseño y primera demo del USB. Tras verificar la copia, el usuario elegía entre tres posibles conclusiones. |
| [Rediseño · e1f6511](https://github.com/mVilchesMateos/Traza/commit/e1f6511) | Nueva portada, posibilidad de añadir y quitar pruebas, casos del correo y del enlace compartido, y calculadora de precios. |
| [Revisión de la documentación · fcf2f33](https://github.com/mVilchesMateos/Traza/commit/fcf2f33) | Actualización del README y de la guía de pruebas, enlace a mi perfil de GitHub y revisión del aviso legal para aclarar la autoría de la práctica. |

## 7. Problemas encontrados y pruebas

| Problema | Cómo lo resolví |
| --- | --- |
| Con el repositorio privado, mi plan gratuito de GitHub no me permitía activar Pages. | Hice público el repositorio y configuré la publicación desde la raíz de la rama `main`, donde está `index.html`. |
| La dirección de la web incluye `/Traza/` y las páginas de `public/` están un nivel por debajo de la portada. | Utilicé rutas relativas. Por ejemplo, la portada carga `css/estilos.css` y las páginas interiores, `../css/estilos.css`. |
| Al cambiar de copia podía quedar disponible el informe anterior. | Al seleccionar otra copia, la demo oculta el informe y desactiva la descarga hasta que se comprueba la nueva. |
| Las huellas SHA-256 se salían de la pantalla del móvil. | Permití que el texto continuase en la línea siguiente para que se pudiese leer el valor completo. |
| El mensaje del formulario podía dar a entender que se había enviado un correo. | Tanto el botón como el mensaje de confirmación aclaran que el envío es una simulación. |

Al publicar la web, el `git push` del tercer commit terminó correctamente, pero en GitHub Pages seguía apareciendo la primera portada. En GitHub Actions comprobé que la publicación estaba en cola y volví a ejecutar el proceso con el mismo commit.

### Comprobaciones realizadas

Las pruebas abarcaron las 17 páginas y sus 532 referencias internas, entre enlaces, imágenes y otros recursos. La web enlaza a nueve destinos externos. Las seis muestras coincidieron con sus respectivas huellas precalculadas. También se revisaron las dos cronologías de cada expediente y se probaron 1.616 combinaciones de la calculadora, de 1 a 16 personas y de 1 a 101 casos abiertos.

En la primera versión publicada, al verificar la copia A del USB y elegir la conclusión correcta, se habilitaba la descarga del informe. La siguiente tabla recoge las pruebas de la versión rediseñada en Chromium.

| Prueba | Resultado |
| --- | --- |
| Abrir la portada a 320, 390 y 920 píxeles de ancho, la demo a 360 y los planes a 320. | El contenido principal sigue visible. En las pantallas estrechas, la demo y los planes se muestran en una columna. |
| Añadir y quitar el registro de accesos al enlace desde la portada. | La vista previa de las 15:14 solo aparece al añadir el registro. La descarga queda sin confirmar. |
| Abrir el caso del correo desde la portada con las dos fuentes seleccionadas. | Al descartar A y comprobar B aparece el rechazo del mensaje sin tener que añadir otra vez el registro. |
| Escribir una nota y cambiar de expediente. | La nota se borra y hay que comprobar la copia del nuevo expediente. |
| Descargar un informe de cada caso y reiniciar el del USB. | Se inicia la descarga en los tres casos. Al reiniciar el del USB, se oculta el informe y vuelve a aparecer seleccionada la copia A. |
| Pasar de cinco a seis casos con un solo usuario y repetir la consulta con 16 usuarios. | La cuota pasa de 29 € a 89 €. Para 16 usuarios, la calculadora propone consultar una ampliación. |
| Abrir el formulario desde el plan Equipo. | El plan aparece seleccionado. El formulario avisa si faltan datos y simula el envío cuando son válidos. |
| Buscar «verificacion» en Ayuda. | Aparece la pregunta que contiene «verificación». |

## 8. Conclusiones

Lo que más me costó al trabajar sola fue darme cuenta de qué partes de la web se entendían sin que yo las explicase. Después de la investigación en grupo, daba por hecho que el lector sabría qué era la cadena de custodia. Al revisar la portada, me di cuenta de que había explicado ese concepto antes de contar para qué servía el programa.

Para mí, el cambio más útil fue permitir que el usuario quitase una prueba. Al retirar el registro de transferencias, la copia A sigue siendo válida, pero ya no hay forma de asegurar que alguien se llevó la lista de clientes. Entender por qué pasan las dos cosas a la vez era lo que quería conseguir con la demo.

En la parte técnica aprendí a controlar qué ocurre cuando un cálculo termina después de que el usuario haya cambiado de copia. También vi el coste de mantener una web estática. Es fácil abrirla sin conexión y revisar el código, pero cada cambio en el menú obliga a comprobar las 17 páginas.

Si continuase con el proyecto, pediría a una persona que empezase una investigación y a otra que la retomase utilizando únicamente la ficha. Anotaría en qué momento necesita pedir ayuda y qué dato le falta para poder seguir.

## 9. Fuentes y uso de inteligencia artificial

Para preparar la web partí de las indicaciones de la Práctica 2 y de la memoria que entregamos el 16 de noviembre de 2026, especialmente de los apartados 3.2 a 3.5. La marca, los tres expedientes y las cifras del modelo de negocio son ficticios.

He utilizado inteligencia artificial como apoyo en el diseño y la programación de la web, la creación de ilustraciones y la redacción y revisión de la documentación. La imagen del apartado sobre el origen de la empresa procede de la portada de nuestra memoria. Las ilustraciones de la huella, la memoria USB, el disco duro y los artículos del blog se generaron para esta práctica.

Las cuatro fichas del equipo utilizan avatares de personajes de *Tomb Raider* generados con IA. En cada ficha se identifica al personaje y el juego que se ha tomado como referencia. El enunciado general de la práctica pide fotografías reales de los integrantes.

### Referencias visuales de los personajes

- [Lara Croft, Tomb Raider (2013)](https://imgur.com/gallery/close-up-screenshot-taken-of-lara-crofts-face-on-pc-version-of-new-tomb-raider-on-max-settings-during-gameplay-gRyzxUT) y [Sam Nishimura](https://www.pinterest.com/pin/samantha-nishimura--582090320598363372/).
- [Ana, Rise of the Tomb Raider](https://tenor.com/view/ana-croft-tomb-raider-rise-of-the-tomb-raider-i-love-her-gif-12252931140344976305).
- [Jonah Maiava, Shadow of the Tomb Raider](https://www.mobygames.com/game/112862/shadow-of-the-tomb-raider/screenshots/windows/1117455/).

### Documentación técnica y licencias

- [NIST SP 800-86, técnicas forenses y respuesta a incidentes](https://csrc.nist.gov/pubs/sp/800/86/final).
- [NIST IR 8354, Digital Investigation Techniques](https://www.nist.gov/publications/digital-investigation-techniques-nist-scientific-foundation-review).
- [MDN, SubtleCrypto.digest](https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest).
- [AEPD, principios de protección de datos](https://www.aepd.es/derechos-y-deberes/cumple-tus-deberes/principios).
- [GitHub, configuración del origen de publicación](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
- [Licencia de DM Sans](fonts/OFL.txt) y [licencia del código](LICENSE).
