# Traza · Guía de entrega individual

**Marta Vilches Mateos · Práctica 2 · Fundamentos de la Ingeniería Informática**

[Repositorio](https://github.com/mVilchesMateos/Traza) · [Documento de diseño](../README.md) · [Mapa de navegación](mapa.svg)

## 1. Autoría, equipo y perfiles

La entrega de la web es individual. El organigrama y las páginas de la startup mantienen los cuatro perfiles de la propuesta empresarial basada en la memoria del Grupo 2. El historial de la práctica recoge las aportaciones reales al repositorio.

| Perfil de la empresa | Ficha | Imagen compartida con el organigrama |
| --- | --- | --- |
| Laura Antón Arias | [Laura](../public/laura.html) | `images/equipo/laura.webp` |
| Rodrigo Barrios Kartika | [Rodrigo](../public/rodrigo.html) | `images/equipo/rodrigo.webp` |
| Gema Sánchez Jiménez | [Gema](../public/gema.html) | `images/equipo/gema.webp` |
| Marta Vilches Mateos | [Marta](../public/marta.html) | `images/equipo/marta.webp` |

Los retratos de la maqueta son avatares provisionales. El enunciado pide fotografías reales en la versión de entrega. Antes de publicar datos de otras personas, confirmar qué información y fotografías pueden mostrarse en la modalidad individual. Revisar también los enlaces personales y actualizar las referencias a los avatares y sus textos alternativos si se sustituyen las imágenes.

## 2. Repositorio y publicación

- Comprobar en la configuración del repositorio que `hectormolgar` tiene acceso. Si su invitación aparece pendiente, dejar constancia del estado real.
- Registrar y subir las mejoras a medida que se desarrollen. El enunciado pide al menos tres contribuciones diferenciadas por integrante a lo largo del proyecto.
- Revisar la fecha de cierre de Canvas. El enunciado prohíbe hacer cambios en el repositorio fuera de plazo.
- Con la web lista para publicar, configurar GitHub Pages desde la rama `main` y la carpeta `/(root)`. El archivo `index.html` debe estar en la raíz.
- Verificar la visibilidad pública que pide la práctica. Abrir la web y el repositorio en una ventana sin sesión iniciada y actualizar el README con la URL real de Pages.

## 3. Comprobaciones antes de entregar

1. Probar los enlaces de navegación, el regreso al inicio desde el logotipo, las cuatro fichas, el blog y los enlaces externos en móvil y ordenador.
2. En la demo del USB, verificar B y después A. Añadir y quitar el registro de transferencias para observar cómo cambia la conclusión. En el correo la copia que coincide es B y en la nube es A.
3. Descargar un informe de una fuente y otro de dos. Revisar la nota del analista y comprobar que el reinicio la borra.
4. En Producto, consultar el plan Equipo. Comprobar que el formulario recoge el plan, rechaza datos inválidos y confirma la simulación sin enviar nada.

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

**¿Qué hace Traza?** Una empresa quiere saber si alguien se llevó su lista de clientes. El perito cuenta con dos registros. El primero indica que se abrió una carpeta. El segundo documenta una copia al USB. Traza ayuda a verificar el archivo de trabajo y ordenar las anotaciones. El perito puede explicar por qué la copia está confirmada y por qué todavía desconoce quién la hizo. En la [guía del producto](../public/producto.html#como-funciona) se ve cómo llega a esa conclusión. La web utiliza ejemplos preparados. El análisis automático de registros reales queda fuera del prototipo.

**¿Cómo se puede enseñar el producto en un minuto?** Elige Correo externo en la portada. Muestra que el contrato aparece en Enviados. Añade el registro de entrega y localiza el rechazo de las 11:24. Abre el caso completo, verifica B y señala qué registro respalda cada hecho. Para terminar, muestra el caso del enlace. Allí la segunda prueba deja la pregunta abierta.

**¿Por qué hay dos cronologías?** Los eventos de actividad indican lo que registró el portátil entre las 08:40 y las 08:51 UTC. Las entradas a partir de las 09:12 explican qué hizo el equipo con el registro una vez recogido.

**¿Por qué cambia el resultado si solo varía la hora?** Al convertir los textos de las muestras en bytes se obtienen secuencias distintas. Web Crypto calcula una huella diferente para las dos cadenas. Compararla exige una referencia de confianza. Aquí esa referencia viaja en el código porque se trata de un ejercicio cerrado.

**¿Por qué desaparece el informe al cambiar de copia?** El resultado anterior corresponde al archivo que dejamos de consultar. Cada selección tiene un número de versión para evitar que un cálculo en curso se aplique a la copia nueva.

**¿Qué aporta el registro de transferencias?** Permite documentar qué archivo se copió, el destino y la hora. Los datos del ejemplo no identifican al autor.

**¿Cómo se conserva el plan elegido sin una base de datos?** El enlace añade un parámetro como `?plan=Equipo`. Contacto lo lee con `URLSearchParams` y solo selecciona valores admitidos. Los textos escritos por el usuario no pasan a la URL.

**¿Qué limitación tiene la propuesta?** Esta web enseña el proceso con datos ficticios. En una aplicación operativa harían falta controles para que una misma persona no pudiera modificar la evidencia y la referencia sin dejar rastro. La revisión de los resultados seguiría correspondiendo a profesionales.
