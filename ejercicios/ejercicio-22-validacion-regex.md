# Ejercicio 22: Validación con expresiones regulares específicas

## Objetivo
El objetivo de este ejercicio es crear una página HTML que demuestre el uso de validación con expresiones regulares específicas para formatos dominicanos y estándares internacionales. Aprenderás a implementar patrones de validación precisos usando el atributo `pattern` para diferentes tipos de datos como teléfonos dominicanos, URLs, correos electrónicos y números específicos.

## Instrucciones

1. Crear la carpeta `docs/ejercicio-22` si no existe.
2. Crear un archivo `validacion-regex.html` ubicado en la carpeta `docs/ejercicio-22`.
3. El archivo debe contener la estructura HTML básica completa:
   - Declaración DOCTYPE HTML5
   - Elemento html principal con atributo `lang="es"`
   - Elemento head con:
     - Meta charset UTF-8
     - Meta viewport para responsividad
     - Título de la página: "Validación con Expresiones Regulares"
   - Elemento body
4. Dentro del body, agrega los siguientes elementos:
   - Un encabezado principal de nivel uno con el texto "Formulario de Contacto Empresarial"
   - Un párrafo explicativo sobre las validaciones implementadas
   - Un formulario (`<form>`) con los atributos `action="#"` y `method="post"` que incluya:
     
     **Información Personal:**
     - Campo de texto para "Nombre completo" (input type="text", name="nombreCompleto") con:
       - `required`
       - `pattern="^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+(\s[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)+$"`
       - `placeholder="Ej: Juan Carlos Pérez"`
       - `title="Debe incluir nombre y apellido, cada palabra iniciando con mayúscula"`
     
     **Validación de Teléfonos Dominicanos:**
     - Campo de teléfono para "Teléfono móvil" (input type="tel", name="telefonoMovil") con:
       - `required`
       - `pattern="^(\+1)?[\s-]?\(?809|829|849\)?[\s-]?[0-9]{3}[\s-]?[0-9]{4}$"`
       - `placeholder="Ej: 809-123-4567 o +1-829-123-4567"`
       - `title="Formato: 809/829/849-123-4567 (con o sin +1)"`
     
     - Campo de teléfono para "Teléfono fijo" (input type="tel", name="telefonoFijo") con:
       - `pattern="^(\+1)?[\s-]?\(?809\)?[\s-]?[2-9][0-9]{2}[\s-]?[0-9]{4}$"`
       - `placeholder="Ej: 809-234-5678"`
       - `title="Teléfono fijo dominicano (809) que no inicie con 0 o 1"`
     
     **Validación de Email Específica:**
     - Campo de email para "Correo electrónico corporativo" (input type="email", name="emailCorporativo") con:
       - `required`
       - `pattern="^[a-zA-Z0-9]([a-zA-Z0-9._-]*[a-zA-Z0-9])?@[a-zA-Z0-9]([a-zA-Z0-9.-]*[a-zA-Z0-9])?\.[a-zA-Z]{2,}$"`
       - `placeholder="usuario@empresa.com.do"`
       - `title="Email válido con dominio corporativo"`
     
     **Validación de URL Específica:**
     - Campo de URL para "Sitio web empresarial" (input type="url", name="sitioWeb") con:
       - `pattern="^https?:\/\/(www\.)?[a-zA-Z0-9]([a-zA-Z0-9.-]*[a-zA-Z0-9])?\.[a-zA-Z]{2,}(\/.*)?$"`
       - `placeholder="https://www.miempresa.com.do"`
       - `title="URL válida que inicie con http:// o https://"`
     
     **Validación de Números Específicos:**
     - Campo de texto para "RNC (Registro Nacional del Contribuyente)" (input type="text", name="rnc") con:
       - `required`
       - `pattern="^[0-9]{9}|[0-9]{11}$"`
       - `placeholder="123456789 (9 dígitos) o 12345678901 (11 dígitos)"`
       - `title="RNC de 9 dígitos (persona física) u 11 dígitos (jurídica)"`
     
     - Campo de texto para "Cédula dominicana" (input type="text", name="cedula") with:
       - `required`
       - `pattern="^[0-9]{3}-?[0-9]{7}-?[0-9]{1}$"`
       - `placeholder="001-1234567-8 o 00112345678"`
       - `title="Cédula dominicana: XXX-XXXXXXX-X (con o sin guiones)"`
     
     - Campo de número para "Código postal dominicano" (input type="text", name="codigoPostal") con:
       - `pattern="^[0-9]{5}$"`
       - `placeholder="10101"`
       - `title="Código postal de 5 dígitos"`
     
     **Validación de Fecha Específica:**
     - Campo de texto para "Fecha en formato DD/MM/YYYY" (input type="text", name="fechaFormato") con:
       - `required`
       - `pattern="^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/([0-9]{4})$"`
       - `placeholder="31/12/2024"`
       - `title="Formato: DD/MM/YYYY"`
     
     **Información Adicional:**
     - Campo de texto para "Código de empresa" (input type="text", name="codigoEmpresa") con:
       - `required`
       - `pattern="^EMP[0-9]{4}[A-Z]{2}$"`
       - `placeholder="EMP1234AB"`
       - `title="Formato: EMP seguido de 4 números y 2 letras mayúsculas"`
     
     - Área de texto para "Descripción del servicio" (textarea name="descripcion") con:
       - `required`
       - `minlength="20"`
       - `maxlength="300"`
       - `rows="4"`
       - `cols="50"`
       - `placeholder="Describe el servicio requerido (mínimo 20 caracteres)"`
     
     **Confirmación:**
     - Checkbox para "Confirmo que todos los datos son correctos" (input type="checkbox", name="confirmacion") con:
       - `required`
     - Botón de envío (input type="submit") con value="Enviar Solicitud"
     - Botón de reinicio (input type="reset") con value="Limpiar Formulario"

5. Todos los campos de entrada deben tener sus respectivas etiquetas (`<label>`) correctamente asociadas usando el atributo `for`.
6. Agrupa los campos relacionados usando elementos `<fieldset>` con sus respectivos `<legend>`:
   - "Información Personal"
   - "Números de Contacto"
   - "Información Digital"
   - "Documentos y Códigos"
   - "Confirmación"
7. Añade estilos CSS avanzados en un elemento `<style>` en el head para:
   - Campos inválidos con borde rojo y mensaje de error
   - Campos válidos con borde verde y check mark
   - Estilos para los títulos de ayuda (tooltips)
   - Responsive design básico
8. Guarda tus cambios.

## Entrega

Una vez que hayas completado el ejercicio ejecuta:
```bash
npm test ejercicio/22
```
Si pasa todos los test, haz commit de tus cambios y súbelos a tu repositorio de GitHub. Asegúrate de probar tu formulario HTML en un navegador web para verificar que todas las validaciones con expresiones regulares funcionen correctamente.

¡Buena suerte y diviértete programando!
