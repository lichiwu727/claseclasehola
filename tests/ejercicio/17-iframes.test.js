const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

describe('Ejercicio 17: Uso de Iframes en HTML', () => {
  const rootPath = path.join(__dirname, '../../');
  const filePath = path.join(rootPath, 'docs', 'ejercicio-1', 'iframes.html');
  
  test('La carpeta docs/ejercicio-1 debe existir', () => {
    const docsPath = path.join(rootPath, 'docs', 'ejercicio-1');    
    expect(fs.existsSync(docsPath)).toBe(true);    
    const stats = fs.statSync(docsPath);
    expect(stats.isDirectory()).toBe(true);
  });
  
  test('El archivo docs/ejercicio-1/iframes.html debe existir', () => {    
    expect(fs.existsSync(filePath)).toBe(true);        
    const stats = fs.statSync(filePath);
    expect(stats.isFile()).toBe(true);
  });

  test('El archivo iframes.html debe tener estructura HTML básica', () => {      
    expect(fs.existsSync(filePath)).toBe(true);     
    const content = fs.readFileSync(filePath, 'utf8');
      
    expect(content).toMatch(/<!DOCTYPE\s+html>/i);
    expect(content).toMatch(/<html[^>]*>/i);
    expect(content).toMatch(/<head[^>]*>/i);
    expect(content).toMatch(/<\/head>/i);
    expect(content).toMatch(/<body[^>]*>/i);
    expect(content).toMatch(/<\/body>/i);
    expect(content).toMatch(/<\/html>/i);
  });

  test('El archivo iframes.html debe tener título', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    expect(content).toMatch(/<title[^>]*>.*<\/title>/i);     
  });

  test('iframes.html debe contener un encabezado principal "Demostración de Iframes"', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const h1 = document.querySelector('h1');
    
    expect(h1).toBeTruthy();
    expect(h1.textContent).toMatch(/demostración.*iframe/i);
  });

  test('iframes.html debe contener al menos un párrafo descriptivo', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const paragraph = document.querySelector('p');
    
    expect(paragraph).toBeTruthy();
    expect(paragraph.textContent.length).toBeGreaterThan(20);
  });

  test('debe contener al menos 2 iframes', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const iframes = document.querySelectorAll('iframe');
    
    expect(iframes.length).toBeGreaterThanOrEqual(2);
  });

  test('todos los iframes deben tener atributo src válido', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const iframes = document.querySelectorAll('iframe');
    
    expect(iframes.length).toBeGreaterThan(0);
    
    iframes.forEach(iframe => {
      const src = iframe.getAttribute('src');
      expect(src).toBeTruthy();
      expect(src).toMatch(/^https?:\/\//); // Debe ser una URL válida
    });
  });

  test('todos los iframes deben tener atributo title para accesibilidad', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const iframes = document.querySelectorAll('iframe');
    
    expect(iframes.length).toBeGreaterThan(0);
    
    iframes.forEach(iframe => {
      expect(iframe.hasAttribute('title')).toBe(true);
      expect(iframe.getAttribute('title')).toBeTruthy();
      expect(iframe.getAttribute('title').length).toBeGreaterThan(3);
    });
  });

  test('los iframes deben tener dimensiones establecidas (width y height)', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const iframes = document.querySelectorAll('iframe');
    
    expect(iframes.length).toBeGreaterThan(0);
    
    iframes.forEach(iframe => {
      const hasWidth = iframe.hasAttribute('width') || iframe.style.width;
      const hasHeight = iframe.hasAttribute('height') || iframe.style.height;
      
      expect(hasWidth || hasHeight).toBe(true);
    });
  });

  test('debe incluir al menos un iframe de YouTube o video', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const iframes = document.querySelectorAll('iframe');
    
    const hasVideoIframe = Array.from(iframes).some(iframe => {
      const src = iframe.getAttribute('src');
      return src && (
        src.includes('youtube.com') || 
        src.includes('youtu.be') || 
        src.includes('vimeo.com') ||
        src.includes('embed')
      );
    });
    
    expect(hasVideoIframe).toBe(true);
  });

  test('debe incluir al menos un iframe con contenido web externo', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const iframes = document.querySelectorAll('iframe');
    
    const hasWebIframe = Array.from(iframes).some(iframe => {
      const src = iframe.getAttribute('src');
      return src && (
        src.includes('google.com/maps') || 
        src.includes('wikipedia.org') || 
        src.includes('maps.google.com') ||
        src.startsWith('https://')
      );
    });
    
    expect(hasWebIframe).toBe(true);
  });

  test('al menos un iframe debe usar loading="lazy" para optimización', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const iframes = document.querySelectorAll('iframe');
    
    const hasLazyLoading = Array.from(iframes).some(iframe => {
      return iframe.getAttribute('loading') === 'lazy';
    });
    
    expect(hasLazyLoading).toBe(true);
  });

  test('las URLs de los iframes deben ser seguras (HTTPS)', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const iframes = document.querySelectorAll('iframe');
    
    expect(iframes.length).toBeGreaterThan(0);
    
    iframes.forEach(iframe => {
      const src = iframe.getAttribute('src');
      if (src && src.startsWith('http')) {
        expect(src).toMatch(/^https:\/\//);
      }
    });
  });

  test('debe seguir buenas prácticas de estructura HTML', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Verificar que tiene DOCTYPE
    expect(content).toMatch(/<!DOCTYPE\s+html>/i);
    
    // Verificar que tiene lang en html
    expect(content).toMatch(/<html[^>]*lang\s*=\s*["'][^"']*["']/i);
    
    // Verificar que tiene charset UTF-8
    expect(content).toMatch(/<meta[^>]*charset\s*=\s*["']?UTF-8["']?/i);
    
    // Verificar que tiene viewport meta tag
    expect(content).toMatch(/<meta[^>]*name\s*=\s*["']viewport["'][^>]*>/i);
  });
});
