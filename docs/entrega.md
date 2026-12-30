# Traza · Guía de entrega individual

**Marta Vilches Mateos · Práctica 2 · Fundamentos de la Ingeniería Informática**

[Web pública](https://mvilchesmateos.github.io/Traza/) · [Repositorio](https://github.com/mVilchesMateos/Traza) · [Documento de diseño](../README.md) · [Mapa de navegación](mapa.svg)

## 1. Autoría, equipo y perfiles

La entrega de la web es individual. El organigrama y las páginas de la startup mantienen los cuatro perfiles de la propuesta empresarial basada en la memoria del Grupo 2. El historial de la práctica recoge las aportaciones reales al repositorio.

| Perfil de la empresa | Ficha | Imagen compartida con el organigrama |
| --- | --- | --- |
| Laura Antón Arias | [Laura](https://mvilchesmateos.github.io/Traza/public/laura.html) | `images/equipo/laura.webp` |
| Rodrigo Barrios Kartika | [Rodrigo](https://mvilchesmateos.github.io/Traza/public/rodrigo.html) | `images/equipo/rodrigo.webp` |
| Gema Sánchez Jiménez | [Gema](https://mvilchesmateos.github.io/Traza/public/gema.html) | `images/equipo/gema.webp` |
| Marta Vilches Mateos | [Marta](https://mvilchesmateos.github.io/Traza/public/marta.html) | `images/equipo/marta.webp` |

Los retratos de la maqueta son avatares provisionales. El enunciado pide fotografías reales en la versión de entrega. Antes de publicar datos de otras personas, confirmar qué información y fotografías pueden mostrarse en la modalidad individual. Revisar también los enlaces personales y actualizar las referencias a los avatares y sus textos alternativos si se sustituyen las imágenes.

## 2. Repositorio y publicación

- Comprobar en la configuración del repositorio que `hectormolgar` tiene acceso. Si su invitación aparece pendiente, dejar constancia del estado real.
- Registrar y subir las mejoras a medida que se desarrollen. El enunciado pide al menos tres contribuciones diferenciadas por integrante a lo largo del proyecto.
- Revisar la fecha de cierre de Canvas. El enunciado prohíbe hacer cambios en el repositorio fuera de plazo.
- Conservar el archivo `index.html` en la raíz. La web se publica desde la rama `main` y la carpeta `/(root)`.
- Después de cada actualización, comprobar la web y el repositorio en una ventana sin sesión iniciada. La nueva portada se reconoce por el título «Software para investigar fugas de datos».

## 3. Pruebas sobre la web publicada

La siguiente lista sirve para comprobar el despliegue en un navegador sin sesión de GitHub. Cada fila indica qué resultado se espera.

| Página | Acción | Resultado esperado |
| --- | --- | --- |
| [Inicio](https://mvilchesmateos.github.io/Traza/) | Abrir la portada y añadir «Transferencias USB». | Aparece la copia de las 08:45 en la cronología y en el extracto del informe. Al retirar esa fuente, ambos vuelven a mostrar que falta una prueba. |
| [Correo](https://mvilchesmateos.github.io/Traza/public/demo.html?caso=correo) | Verificar A, probar B y añadir el registro de entrega. | Traza descarta A. Con B y el segundo registro se identifica el rechazo de M-84 a las 11:24. |
| [Enlace](https://mvilchesmateos.github.io/Traza/public/demo.html?caso=nube) | Verificar A, añadir el registro de accesos y descargar el informe. | El texto indica que la vista previa de las 15:14 no permite confirmar una descarga. |
| [Planes](https://mvilchesmateos.github.io/Traza/public/producto.html#planes) | Introducir una persona y pasar de cinco a seis casos. Abrir la consulta del plan Equipo. | La cuota cambia de 29 a 89 euros. El formulario recoge el plan y avisa si faltan datos. |
| [Equipo](https://mvilchesmateos.github.io/Traza/public/equipo.html) | Entrar en la ficha de Marta, abrir su enlace profesional y volver al organigrama. | El enlace lleva a la cuenta mVilchesMateos. El organigrama conserva sus cuatro perfiles. |

Repetir la navegación desde un teléfono y desde el ordenador con el teclado. Comprobar el foco, el regreso al inicio desde el logotipo, las fichas, el blog y los enlaces externos. Anotar en la documentación cualquier incidencia observada y cómo se resolvió.

## 4. Archivos para Canvas

Desde la raíz del proyecto, comprobar que la rama principal está al día, que todos los cambios están confirmados y que las mejoras se han subido al repositorio.

```bash
git status
git log --oneline --decorate -10
git shortlog -sne HEAD
```

Con la versión definitiva en la rama principal, exportar el historial y crear el ZIP de entrega. Si ya hay archivos con esos nombres, guardar una copia anterior si se quiere conservar.

```bash
git log --date=iso-strict --pretty=fuller --output=git-log.txt
git archive --format=zip --add-file=git-log.txt --output=../Traza-entrega.zip HEAD
```

El ZIP se crea un nivel por encima de la carpeta de trabajo. Incluye la web, el README, el mapa y el historial de esta práctica. Para Canvas se necesitan también el enlace público de Pages, la dirección del repositorio, el historial y la confirmación del acceso del profesor.

[Entrega en Canvas](https://ufv-es.instructure.com/courses/74128/assignments/634306) · [Configuración de GitHub Pages](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 5. Para preparar la defensa

**¿Qué vende Traza?** Una suscripción a un programa que ayuda al perito a contrastar los registros de una posible fuga de datos y a explicar sus conclusiones al cliente.

**¿Qué hace Traza?** Una empresa quiere saber si alguien se llevó su lista de clientes. El perito cuenta con dos registros. El primero indica que se abrió una carpeta. El segundo documenta una copia al USB. Traza ayuda a verificar el archivo de trabajo y ordenar las anotaciones. El perito puede explicar por qué la copia está confirmada y por qué todavía desconoce quién la hizo. En la [guía del producto](https://mvilchesmateos.github.io/Traza/public/producto.html#como-funciona) se ve cómo llega a esa conclusión. La web utiliza ejemplos preparados. El análisis automático de registros reales queda fuera del prototipo.

**¿Cómo se puede enseñar el producto en un minuto?** Elige Correo externo en la portada. Muestra que el contrato aparece en Enviados. Añade el registro de entrega y localiza el rechazo de las 11:24. Abre el caso completo, verifica B y señala qué registro respalda cada hecho. Para terminar, muestra el caso del enlace. Allí la segunda prueba deja la pregunta abierta.

**¿Por qué hay dos cronologías?** Los eventos de actividad indican lo que registró el portátil entre las 08:40 y las 08:51 UTC. Las entradas a partir de las 09:12 explican qué hizo el equipo con el registro una vez recogido.

**¿Por qué cambia el resultado si solo varía la hora?** Al convertir los textos de las muestras en bytes se obtienen secuencias distintas. Web Crypto calcula una huella diferente para las dos cadenas. Compararla exige una referencia de confianza. Aquí esa referencia viaja en el código porque se trata de un ejercicio cerrado.

**¿Por qué desaparece el informe al cambiar de copia?** El resultado anterior corresponde al archivo que dejamos de consultar. Cada selección tiene un número de versión para evitar que un cálculo en curso se aplique a la copia nueva.

**¿Qué aporta el registro de transferencias?** Permite documentar qué archivo se copió, el destino y la hora. Los datos del ejemplo no identifican al autor.

**¿Cómo se conserva el plan elegido sin una base de datos?** El enlace añade un parámetro como `?plan=Equipo`. Contacto lo lee con `URLSearchParams` y solo selecciona valores admitidos. Los textos escritos por el usuario no pasan a la URL.

**¿Qué limitación tiene la propuesta?** Esta web enseña el proceso con datos ficticios. En una aplicación operativa harían falta controles para que una misma persona no pudiera modificar la evidencia y la referencia sin dejar rastro. La revisión de los resultados seguiría correspondiendo a profesionales.
