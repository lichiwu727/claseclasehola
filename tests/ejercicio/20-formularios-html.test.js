const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

describe('Ejercicio 20: Formularios HTML completos', () => {
  let htmlContent;
  let dom;
  let document;

  beforeAll(() => {
    const htmlPath = path.join(process.cwd(), 'docs', 'ejercicio-20', 'formulario.html');
    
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
      expect(title.textContent).toBe('Formulario de Registro de Usuario');
    });
  });

  describe('Encabezado y estructura', () => {
    test('debe tener encabezado h1 con texto correcto', () => {
      const h1 = document.querySelector('h1');
      expect(h1).toBeTruthy();
      expect(h1.textContent).toBe('Formulario de Registro');
    });

    test('debe tener un formulario con action y method correctos', () => {
      const form = document.querySelector('form');
      expect(form).toBeTruthy();
      expect(form.getAttribute('action')).toBe('#');
      expect(form.getAttribute('method')).toBe('post');
    });
  });

  describe('Campos de información personal', () => {
    test('debe tener campo de nombre con label', () => {
      const nombreInput = document.querySelector('input[name="nombre"]');
      const nombreLabel = document.querySelector('label[for="nombre"]');
      expect(nombreInput).toBeTruthy();
      expect(nombreInput.type).toBe('text');
      expect(nombreInput.hasAttribute('required')).toBe(true);
      expect(nombreLabel).toBeTruthy();
    });

    test('debe tener campo de apellidos con label', () => {
      const apellidosInput = document.querySelector('input[name="apellidos"]');
      const apellidosLabel = document.querySelector('label[for="apellidos"]');
      expect(apellidosInput).toBeTruthy();
      expect(apellidosInput.type).toBe('text');
      expect(apellidosInput.hasAttribute('required')).toBe(true);
      expect(apellidosLabel).toBeTruthy();
    });

    test('debe tener campo de email con label', () => {
      const emailInput = document.querySelector('input[name="email"]');
      const emailLabel = document.querySelector('label[for="email"]');
      expect(emailInput).toBeTruthy();
      expect(emailInput.type).toBe('email');
      expect(emailInput.hasAttribute('required')).toBe(true);
      expect(emailLabel).toBeTruthy();
    });

    test('debe tener campo de teléfono con label', () => {
      const telefonoInput = document.querySelector('input[name="telefono"]');
      const telefonoLabel = document.querySelector('label[for="telefono"]');
      expect(telefonoInput).toBeTruthy();
      expect(telefonoInput.type).toBe('tel');
      expect(telefonoLabel).toBeTruthy();
    });
  });

  describe('Campos de información de cuenta', () => {
    test('debe tener campo de contraseña con label', () => {
      const passwordInput = document.querySelector('input[name="password"]');
      const passwordLabel = document.querySelector('label[for="password"]');
      expect(passwordInput).toBeTruthy();
      expect(passwordInput.type).toBe('password');
      expect(passwordInput.hasAttribute('required')).toBe(true);
      expect(passwordLabel).toBeTruthy();
    });

    test('debe tener campo de fecha de nacimiento con label', () => {
      const fechaInput = document.querySelector('input[name="fechaNacimiento"]');
      const fechaLabel = document.querySelector('label[for="fechaNacimiento"]');
      expect(fechaInput).toBeTruthy();
      expect(fechaInput.type).toBe('date');
      expect(fechaLabel).toBeTruthy();
    });

    test('debe tener radio buttons para género', () => {
      const masculino = document.querySelector('input[name="genero"][value="masculino"]');
      const femenino = document.querySelector('input[name="genero"][value="femenino"]');
      const otro = document.querySelector('input[name="genero"][value="otro"]');
      
      expect(masculino).toBeTruthy();
      expect(masculino.type).toBe('radio');
      expect(femenino).toBeTruthy();
      expect(femenino.type).toBe('radio');
      expect(otro).toBeTruthy();
      expect(otro.type).toBe('radio');
    });
  });

  describe('Campos de preferencias', () => {
    test('debe tener select de países con opciones requeridas', () => {
      const selectPais = document.querySelector('select[name="pais"]');
      expect(selectPais).toBeTruthy();
      
      const opciones = selectPais.querySelectorAll('option');
      const textoOpciones = Array.from(opciones).map(option => option.textContent);
      
      expect(textoOpciones).toContain('España');
      expect(textoOpciones).toContain('México');
      expect(textoOpciones).toContain('Argentina');
      expect(textoOpciones).toContain('Colombia');
      expect(textoOpciones).toContain('Chile');
    });

    test('debe tener checkboxes para intereses', () => {
      const tecnologia = document.querySelector('input[name="intereses[]"][value="tecnologia"]');
      const deportes = document.querySelector('input[name="intereses[]"][value="deportes"]');
      const arte = document.querySelector('input[name="intereses[]"][value="arte"]');
      const musica = document.querySelector('input[name="intereses[]"][value="musica"]');
      const viajes = document.querySelector('input[name="intereses[]"][value="viajes"]');
      
      expect(tecnologia).toBeTruthy();
      expect(tecnologia.type).toBe('checkbox');
      expect(deportes).toBeTruthy();
      expect(deportes.type).toBe('checkbox');
      expect(arte).toBeTruthy();
      expect(arte.type).toBe('checkbox');
      expect(musica).toBeTruthy();
      expect(musica.type).toBe('checkbox');
      expect(viajes).toBeTruthy();
      expect(viajes.type).toBe('checkbox');
    });
  });

  describe('Información adicional', () => {
    test('debe tener textarea para comentarios', () => {
      const textarea = document.querySelector('textarea[name="comentarios"]');
      expect(textarea).toBeTruthy();
      expect(textarea.getAttribute('rows')).toBe('4');
      expect(textarea.getAttribute('cols')).toBe('50');
    });

    test('debe tener input file para foto', () => {
      const fileInput = document.querySelector('input[name="foto"]');
      expect(fileInput).toBeTruthy();
      expect(fileInput.type).toBe('file');
    });

    test('debe tener input range para experiencia', () => {
      const rangeInput = document.querySelector('input[name="experiencia"]');
      expect(rangeInput).toBeTruthy();
      expect(rangeInput.type).toBe('range');
      expect(rangeInput.getAttribute('min')).toBe('1');
      expect(rangeInput.getAttribute('max')).toBe('10');
    });
  });

  describe('Términos y botones', () => {
    test('debe tener checkbox para términos y condiciones', () => {
      const terminosInput = document.querySelector('input[name="terminos"]');
      expect(terminosInput).toBeTruthy();
      expect(terminosInput.type).toBe('checkbox');
      expect(terminosInput.hasAttribute('required')).toBe(true);
    });

    test('debe tener botón de envío', () => {
      const submitButton = document.querySelector('input[type="submit"]');
      expect(submitButton).toBeTruthy();
      expect(submitButton.getAttribute('value')).toBe('Registrarse');
    });

    test('debe tener botón de reinicio', () => {
      const resetButton = document.querySelector('input[type="reset"]');
      expect(resetButton).toBeTruthy();
      expect(resetButton.getAttribute('value')).toBe('Limpiar formulario');
    });
  });

  describe('Fieldsets y agrupación', () => {
    test('debe tener fieldsets con legends apropiados', () => {
      const fieldsets = document.querySelectorAll('fieldset');
      expect(fieldsets.length).toBeGreaterThanOrEqual(4);
      
      const legends = document.querySelectorAll('legend');
      const legendTexts = Array.from(legends).map(legend => legend.textContent);
      
      expect(legendTexts).toContain('Información Personal');
      expect(legendTexts).toContain('Información de Cuenta');
      expect(legendTexts).toContain('Preferencias');
      expect(legendTexts).toContain('Información Adicional');
    });
  });

  describe('Labels y accesibilidad', () => {
    test('todos los inputs deben tener labels asociados', () => {
      const inputs = document.querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], input[type="password"], input[type="date"], input[type="file"], input[type="range"]');
      
      inputs.forEach(input => {
        const id = input.getAttribute('id');
        if (id) {
          const label = document.querySelector(`label[for="${id}"]`);
          expect(label).toBeTruthy();
        }
      });
    });

    test('textarea debe tener label asociado', () => {
      const textarea = document.querySelector('textarea');
      if (textarea) {
        const id = textarea.getAttribute('id');
        if (id) {
          const label = document.querySelector(`label[for="${id}"]`);
          expect(label).toBeTruthy();
        }
      }
    });

    test('select debe tener label asociado', () => {
      const select = document.querySelector('select');
      if (select) {
        const id = select.getAttribute('id');
        if (id) {
          const label = document.querySelector(`label[for="${id}"]`);
          expect(label).toBeTruthy();
        }
      }
    });
  });
});
