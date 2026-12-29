# Traza · Guía de entrega individual

**Marta Vilches Mateos · Práctica 2 · Fundamentos de la Ingeniería Informática**

[Repositorio](https://github.com/mVilchesMateos/Traza) · [Documento de diseño](../README.md) · [Mapa de navegación](mapa.svg)

## 1. Autoría, equipo y perfiles

La entrega de la web es individual. El organigrama y las páginas de la startup mantienen los cuatro perfiles de la propuesta empresarial basada en la memoria del Grupo 2. El historial de la práctica recoge las aportaciones reales al repositorio.

El [organigrama](../public/equipo.html) da acceso a las fichas de [Laura](../public/laura.html), [Rodrigo](../public/rodrigo.html), [Gema](../public/gema.html) y [Marta](../public/marta.html). En esta primera versión, las iniciales reservan el espacio de cada fotografía. Revisar los datos de las fichas, las imágenes y los enlaces personales antes de publicar la versión de entrega.

## 2. Repositorio y publicación

- Comprobar en la configuración del repositorio que `hectormolgar` tiene acceso. Si su invitación aparece pendiente, dejar constancia del estado real.
- Registrar y subir las mejoras a medida que se desarrollen. El enunciado pide al menos tres contribuciones diferenciadas por integrante a lo largo del proyecto.
- Revisar la fecha de cierre de Canvas. El enunciado prohíbe hacer cambios en el repositorio fuera de plazo.
- Con la web lista para publicar, configurar GitHub Pages desde la rama `main` y la carpeta `/(root)`. El archivo `index.html` debe estar en la raíz.
- Verificar la visibilidad pública que pide la práctica. Abrir la web y el repositorio en una ventana sin sesión iniciada y actualizar el README con la URL real de Pages.

## 3. Comprobaciones antes de entregar

1. Probar los enlaces de navegación, el regreso al inicio desde el logotipo, las cuatro fichas, el blog y los enlaces externos en móvil y ordenador.
2. En la demo del USB, verificar una copia distinta de la referencia y comprobar que el formulario de conclusiones permanece desactivado.
3. Elegir la copia que coincide, revisar las opciones y descargar el informe. Al cambiar de muestra, comprobar que el ejercicio se reinicia.
4. Abrir la consulta de un plan de producto y revisar la validación del formulario de contacto.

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

**¿Qué demuestra el caso EV-024?** El portátil registró la conexión de una memoria USB y la apertura de la carpeta de clientes. Para determinar si se copió algún archivo hace falta otra prueba, como un registro de transferencias.

**¿Por qué hay dos cronologías?** Los eventos de actividad indican lo que registró el portátil entre las 08:40 y las 08:51 UTC. Las entradas a partir de las 09:12 explican qué hizo el equipo con el registro una vez recogido.

**¿Por qué cambia el resultado si solo varía un minuto?** Los textos que convierten las muestras en bytes son distintos. Web Crypto calcula una huella diferente para las dos cadenas. Compararla exige una referencia de confianza. Aquí esa referencia viaja en el código porque se trata de un ejercicio cerrado.

**¿Por qué se desactiva el informe al cambiar de copia?** Se ha seleccionado otra muestra. La verificación anterior y la respuesta elegida dejan de ser válidas. Si un cálculo aún estaba en marcha, la versión de la selección impide que su resultado se aplique a la copia nueva.

**¿Cómo se conserva el plan elegido sin una base de datos?** El enlace añade un parámetro como `?plan=Equipo`. Contacto lo lee con `URLSearchParams` y solo selecciona valores admitidos. Los textos escritos por el usuario no pasan a la URL.

**¿Qué limitación tiene la propuesta?** Esta web enseña el proceso con datos ficticios. En una aplicación operativa harían falta controles para que una misma persona no pudiera modificar la evidencia y la referencia sin dejar rastro. La revisión de los resultados seguiría correspondiendo a profesionales.
