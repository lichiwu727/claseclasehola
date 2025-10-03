# Ejercicio 21: Validación restringida en formularios HTML

## Objetivo
El objetivo de este ejercicio es crear una página HTML que demuestre el uso de validación restringida en formularios HTML5. Aprenderás a implementar diferentes tipos de validación usando atributos HTML5 para restringir y validar la entrada de datos del usuario de manera nativa en el navegador.

## Instrucciones

1. Crear la carpeta `docs/ejercicio-21` si no existe.
2. Crear un archivo `validacion.html` ubicado en la carpeta `docs/ejercicio-21`.
3. El archivo debe contener la estructura HTML básica completa:
   - Declaración DOCTYPE HTML5
   - Elemento html principal con atributo `lang="es"`
   - Elemento head con:
     - Meta charset UTF-8
     - Meta viewport para responsividad
     - Título de la página: "Validación de Formularios HTML5"
   - Elemento body
4. Dentro del body, agrega los siguientes elementos:
   - Un encabezado principal de nivel uno con el texto "Formulario con Validación Restringida"
   - Un formulario (`<form>`) con los atributos `action="#"` y `method="post"` que incluya:
     
     **Validación de Texto:**
     - Campo de texto para "Nombre de usuario" (input type="text", name="username") con:
       - `required`
       - `minlength="3"`
       - `maxlength="15"`
       - `pattern="[A-Za-z0-9]+"`
       - `placeholder="Solo letras y números, 3-15 caracteres"`
     
     **Validación de Email:**
     - Campo de email para "Correo Electrónico" (input type="email", name="email") con:
       - `required`
       - `placeholder="usuario@ejemplo.com"`
     
     **Validación de Contraseña:**
     - Campo de contraseña para "Contraseña" (input type="password", name="password") con:
       - `required`
       - `minlength="8"`
       - `pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"`
       - `placeholder="Mín. 8 caracteres, incluye mayúscula, minúscula y número"`
     
     **Validación de Números:**
     - Campo numérico para "Edad" (input type="number", name="edad") con:
       - `required`
       - `min="18"`
       - `max="100"`
       - `step="1"`
     
     **Validación de Fecha:**
     - Campo de fecha para "Fecha de nacimiento" (input type="date", name="fechaNacimiento") con:
       - `required`
       - `min="1920-01-01"`
       - `max="2006-12-31"`
     
     **Validación de URL:**
     - Campo de URL para "Sitio web personal" (input type="url", name="website") con:
       - `placeholder="https://ejemplo.com"`
     
     **Validación de Teléfono:**
     - Campo de teléfono para "Número de teléfono" (input type="tel", name="telefono") con:
       - `required`
       - `pattern="[0-9]{9}"`
       - `placeholder="123456789 (9 dígitos)"`
     
     **Validación de Rango:**
     - Campo de rango para "Nivel de satisfacción" (input type="range", name="satisfaccion") con:
       - `min="1"`
       - `max="10"`
       - `value="5"`
       - `step="1"`
     
     **Validación de Textarea:**
     - Área de texto para "Comentarios" (textarea name="comentarios") con:
       - `required`
       - `minlength="10"`
       - `maxlength="500"`
       - `rows="4"`
       - `cols="50"`
       - `placeholder="Escribe al menos 10 caracteres"`
     
     **Validación de Selección:**
     - Lista desplegable para "País de residencia" (select name="pais") con:
       - `required`
       - Opción por defecto con value="" y texto "Selecciona un país"
       - Al menos 5 opciones de países con values apropiados
     
     **Validación de Archivo:**
     - Campo de archivo para "Foto de perfil" (input type="file", name="foto") con:
       - `accept="image/*"`
       - `required`
     
     **Términos y Envío:**
     - Checkbox para "Acepto los términos y condiciones" (input type="checkbox", name="terminos") con:
       - `required`
     - Botón de envío (input type="submit") con value="Enviar formulario"
     - Botón de reinicio (input type="reset") con value="Limpiar campos"

5. Todos los campos de entrada deben tener sus respectivas etiquetas (`<label>`) correctamente asociadas usando el atributo `for`.
6. Agrupa los campos relacionados usando elementos `<fieldset>` con sus respectivos `<legend>`:
   - "Información de Cuenta"
   - "Información Personal"  
   - "Información Adicional"
   - "Confirmación"
7. Añade estilos CSS básicos en un elemento `<style>` en el head para:
   - Mostrar campos inválidos con borde rojo
   - Mostrar campos válidos con borde verde
   - Estilizar los mensajes de validación
8. Guarda tus cambios.

## Entrega

Una vez que hayas completado el ejercicio ejecuta:
```bash
npm test ejercicio/21
```
Si pasa todos los test, haz commit de tus cambios y súbelos a tu repositorio de GitHub. Asegúrate de probar tu formulario HTML en un navegador web para verificar que todas las validaciones funcionen correctamente.

¡Buena suerte y diviértete programando!
