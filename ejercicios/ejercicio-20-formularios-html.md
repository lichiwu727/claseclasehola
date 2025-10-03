# Ejercicio 20: Formularios HTML completos

## Objetivo
El objetivo de este ejercicio es crear una página HTML que demuestre el uso completo de elementos de formulario HTML. Aprenderás cómo estructurar formularios con diferentes tipos de campos de entrada, botones, áreas de texto y elementos de selección de manera correcta y semánticamente apropiada.

## Instrucciones

1. Crear la carpeta `docs/ejercicio-20` si no existe.
2. Crear un archivo `formulario.html` ubicado en la carpeta `docs/ejercicio-20`.
3. El archivo debe contener la estructura HTML básica completa:
   - Declaración DOCTYPE HTML5
   - Elemento html principal con atributo `lang="es"`
   - Elemento head con:
     - Meta charset UTF-8
     - Meta viewport para responsividad
     - Título de la página: "Formulario de Registro de Usuario"
   - Elemento body
4. Dentro del body, agrega los siguientes elementos:
   - Un encabezado principal de nivel uno con el texto "Formulario de Registro"
   - Un formulario (`<form>`) con los atributos `action="#"` y `method="post"` que incluya:
     
     **Información Personal:**
     - Campo de texto para "Nombre" (input type="text", name="nombre", required)
     - Campo de texto para "Apellidos" (input type="text", name="apellidos", required)
     - Campo de email para "Correo Electrónico" (input type="email", name="email", required)
     - Campo de teléfono para "Teléfono" (input type="tel", name="telefono")
     
     **Información de Cuenta:**
     - Campo de contraseña para "Contraseña" (input type="password", name="password", required)
     - Campo de fecha para "Fecha de Nacimiento" (input type="date", name="fechaNacimiento")
     - Selector de género usando radio buttons:
       - Masculino (value="masculino")
       - Femenino (value="femenino")
       - Otro (value="otro")
     
     **Preferencias:**
     - Lista desplegable (select) para "País" con name="pais" que incluya al menos:
       - España
       - México
       - Argentina
       - Colombia
       - Chile
     - Checkboxes para "Intereses" (name="intereses[]") con opciones:
       - Tecnología
       - Deportes
       - Arte
       - Música
       - Viajes
     
     **Información Adicional:**
     - Área de texto (textarea) para "Comentarios adicionales" con name="comentarios", rows="4" y cols="50"
     - Campo de archivo (input type="file") para "Subir foto de perfil" con name="foto"
     - Campo de rango (input type="range") para "Nivel de experiencia" con name="experiencia", min="1", max="10"
     
     **Términos y Envío:**
     - Checkbox para "Acepto los términos y condiciones" (name="terminos", required)
     - Botón de envío (input type="submit") con value="Registrarse"
     - Botón de reinicio (input type="reset") con value="Limpiar formulario"

5. Todos los campos de entrada deben tener sus respectivas etiquetas (`<label>`) correctamente asociadas usando el atributo `for`.
6. Agrupa los campos relacionados usando elementos `<fieldset>` con sus respectivos `<legend>`:
   - "Información Personal"
   - "Información de Cuenta"  
   - "Preferencias"
   - "Información Adicional"
7. Guarda tus cambios.

## Entrega

Una vez que hayas completado el ejercicio ejecuta:
```bash
npm test ejercicio/20
```
Si pasa todos los test, haz commit de tus cambios y súbelos a tu repositorio de GitHub. Asegúrate de probar tu formulario HTML en un navegador web para verificar que todos los elementos se muestren y funcionen correctamente.

¡Buena suerte y diviértete programando!
