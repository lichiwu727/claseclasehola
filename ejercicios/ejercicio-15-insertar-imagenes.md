# Ejercicio 15: Insertar imágenes con atributos completos

## Objetivo

El objetivo de este ejercicio es aprender a insertar imágenes en HTML utilizando todos los atributos esenciales para una correcta implementación web, incluyendo accesibilidad y estructura semántica con elementos `figure` y `figcaption`.

## 🎯 Conceptos a evalúar:

   - Estructura semántica HTML básica.
   - Inserción de imágenes con atributos completos.
   - Uso de elementos semánticos `figure` y `figcaption`.
   - Atributos de imagen: alt, width, height, title.
   - Buenas prácticas en accesibilidad web.
   - Organización y estructura de archivos multimedia.

### Documentación
[Material didáctico sobre imágenes en HTML]h(ttps://webtecnodidacticahoy.web.app/html/Multimedia/imagenes.html)

## Instrucciones

1. Este ejercicio se creará dentro de la carpeta `docs/ejercicio-15`.

2. Crear la estructura de carpetas necesaria:
   ```
   docs/ejercicio-15/
   ├── index.html
   ├── galeria.html
   └── images/
       ├── imagen1.jpg
       ├── imagen2.png
       ├── imagen3.gif
       ├── imagen4.webp
       ├── imagen5.svg
       └── imagen6.jpg
   ```

3. **Crear `index.html`** con estructura semántica básica:
   - Estructura HTML5 completa (DOCTYPE, html, head, body)
   - Título descriptivo en el elemento `title`
   - Encabezado principal (h1) 
   - Al menos un párrafo descriptivo
   - Navegación o enlace a `galeria.html`

4. **Crear `galeria.html`** que contenga:
   - Estructura HTML5 completa
   - Título descriptivo
   - Encabezado principal "Galería de Imágenes"
   - **Exactamente 6 imágenes**, cada una dentro de un elemento `figure`
   - Cada `figure` debe contener:
     - Un elemento `img` con todos los atributos requeridos
     - Un elemento `figcaption` con descripción de la imagen
   - **Enlace de navegación de regreso a `index.html`**

5. **Requisitos para cada imagen**:
   - **Atributo `alt`**: Texto alternativo descriptivo y significativo
   - **Atributo `width`**: Ancho de la imagen en píxeles
   - **Atributo `height`**: Alto de la imagen en píxeles  
   - **Atributo `title`**: Título que aparece como tooltip al hacer hover
   - **Ruta relativa**: Usar `images/nombre-archivo.ext`

6. **Estructura semántica requerida para cada imagen**:
 ![Uso figure](images/figure.png)

7. **Extensiones de archivo permitidas**:
   - `.jpg` o `.jpeg`
   - `.png`
   - `.gif`
   - `.webp`
   - `.svg`

8. **Buenas prácticas a aplicar**:
   - Nombres de archivo descriptivos sin espacios (usar guiones o guiones bajos)
   - Textos alternativos significativos y únicos para cada imagen
   - Dimensiones apropiadas para web
   - Estructura semántica correcta
   - Código HTML válido y bien formateado
   - **Navegación funcional entre ambos archivos HTML**

9. **Requisitos de navegación**:
   - El archivo `index.html` debe contener un enlace que dirija a `galeria.html`
   - El archivo `galeria.html` debe contener un enlace de regreso a `index.html`
   - Los enlaces deben usar rutas relativas correctas
   - Los enlaces deben tener texto descriptivo y significativo

## Entrega  

Una vez que hayas completado el ejercicio ejecuta:
```bash
npm test tests/ejercicio/15-insertar-imagenes.test.js
```

Si pasa todos los tests, haz commit de tus cambios y súbelos a tu repositorio de GitHub. Asegúrate de probar tus páginas HTML en un navegador web para verificar que todas las imágenes se muestren correctamente y que los atributos funcionen como esperado.

## Conceptos clave

- **Elemento `figure`**: Contenedor semántico para contenido multimedia
- **Elemento `figcaption`**: Leyenda o descripción para el contenido de `figure`
- **Atributo `alt`**: Texto alternativo esencial para accesibilidad
- **Atributos `width` y `height`**: Dimensiones que ayudan a evitar el salto de layout
- **Atributo `title`**: Información adicional mostrada como tooltip
- **Estructura semántica**: HTML que tiene significado y contexto
- **Navegación web**: Enlaces entre páginas para mejorar la experiencia del usuario
- **Rutas relativas**: Enlaces que funcionan independientemente de la ubicación del sitio web

¡Buena suerte y diviértete creando tu galería de imágenes!
