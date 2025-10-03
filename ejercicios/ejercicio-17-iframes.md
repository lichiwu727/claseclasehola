# Ejercicio 17: Uso de Iframes en HTML

## Objetivo

El objetivo de este ejercicio es aprender a utilizar iframes (inline frames) en HTML para incrustar contenido externo dentro de una página web de manera segura y eficiente.

## 🎯 Conceptos a evalúar:

- Sintaxis básica de iframes
- Atributos importantes: src, width, height, title
- Buenas prácticas de seguridad
- Responsividad con iframes
- Accesibilidad en iframes

### Documentación
[Material didáctico sobre iframes](https://webtecnodidacticahoy.web.app/html/Multimedia_e_insercion/iframes_en_detalle.html)

## Instrucciones

1. Este ejercicio se creará dentro de la carpeta `docs/ejercicio-1`.

2. Crear un archivo `iframes.html` ubicado en la carpeta `docs/ejercicio-1`.

3. Agregar los siguientes elementos a tu documento HTML:
   - Un encabezado principal de nivel uno "Demostración de Iframes".
   - Un párrafo descriptivo explicando qué son los iframes y su uso.
   
4. **Implementar los siguientes iframes**:
   - Un iframe que muestre un mapa de Google Maps (puede usar una dirección de ejemplo)
   - Un iframe que muestre un video de YouTube (puede usar un video educativo)
   - Un iframe que muestre una página web externa (como Wikipedia o una página educativa)

5. **Requisitos técnicos para los iframes**:
   - Todos los iframes deben tener el atributo `title` con descripción apropiada para accesibilidad
   - Establecer dimensiones apropiadas con `width` y `height`
   - Usar el atributo `loading="lazy"` para optimización de rendimiento
   - Incluir el atributo `allowfullscreen` donde sea apropiado
   - Usar `sandbox` cuando sea necesario para seguridad

6. **Estructura HTML esperada**:

![Iframe](iframe.png)

7. **Buenas prácticas a aplicar**:
   - Usar URLs seguras (HTTPS) cuando sea posible
   - Proporcionar texto alternativo o fallback
   - Establecer dimensiones apropiadas
   - Considerar la responsividad
   - Incluir atributos de seguridad apropiados

8. **Ejemplos de URLs para usar**:
   - Google Maps: `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976...`
   - YouTube: `https://www.youtube.com/embed/iFToyCXIktE?si=jqYtMwwI6d4OM-xI`
   - Wikipedia: `https://es.wikipedia.org/wiki/HTML`

9. Guarda tus cambios y asegúrate de que los iframes se muestren correctamente.

## Entrega

Una vez que hayas completado el ejercicio ejecuta:
```bash
npm test tests/ejercicio/17-iframes.test.js
```

Si pasa todos los tests, haz commit de tus cambios y súbelos a tu repositorio de GitHub. Asegúrate de probar tu página HTML en un navegador web para verificar que todos los iframes se muestren correctamente.

## Conceptos clave

- **Iframe**: Elemento HTML que permite incrustar otra página web dentro de la página actual
- **Atributo src**: Especifica la URL del contenido a mostrar en el iframe
- **Atributo title**: Proporciona una descripción accesible del contenido del iframe
- **Atributo sandbox**: Proporciona restricciones de seguridad al contenido del iframe
- **Loading lazy**: Carga el iframe solo cuando sea necesario para mejorar el rendimiento
- **Allowfullscreen**: Permite que el contenido del iframe use el modo de pantalla completa

## Consideraciones de seguridad

- Siempre usa URLs de confianza
- Considera el uso del atributo `sandbox` para restringir funcionalidades
- Evita incrustar contenido de fuentes no seguras
- Ten cuidado con el clickjacking y otros ataques de seguridad

¡Buena suerte y diviértete programando!
