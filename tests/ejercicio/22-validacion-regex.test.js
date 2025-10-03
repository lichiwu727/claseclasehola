const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

describe('Ejercicio 22: Validación con expresiones regulares específicas', () => {
  let htmlContent;
  let dom;
  let document;

  beforeAll(() => {
    const htmlPath = path.join(process.cwd(), 'docs', 'ejercicio-22', 'validacion-regex.html');
    
    if (!fs.existsSync(htmlPath)) {
      throw new Error(`No se encontró el archivo: ${htmlPath}`);
    }
    
    htmlContent = fs.readFileSync(htmlPath, 'utf-8');
    dom = new JSDOM(htmlContent);
    document = dom.window.document;
  });

  describe('Estructura HTML básica', () => {
    test('debe tener declaración DOCTYPE HTML5', () => {
      expect(htmlContent).toMatch(/<!DOCTYPE html>/i);
    });

    test('debe tener elemento html con lang="es"', () => {
      const htmlElement = document.querySelector('html');
      expect(htmlElement).toBeTruthy();
      expect(htmlElement.getAttribute('lang')).toBe('es');
    });

    test('debe tener meta charset UTF-8', () => {
      const metaCharset = document.querySelector('meta[charset]');
      expect(metaCharset).toBeTruthy();
      expect(metaCharset.getAttribute('charset').toLowerCase()).toBe('utf-8');
    });

    test('debe tener meta viewport', () => {
      const metaViewport = document.querySelector('meta[name="viewport"]');
      expect(metaViewport).toBeTruthy();
    });

    test('debe tener título correcto', () => {
      const title = document.querySelector('title');
      expect(title).toBeTruthy();
      expect(title.textContent).toBe('Validación con Expresiones Regulares');
    });
  });

  describe('Encabezado y estructura del formulario', () => {
    test('debe tener encabezado h1 con texto correcto', () => {
      const h1 = document.querySelector('h1');
      expect(h1).toBeTruthy();
      expect(h1.textContent).toBe('Formulario de Contacto Empresarial');
    });

    test('debe tener párrafo explicativo', () => {
      const paragraph = document.querySelector('p');
      expect(paragraph).toBeTruthy();
    });

    test('debe tener un formulario con action y method correctos', () => {
      const form = document.querySelector('form');
      expect(form).toBeTruthy();
      expect(form.getAttribute('action')).toBe('#');
      expect(form.getAttribute('method')).toBe('post');
    });
  });

  describe('Validación de nombre completo', () => {
    test('debe tener campo nombreCompleto con pattern de nombres', () => {
      const nombreInput = document.querySelector('input[name="nombreCompleto"]');
      expect(nombreInput).toBeTruthy();
      expect(nombreInput.type).toBe('text');
      expect(nombreInput.hasAttribute('required')).toBe(true);
      expect(nombreInput.getAttribute('pattern')).toBe('^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+(\\s[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)+$');
      expect(nombreInput.hasAttribute('title')).toBe(true);
    });

    test('debe tener label para nombreCompleto', () => {
      const label = document.querySelector('label[for="nombreCompleto"]');
      expect(label).toBeTruthy();
    });
  });

  describe('Validación de teléfonos dominicanos', () => {
    test('debe tener campo telefonoMovil con pattern dominicano', () => {
      const telefonoInput = document.querySelector('input[name="telefonoMovil"]');
      expect(telefonoInput).toBeTruthy();
      expect(telefonoInput.type).toBe('tel');
      expect(telefonoInput.hasAttribute('required')).toBe(true);
      expect(telefonoInput.getAttribute('pattern')).toBe('^(\\+1)?[\\s-]?\\(?809|829|849\\)?[\\s-]?[0-9]{3}[\\s-]?[0-9]{4}$');
      expect(telefonoInput.hasAttribute('title')).toBe(true);
    });

    test('debe tener campo telefonoFijo con pattern específico', () => {
      const telefonoFijoInput = document.querySelector('input[name="telefonoFijo"]');
      expect(telefonoFijoInput).toBeTruthy();
      expect(telefonoFijoInput.type).toBe('tel');
      expect(telefonoFijoInput.getAttribute('pattern')).toBe('^(\\+1)?[\\s-]?\\(?809\\)?[\\s-]?[2-9][0-9]{2}[\\s-]?[0-9]{4}$');
      expect(telefonoFijoInput.hasAttribute('title')).toBe(true);
    });

    test('debe tener labels para teléfonos', () => {
      const movilLabel = document.querySelector('label[for="telefonoMovil"]');
      const fijoLabel = document.querySelector('label[for="telefonoFijo"]');
      expect(movilLabel).toBeTruthy();
      expect(fijoLabel).toBeTruthy();
    });
  });

  describe('Validación de email corporativo', () => {
    test('debe tener campo emailCorporativo con pattern específico', () => {
      const emailInput = document.querySelector('input[name="emailCorporativo"]');
      expect(emailInput).toBeTruthy();
      expect(emailInput.type).toBe('email');
      expect(emailInput.hasAttribute('required')).toBe(true);
      expect(emailInput.getAttribute('pattern')).toBe('^[a-zA-Z0-9]([a-zA-Z0-9._-]*[a-zA-Z0-9])?@[a-zA-Z0-9]([a-zA-Z0-9.-]*[a-zA-Z0-9])?\\.[a-zA-Z]{2,}$');
      expect(emailInput.hasAttribute('title')).toBe(true);
    });

    test('debe tener label para emailCorporativo', () => {
      const label = document.querySelector('label[for="emailCorporativo"]');
      expect(label).toBeTruthy();
    });
  });

  describe('Validación de URL específica', () => {
    test('debe tener campo sitioWeb con pattern de URL', () => {
      const urlInput = document.querySelector('input[name="sitioWeb"]');
      expect(urlInput).toBeTruthy();
      expect(urlInput.type).toBe('url');
      expect(urlInput.getAttribute('pattern')).toBe('^https?:\\/\\/(www\\.)?[a-zA-Z0-9]([a-zA-Z0-9.-]*[a-zA-Z0-9])?\\.[a-zA-Z]{2,}(\\/.*)?$');
      expect(urlInput.hasAttribute('title')).toBe(true);
    });

    test('debe tener label para sitioWeb', () => {
      const label = document.querySelector('label[for="sitioWeb"]');
      expect(label).toBeTruthy();
    });
  });

  describe('Validación de números dominicanos - RNC', () => {
    test('debe tener campo rnc con pattern específico', () => {
      const rncInput = document.querySelector('input[name="rnc"]');
      expect(rncInput).toBeTruthy();
      expect(rncInput.type).toBe('text');
      expect(rncInput.hasAttribute('required')).toBe(true);
      expect(rncInput.getAttribute('pattern')).toBe('^[0-9]{9}|[0-9]{11}$');
      expect(rncInput.hasAttribute('title')).toBe(true);
    });

    test('debe tener label para rnc', () => {
      const label = document.querySelector('label[for="rnc"]');
      expect(label).toBeTruthy();
    });
  });

  describe('Validación de cédula dominicana', () => {
    test('debe tener campo cedula con pattern específico', () => {
      const cedulaInput = document.querySelector('input[name="cedula"]');
      expect(cedulaInput).toBeTruthy();
      expect(cedulaInput.type).toBe('text');
      expect(cedulaInput.hasAttribute('required')).toBe(true);
      expect(cedulaInput.getAttribute('pattern')).toBe('^[0-9]{3}-?[0-9]{7}-?[0-9]{1}$');
      expect(cedulaInput.hasAttribute('title')).toBe(true);
    });

    test('debe tener label para cedula', () => {
      const label = document.querySelector('label[for="cedula"]');
      expect(label).toBeTruthy();
    });
  });

  describe('Validación de código postal', () => {
    test('debe tener campo codigoPostal con pattern de 5 dígitos', () => {
      const codigoInput = document.querySelector('input[name="codigoPostal"]');
      expect(codigoInput).toBeTruthy();
      expect(codigoInput.type).toBe('text');
      expect(codigoInput.getAttribute('pattern')).toBe('^[0-9]{5}$');
      expect(codigoInput.hasAttribute('title')).toBe(true);
    });

    test('debe tener label para codigoPostal', () => {
      const label = document.querySelector('label[for="codigoPostal"]');
      expect(label).toBeTruthy();
    });
  });

  describe('Validación de fecha en formato específico', () => {
    test('debe tener campo fechaFormato con pattern DD/MM/YYYY', () => {
      const fechaInput = document.querySelector('input[name="fechaFormato"]');
      expect(fechaInput).toBeTruthy();
      expect(fechaInput.type).toBe('text');
      expect(fechaInput.hasAttribute('required')).toBe(true);
      expect(fechaInput.getAttribute('pattern')).toBe('^(0[1-9]|[12][0-9]|3[01])\\/(0[1-9]|1[0-2])\\/([0-9]{4})$');
      expect(fechaInput.hasAttribute('title')).toBe(true);
    });

    test('debe tener label para fechaFormato', () => {
      const label = document.querySelector('label[for="fechaFormato"]');
      expect(label).toBeTruthy();
    });
  });

  describe('Validación de código de empresa', () => {
    test('debe tener campo codigoEmpresa con pattern específico', () => {
      const codigoInput = document.querySelector('input[name="codigoEmpresa"]');
      expect(codigoInput).toBeTruthy();
      expect(codigoInput.type).toBe('text');
      expect(codigoInput.hasAttribute('required')).toBe(true);
      expect(codigoInput.getAttribute('pattern')).toBe('^EMP[0-9]{4}[A-Z]{2}$');
      expect(codigoInput.hasAttribute('title')).toBe(true);
    });

    test('debe tener label para codigoEmpresa', () => {
      const label = document.querySelector('label[for="codigoEmpresa"]');
      expect(label).toBeTruthy();
    });
  });

  describe('Área de texto para descripción', () => {
    test('debe tener textarea con validaciones correctas', () => {
      const textarea = document.querySelector('textarea[name="descripcion"]');
      expect(textarea).toBeTruthy();
      expect(textarea.hasAttribute('required')).toBe(true);
      expect(textarea.getAttribute('minlength')).toBe('20');
      expect(textarea.getAttribute('maxlength')).toBe('300');
      expect(textarea.getAttribute('rows')).toBe('4');
      expect(textarea.getAttribute('cols')).toBe('50');
    });

    test('debe tener label para descripcion', () => {
      const label = document.querySelector('label[for="descripcion"]');
      expect(label).toBeTruthy();
    });
  });

  describe('Confirmación y botones', () => {
    test('debe tener checkbox para confirmación', () => {
      const confirmacionInput = document.querySelector('input[name="confirmacion"]');
      expect(confirmacionInput).toBeTruthy();
      expect(confirmacionInput.type).toBe('checkbox');
      expect(confirmacionInput.hasAttribute('required')).toBe(true);
    });

    test('debe tener label para confirmacion', () => {
      const label = document.querySelector('label[for="confirmacion"]');
      expect(label).toBeTruthy();
    });

    test('debe tener botón de envío', () => {
      const submitButton = document.querySelector('input[type="submit"]');
      expect(submitButton).toBeTruthy();
      expect(submitButton.getAttribute('value')).toBe('Enviar Solicitud');
    });

    test('debe tener botón de reinicio', () => {
      const resetButton = document.querySelector('input[type="reset"]');
      expect(resetButton).toBeTruthy();
      expect(resetButton.getAttribute('value')).toBe('Limpiar Formulario');
    });
  });

  describe('Fieldsets y agrupación', () => {
    test('debe tener fieldsets con legends apropiados', () => {
      const fieldsets = document.querySelectorAll('fieldset');
      expect(fieldsets.length).toBeGreaterThanOrEqual(5);
      
      const legends = document.querySelectorAll('legend');
      const legendTexts = Array.from(legends).map(legend => legend.textContent);
      
      expect(legendTexts).toContain('Información Personal');
      expect(legendTexts).toContain('Números de Contacto');
      expect(legendTexts).toContain('Información Digital');
      expect(legendTexts).toContain('Documentos y Códigos');
      expect(legendTexts).toContain('Confirmación');
    });
  });

  describe('Estilos CSS avanzados', () => {
    test('debe tener elemento style con estilos avanzados', () => {
      const styleElement = document.querySelector('style');
      expect(styleElement).toBeTruthy();
      
      const cssContent = styleElement.textContent.toLowerCase();
      expect(cssContent).toMatch(/invalid|:invalid/);
      expect(cssContent).toMatch(/valid|:valid/);
      expect(cssContent).toMatch(/border/);
    });
  });

  describe('Placeholders y títulos informativos', () => {
    test('campos clave deben tener placeholders específicos', () => {
      const telefonoInput = document.querySelector('input[name="telefonoMovil"]');
      expect(telefonoInput.getAttribute('placeholder')).toContain('809');
      
      const rncInput = document.querySelector('input[name="rnc"]');
      expect(rncInput.getAttribute('placeholder')).toContain('9 dígitos');
      
      const cedulaInput = document.querySelector('input[name="cedula"]');
      expect(cedulaInput.getAttribute('placeholder')).toContain('-');
      
      const fechaInput = document.querySelector('input[name="fechaFormato"]');
      expect(fechaInput.getAttribute('placeholder')).toContain('/');
      
      const codigoInput = document.querySelector('input[name="codigoEmpresa"]');
      expect(codigoInput.getAttribute('placeholder')).toContain('EMP');
    });

    test('todos los campos con pattern deben tener title explicativo', () => {
      const inputsWithPattern = document.querySelectorAll('input[pattern]');
      
      inputsWithPattern.forEach(input => {
        expect(input.hasAttribute('title')).toBe(true);
        expect(input.getAttribute('title').length).toBeGreaterThan(10);
      });
    });
  });

  describe('Labels y accesibilidad', () => {
    test('todos los inputs deben tener labels asociados con for', () => {
      const inputs = document.querySelectorAll('input[id]');
      
      inputs.forEach(input => {
        const id = input.getAttribute('id');
        const label = document.querySelector(`label[for="${id}"]`);
        expect(label).toBeTruthy();
      });
    });

    test('textarea debe tener label asociado', () => {
      const textarea = document.querySelector('textarea[id]');
      if (textarea) {
        const id = textarea.getAttribute('id');
        const label = document.querySelector(`label[for="${id}"]`);
        expect(label).toBeTruthy();
      }
    });
  });
});
