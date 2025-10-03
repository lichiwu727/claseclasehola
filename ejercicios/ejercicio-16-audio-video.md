# Ejercicio 16: Contenido de Audio y Video en HTML

## Objetivo

El objetivo de este ejercicio es aprender a implementar y configurar las etiquetas `<audio>` y `<video>` en HTML5, aplicando buenas prácticas para la inclusión de contenido multimedia accesible y compatible con diferentes navegadores.

## 🎯 Conceptos a evalúar:

   - Uso correcto de la etiqueta `<audio>` con sus atributos.
   - Uso correcto de la etiqueta `<video>` con sus atributos.
   - Implementación de controles multimedia.
   - Múltiples formatos de archivo para compatibilidad cross-browser.
   - Accesibilidad en contenido multimedia.
   - Contenido de respaldo (fallback) para navegadores no compatibles.
   - Buenas prácticas en organización de archivos multimedia.

### Documentación
[Material didáctico.](https://webtecnodidacticahoy.web.app/html/Multimedia_e_insercion/contenido_de_audio_y_video.html)

## Instrucciones

1. Este ejercicio se creará dentro de la carpeta `docs/ejercicio-16`.

2. Crear las siguientes carpetas para organizar los archivos multimedia:
   - `media/audio` dentro de `docs/ejercicio-16/` para los archivos de audio.
   - `media/video` dentro de `docs/ejercicio-16/` para los archivos de video.

3. Crear un archivo `multimedia.html` ubicado en la carpeta `docs/ejercicio-16`.

4. Agregar los siguientes elementos a tu documento HTML:
   - Un encabezado principal de nivel uno "Centro Multimedia".
   - Una sección para audio con encabezado nivel dos "Contenido de Audio".
   - Una sección para video con encabezado nivel dos "Contenido de Video".

5. **Requisitos para el elemento `<audio>`**:
   - Debe incluir el atributo `controls` para mostrar controles.
   - Debe tener al menos **dos fuentes diferentes** usando `<source>`:
     - Una fuente en formato MP3: `media/audio/sample-audio.mp3`
     - Una fuente en formato OGG: `media/audio/sample-audio.ogg`
   - Debe incluir texto de respaldo para navegadores no compatibles.
   - Configurar `preload="metadata"` para optimizar la carga.

6. **Requisitos para el elemento `<video>`**:
   - Debe incluir el atributo `controls` para mostrar controles.
   - Debe tener dimensiones específicas: `width="400"` y `height="300"`.
   - Debe tener al menos **dos fuentes diferentes** usando `<source>`:
     - Una fuente en formato MP4: `media/video/sample-video.mp4`
     - Una fuente en formato WebM: `media/video/sample-video.webm`
   - Debe incluir un atributo `poster` con una imagen: `media/video/poster.jpg`.
   - Debe incluir texto de respaldo para navegadores no compatibles.
   - Configurar `preload="none"` para optimizar la carga inicial.

7. **Estructura de carpetas esperada**:
   ```
   docs/ejercicio-16/
   ├── multimedia.html
   ├── media/
   │   ├── audio/
   │   │   ├── sample-audio.mp3
   │   │   └── sample-audio.ogg
   │   └── video/
   │       ├── sample-video.mp4
   │       ├── sample-video.webm
   │       └── poster.jpg
   ```

8. **Elementos adicionales requeridos**:
   - Agregar párrafos descriptivos explicando cada tipo de contenido multimedia.
   - Incluir un elemento `<audio>` adicional con atributo `loop`.
   - Incluir un elemento `<video>` adicional con atributo `autoplay` y `muted`.

9. **Buenas prácticas a aplicar**:
   - Usar nombres de archivo descriptivos y sin espacios.
   - Organizar archivos multimedia en carpetas específicas por tipo.
   - Siempre incluir múltiples formatos para compatibilidad.
   - Proporcionar contenido de respaldo (fallback text).
   - Usar preload adecuado según el contexto.
   - Considerar la accesibilidad y experiencia de usuario.

10. Guarda tus cambios y asegúrate de que la estructura HTML sea válida.

## Entrega  

Una vez que hayas completado el ejercicio ejecuta:
```bash
npm test tests/ejercicio/16-audio-video.test.js
```

Si pasa todos los tests, haz commit de tus cambios y súbelos a tu repositorio de GitHub. Asegúrate de probar tu página HTML en un navegador web para verificar que la estructura multimedia sea correcta.

## Conceptos clave

- **Etiqueta `<audio>`**: Elemento HTML5 para insertar contenido de audio
- **Etiqueta `<video>`**: Elemento HTML5 para insertar contenido de video
- **Elemento `<source>`**: Define múltiples fuentes multimedia para compatibilidad
- **Atributo `controls`**: Muestra controles de reproducción al usuario
- **Atributo `preload`**: Controla cuánto contenido se precarga
- **Contenido de respaldo**: Texto mostrado cuando el elemento no es compatible
- **Compatibilidad cross-browser**: Uso de múltiples formatos de archivo
- **Poster**: Imagen mostrada antes de reproducir un video
- **Autoplay**: Reproducción automática (usar con `muted` por políticas del navegador)

¡Buena suerte y diviértete programando!
