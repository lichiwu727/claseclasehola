const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

describe('Ejercicio 21: Validación restringida en formularios HTML', () => {
  let htmlContent;
  let dom;
  let document;

  beforeAll(() => {
    const htmlPath = path.join(process.cwd(), 'docs', 'ejercicio-21', 'validacion.html');
    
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
      expect(title.textContent).toBe('Validación de Formularios HTML5');
    });
  });

  describe('Encabezado y estructura del formulario', () => {
    test('debe tener encabezado h1 con texto correcto', () => {
      const h1 = document.querySelector('h1');
      expect(h1).toBeTruthy();
      expect(h1.textContent).toBe('Formulario con Validación Restringida');
    });

    test('debe tener un formulario con action y method correctos', () => {
      const form = document.querySelector('form');
      expect(form).toBeTruthy();
      expect(form.getAttribute('action')).toBe('#');
      expect(form.getAttribute('method')).toBe('post');
    });
  });

  describe('Validación de texto - Nombre de usuario', () => {
    test('debe tener campo username con validaciones correctas', () => {
      const usernameInput = document.querySelector('input[name="username"]');
      expect(usernameInput).toBeTruthy();
      expect(usernameInput.type).toBe('text');
      expect(usernameInput.hasAttribute('required')).toBe(true);
      expect(usernameInput.getAttribute('minlength')).toBe('3');
      expect(usernameInput.getAttribute('maxlength')).toBe('15');
      expect(usernameInput.getAttribute('pattern')).toBe('[A-Za-z0-9]+');
    });

    test('debe tener label para username', () => {
      const usernameLabel = document.querySelector('label[for="username"]');
      expect(usernameLabel).toBeTruthy();
    });
  });

  describe('Validación de email', () => {
    test('debe tener campo email con validaciones correctas', () => {
      const emailInput = document.querySelector('input[name="email"]');
      expect(emailInput).toBeTruthy();
      expect(emailInput.type).toBe('email');
      expect(emailInput.hasAttribute('required')).toBe(true);
    });

    test('debe tener label para email', () => {
      const emailLabel = document.querySelector('label[for="email"]');
      expect(emailLabel).toBeTruthy();
    });
  });

  describe('Validación de contraseña', () => {
    test('debe tener campo password con validaciones correctas', () => {
      const passwordInput = document.querySelector('input[name="password"]');
      expect(passwordInput).toBeTruthy();
      expect(passwordInput.type).toBe('password');
      expect(passwordInput.hasAttribute('required')).toBe(true);
      expect(passwordInput.getAttribute('minlength')).toBe('8');
      expect(passwordInput.getAttribute('pattern')).toBe('(?=.*\\d)(?=.*[a-z])(?=.*[A-Z]).{8,}');
    });

    test('debe tener label para password', () => {
      const passwordLabel = document.querySelector('label[for="password"]');
      expect(passwordLabel).toBeTruthy();
    });
  });

  describe('Validación de números - Edad', () => {
    test('debe tener campo edad con validaciones correctas', () => {
      const edadInput = document.querySelector('input[name="edad"]');
      expect(edadInput).toBeTruthy();
      expect(edadInput.type).toBe('number');
      expect(edadInput.hasAttribute('required')).toBe(true);
      expect(edadInput.getAttribute('min')).toBe('18');
      expect(edadInput.getAttribute('max')).toBe('100');
      expect(edadInput.getAttribute('step')).toBe('1');
    });

    test('debe tener label para edad', () => {
      const edadLabel = document.querySelector('label[for="edad"]');
      expect(edadLabel).toBeTruthy();
    });
  });

  describe('Validación de fecha', () => {
    test('debe tener campo fecha con validaciones correctas', () => {
      const fechaInput = document.querySelector('input[name="fechaNacimiento"]');
      expect(fechaInput).toBeTruthy();
      expect(fechaInput.type).toBe('date');
      expect(fechaInput.hasAttribute('required')).toBe(true);
      expect(fechaInput.getAttribute('min')).toBe('1920-01-01');
      expect(fechaInput.getAttribute('max')).toBe('2006-12-31');
    });

    test('debe tener label para fecha', () => {
      const fechaLabel = document.querySelector('label[for="fechaNacimiento"]');
      expect(fechaLabel).toBeTruthy();
    });
  });

  describe('Validación de URL', () => {
    test('debe tener campo URL con tipo correcto', () => {
      const urlInput = document.querySelector('input[name="website"]');
      expect(urlInput).toBeTruthy();
      expect(urlInput.type).toBe('url');
    });

    test('debe tener label para URL', () => {
      const urlLabel = document.querySelector('label[for="website"]');
      expect(urlLabel).toBeTruthy();
    });
  });

  describe('Validación de teléfono', () => {
    test('debe tener campo teléfono con validaciones correctas', () => {
      const telefonoInput = document.querySelector('input[name="telefono"]');
      expect(telefonoInput).toBeTruthy();
      expect(telefonoInput.type).toBe('tel');
      expect(telefonoInput.hasAttribute('required')).toBe(true);
      expect(telefonoInput.getAttribute('pattern')).toBe('[0-9]{9}');
    });

    test('debe tener label para teléfono', () => {
      const telefonoLabel = document.querySelector('label[for="telefono"]');
      expect(telefonoLabel).toBeTruthy();
    });
  });

  describe('Validación de rango', () => {
    test('debe tener campo rango con validaciones correctas', () => {
      const rangeInput = document.querySelector('input[name="satisfaccion"]');
      expect(rangeInput).toBeTruthy();
      expect(rangeInput.type).toBe('range');
      expect(rangeInput.getAttribute('min')).toBe('1');
      expect(rangeInput.getAttribute('max')).toBe('10');
      expect(rangeInput.getAttribute('value')).toBe('5');
      expect(rangeInput.getAttribute('step')).toBe('1');
    });

    test('debe tener label para rango', () => {
      const rangeLabel = document.querySelector('label[for="satisfaccion"]');
      expect(rangeLabel).toBeTruthy();
    });
  });

  describe('Validación de textarea', () => {
    test('debe tener textarea con validaciones correctas', () => {
      const textarea = document.querySelector('textarea[name="comentarios"]');
      expect(textarea).toBeTruthy();
      expect(textarea.hasAttribute('required')).toBe(true);
      expect(textarea.getAttribute('minlength')).toBe('10');
      expect(textarea.getAttribute('maxlength')).toBe('500');
      expect(textarea.getAttribute('rows')).toBe('4');
      expect(textarea.getAttribute('cols')).toBe('50');
    });

    test('debe tener label para textarea', () => {
      const textareaLabel = document.querySelector('label[for="comentarios"]');
      expect(textareaLabel).toBeTruthy();
    });
  });

  describe('Validación de select', () => {
    test('debe tener select con validaciones correctas', () => {
      const select = document.querySelector('select[name="pais"]');
      expect(select).toBeTruthy();
      expect(select.hasAttribute('required')).toBe(true);
      
      const opciones = select.querySelectorAll('option');
      expect(opciones.length).toBeGreaterThanOrEqual(6); // Al menos 5 países + opción por defecto
      
      // Verificar opción por defecto
      const defaultOption = select.querySelector('option[value=""]');
      expect(defaultOption).toBeTruthy();
    });

    test('debe tener label para select', () => {
      const selectLabel = document.querySelector('label[for="pais"]');
      expect(selectLabel).toBeTruthy();
    });
  });

  describe('Validación de archivo', () => {
    test('debe tener campo file con validaciones correctas', () => {
      const fileInput = document.querySelector('input[name="foto"]');
      expect(fileInput).toBeTruthy();
      expect(fileInput.type).toBe('file');
      expect(fileInput.hasAttribute('required')).toBe(true);
      expect(fileInput.getAttribute('accept')).toBe('image/*');
    });

    test('debe tener label para file', () => {
      const fileLabel = document.querySelector('label[for="foto"]');
      expect(fileLabel).toBeTruthy();
    });
  });

  describe('Términos y botones', () => {
    test('debe tener checkbox para términos con required', () => {
      const terminosInput = document.querySelector('input[name="terminos"]');
      expect(terminosInput).toBeTruthy();
      expect(terminosInput.type).toBe('checkbox');
      expect(terminosInput.hasAttribute('required')).toBe(true);
    });

    test('debe tener label para términos', () => {
      const terminosLabel = document.querySelector('label[for="terminos"]');
      expect(terminosLabel).toBeTruthy();
    });

    test('debe tener botón de envío', () => {
      const submitButton = document.querySelector('input[type="submit"]');
      expect(submitButton).toBeTruthy();
      expect(submitButton.getAttribute('value')).toBe('Enviar formulario');
    });

    test('debe tener botón de reinicio', () => {
      const resetButton = document.querySelector('input[type="reset"]');
      expect(resetButton).toBeTruthy();
      expect(resetButton.getAttribute('value')).toBe('Limpiar campos');
    });
  });

  describe('Fieldsets y agrupación', () => {
    test('debe tener fieldsets con legends apropiados', () => {
      const fieldsets = document.querySelectorAll('fieldset');
      expect(fieldsets.length).toBeGreaterThanOrEqual(4);
      
      const legends = document.querySelectorAll('legend');
      const legendTexts = Array.from(legends).map(legend => legend.textContent);
      
      expect(legendTexts).toContain('Información de Cuenta');
      expect(legendTexts).toContain('Información Personal');
      expect(legendTexts).toContain('Información Adicional');
      expect(legendTexts).toContain('Confirmación');
    });
  });

  describe('Estilos CSS', () => {
    test('debe tener elemento style con estilos de validación', () => {
      const styleElement = document.querySelector('style');
      expect(styleElement).toBeTruthy();
      
      const cssContent = styleElement.textContent.toLowerCase();
      expect(cssContent).toMatch(/invalid|:invalid/);
      expect(cssContent).toMatch(/valid|:valid/);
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

    test('select debe tener label asociado', () => {
      const select = document.querySelector('select[id]');
      if (select) {
        const id = select.getAttribute('id');
        const label = document.querySelector(`label[for="${id}"]`);
        expect(label).toBeTruthy();
      }
    });
  });

  describe('Placeholders informativos', () => {
    test('campos clave deben tener placeholders descriptivos', () => {
      const usernameInput = document.querySelector('input[name="username"]');
      expect(usernameInput.getAttribute('placeholder')).toContain('3-15');
      
      const passwordInput = document.querySelector('input[name="password"]');
      expect(passwordInput.getAttribute('placeholder')).toContain('8');
      
      const telefonoInput = document.querySelector('input[name="telefono"]');
      expect(telefonoInput.getAttribute('placeholder')).toContain('9');
      
      const comentariosTextarea = document.querySelector('textarea[name="comentarios"]');
      expect(comentariosTextarea.getAttribute('placeholder')).toContain('10');
    });
  });
});
