[README.md](https://github.com/user-attachments/files/36174551/README.md)
# Regalo Interactivo de Graduación Universitaria · Rocío 🎓✨

Un proyecto web en **HTML, CSS y JavaScript puro**, pensado para publicarse en **GitHub Pages** y celebrarle a **Rocío** su graduación universitaria con animaciones, música suave e interactividad.

## Qué incluye esta experiencia
1. **Pergamino de graduación interactivo** con cinta roja, sello dorado, birrete animado, confeti y melodía ambiental generada con Web Audio API (sin archivos MP3 externos).
2. **Tu historia universitaria**: tarjetas interactivas con efecto 3D y soporte táctil (*swipe*) en celular.
3. **Cuadro de honor (medallas)**: minijuego donde cada medalla dorada desbloquea un reconocimiento personalizado para Rocío.
4. **Certificado de orgullo + carta de felicitación** con efecto de escritura suave.
5. **Gran final · ¡Lanza el birrete al cielo!**: botón interactivo para lanzar birretes con contador, lluvia de confeti dorado, fuegos artificiales al tocar la pantalla y un espacio para que Rocío escriba una meta de su nueva etapa profesional.

---

## Cómo personalizarlo en 2 minutos
Abre `js/config.js` con cualquier editor de texto y ajusta:
- `graduateName`: ya viene configurado como `"Rocío"`.
- `senderName`: tu nombre o apodo.
- `careerLine` y `universityLine`: puedes añadir el nombre exacto de su carrera y universidad si lo deseas.
- `milestones`, `medals` y `letterParagraphs`: los textos de sus etapas, medallas y carta (si quieres incluir fotos reales en las tarjetas, colócalas en una carpeta `assets/` y escribe `"./assets/foto.jpg"` en el campo `image`).

---

## Cómo publicarlo en GitHub Pages
1. Descomprime `graduacion-rocio-2026.zip`.
2. Crea un repositorio público en GitHub (por ejemplo: `graduacion-rocio`).
3. Sube todos los archivos (`index.html`, `css/`, `js/`, `README.md`) a la raíz de la rama `main`.
4. Entra a **Settings → Pages**, elige **Deploy from a branch**, selecciona `main` y `/ (root)` y guarda.
5. En 1 o 2 minutos tendrás tu enlace listo (`https://tu-usuario.github.io/graduacion-rocio/`) para enviárselo a Rocío.
