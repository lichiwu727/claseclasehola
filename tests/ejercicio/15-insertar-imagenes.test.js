const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

describe('Ejercicio 15: Insertar imágenes con atributos completos', () => {
  const rootPath = path.join(__dirname, '../../');
  const ejercicioPath = path.join(rootPath, 'docs', 'ejercicio-15');
  const indexPath = path.join(ejercicioPath, 'index.html');
  const galeriaPath = path.join(ejercicioPath, 'galeria.html');
  const imagesPath = path.join(ejercicioPath, 'images');
  
  // Tests para estructura de carpetas
  test('La carpeta docs/ejercicio-15 debe existir', () => {
    expect(fs.existsSync(ejercicioPath)).toBe(true);
    const stats = fs.statSync(ejercicioPath);
    expect(stats.isDirectory()).toBe(true);
  });

  test('La carpeta docs/ejercicio-15/images debe existir', () => {
    expect(fs.existsSync(imagesPath)).toBe(true);
    const stats = fs.statSync(imagesPath);
    expect(stats.isDirectory()).toBe(true);
  });

  // Tests para index.html
  test('El archivo docs/ejercicio-15/index.html debe existir', () => {
    expect(fs.existsSync(indexPath)).toBe(true);
    const stats = fs.statSync(indexPath);
    expect(stats.isFile()).toBe(true);
  });

  test('index.html debe tener estructura HTML5 básica completa', () => {
    expect(fs.existsSync(indexPath)).toBe(true);
    const content = fs.readFileSync(indexPath, 'utf8');
    
    expect(content).toMatch(/<!DOCTYPE\s+html>/i);
    expect(content).toMatch(/<html[^>]*>/i);
    expect(content).toMatch(/<head[^>]*>/i);
    expect(content).toMatch(/<\/head>/i);
    expect(content).toMatch(/<body[^>]*>/i);
    expect(content).toMatch(/<\/body>/i);
    expect(content).toMatch(/<\/html>/i);
  });

  test('index.html debe tener título', () => {
    const content = fs.readFileSync(indexPath, 'utf8');
    expect(content).toMatch(/<title[^>]*>.*<\/title>/i);
  });

  test('index.html debe contener un encabezado principal (h1)', () => {
    const content = fs.readFileSync(indexPath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    expect(document.querySelector('h1')).toBeTruthy();
  });

  test('index.html debe contener al menos un párrafo', () => {
    const content = fs.readFileSync(indexPath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    expect(document.querySelector('p')).toBeTruthy();
  });

  test('index.html debe contener un enlace a galeria.html', () => {
    const content = fs.readFileSync(indexPath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const links = document.querySelectorAll('a');
    
    expect(links.length).toBeGreaterThan(0);
    
    const galeriaLink = Array.from(links).find(link => {
      const href = link.getAttribute('href');
      return href === 'galeria.html' || href === './galeria.html';
    });
    
    expect(galeriaLink).toBeTruthy();
    expect(galeriaLink.textContent.trim().length).toBeGreaterThan(0);
  });

  // Tests para galeria.html
  test('El archivo docs/ejercicio-15/galeria.html debe existir', () => {
    expect(fs.existsSync(galeriaPath)).toBe(true);
    const stats = fs.statSync(galeriaPath);
    expect(stats.isFile()).toBe(true);
  });

  test('galeria.html debe tener estructura HTML5 básica completa', () => {
    expect(fs.existsSync(galeriaPath)).toBe(true);
    const content = fs.readFileSync(galeriaPath, 'utf8');
    
    expect(content).toMatch(/<!DOCTYPE\s+html>/i);
    expect(content).toMatch(/<html[^>]*>/i);
    expect(content).toMatch(/<head[^>]*>/i);
    expect(content).toMatch(/<\/head>/i);
    expect(content).toMatch(/<body[^>]*>/i);
    expect(content).toMatch(/<\/body>/i);
    expect(content).toMatch(/<\/html>/i);
  });

  test('galeria.html debe tener título', () => {
    const content = fs.readFileSync(galeriaPath, 'utf8');
    expect(content).toMatch(/<title[^>]*>.*<\/title>/i);
  });

  test('galeria.html debe contener exactamente 6 imágenes', () => {
    const content = fs.readFileSync(galeriaPath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const images = document.querySelectorAll('img');
    
    expect(images.length).toBe(6);
  });

  test('Todas las imágenes deben tener el atributo alt', () => {
    const content = fs.readFileSync(galeriaPath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const images = document.querySelectorAll('img');
    
    expect(images.length).toBeGreaterThan(0);
    
    images.forEach((img, index) => {
      expect(img.hasAttribute('alt')).toBe(true);
      expect(img.getAttribute('alt')).toBeTruthy();
      expect(img.getAttribute('alt').trim().length).toBeGreaterThan(0);
    });
  });

  test('Todas las imágenes deben tener el atributo width', () => {
    const content = fs.readFileSync(galeriaPath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const images = document.querySelectorAll('img');
    
    expect(images.length).toBeGreaterThan(0);
    
    images.forEach((img, index) => {
      expect(img.hasAttribute('width')).toBe(true);
      const width = img.getAttribute('width');
      expect(width).toBeTruthy();
      expect(parseInt(width)).toBeGreaterThan(0);
    });
  });

  test('Todas las imágenes deben tener el atributo height', () => {
    const content = fs.readFileSync(galeriaPath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const images = document.querySelectorAll('img');
    
    expect(images.length).toBeGreaterThan(0);
    
    images.forEach((img, index) => {
      expect(img.hasAttribute('height')).toBe(true);
      const height = img.getAttribute('height');
      expect(height).toBeTruthy();
      expect(parseInt(height)).toBeGreaterThan(0);
    });
  });

  test('Todas las imágenes deben tener el atributo title', () => {
    const content = fs.readFileSync(galeriaPath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const images = document.querySelectorAll('img');
    
    expect(images.length).toBeGreaterThan(0);
    
    images.forEach((img, index) => {
      expect(img.hasAttribute('title')).toBe(true);
      expect(img.getAttribute('title')).toBeTruthy();
      expect(img.getAttribute('title').trim().length).toBeGreaterThan(0);
    });
  });

  test('Todas las imágenes deben usar rutas relativas', () => {
    const content = fs.readFileSync(galeriaPath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const images = document.querySelectorAll('img');
    
    expect(images.length).toBeGreaterThan(0);
    
    images.forEach((img, index) => {
      const src = img.getAttribute('src');
      expect(src).toBeTruthy();
      
      // Debe usar ruta relativa que empiece con images/
      expect(src).toMatch(/^images\//);
      
      // No debe usar rutas absolutas del sistema
      expect(src).not.toMatch(/^[A-Z]:\\/);
      expect(src).not.toMatch(/^\/[^\/]/);
      
      // No debe tener espacios en las rutas
      expect(src).not.toMatch(/\s/);
    });
  });

  test('Todas las imágenes deben estar dentro de elementos figure', () => {
    const content = fs.readFileSync(galeriaPath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const images = document.querySelectorAll('img');
    const figures = document.querySelectorAll('figure');
    
    expect(images.length).toBeGreaterThan(0);
    expect(figures.length).toBe(images.length);
    
    images.forEach((img, index) => {
      // Verificar que la imagen esté dentro de un figure
      const parent = img.closest('figure');
      expect(parent).toBeTruthy();
    });
  });

  test('Cada figure debe contener un figcaption', () => {
    const content = fs.readFileSync(galeriaPath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const figures = document.querySelectorAll('figure');
    
    expect(figures.length).toBeGreaterThan(0);
    
    figures.forEach((figure, index) => {
      const figcaption = figure.querySelector('figcaption');
      expect(figcaption).toBeTruthy();
      expect(figcaption.textContent.trim().length).toBeGreaterThan(0);
    });
  });

  test('Las imágenes deben usar extensiones web estándar', () => {
    const content = fs.readFileSync(galeriaPath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const images = document.querySelectorAll('img');
    
    const validExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];
    
    images.forEach((img, index) => {
      const src = img.getAttribute('src');
      const ext = path.extname(src).toLowerCase();
      expect(validExtensions).toContain(ext);
    });
  });

  test('Debe existir al menos un archivo de imagen por cada extensión mencionada en la galería', () => {
    if (fs.existsSync(imagesPath)) {
      const files = fs.readdirSync(imagesPath);
      const imageFiles = files.filter(file => {
        const ext = path.extname(file).toLowerCase();
        return ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'].includes(ext);
      });
      
      // Debe haber al menos 6 archivos de imagen
      expect(imageFiles.length).toBeGreaterThanOrEqual(6);
    }
  });

  test('galeria.html debe contener un encabezado principal', () => {
    const content = fs.readFileSync(galeriaPath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    expect(document.querySelector('h1')).toBeTruthy();
  });

  test('galeria.html debe contener un enlace de regreso a index.html', () => {
    const content = fs.readFileSync(galeriaPath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    const links = document.querySelectorAll('a');
    
    expect(links.length).toBeGreaterThan(0);
    
    const indexLink = Array.from(links).find(link => {
      const href = link.getAttribute('href');
      return href === 'index.html' || href === './index.html';
    });
    
    expect(indexLink).toBeTruthy();
    expect(indexLink.textContent.trim().length).toBeGreaterThan(0);
  });

  test('Los enlaces de navegación deben usar rutas relativas válidas', () => {
    // Verificar enlace en index.html
    const indexContent = fs.readFileSync(indexPath, 'utf8');
    const indexDom = new JSDOM(indexContent);
    const indexDoc = indexDom.window.document;
    const indexLinks = indexDoc.querySelectorAll('a[href*="galeria"]');
    
    indexLinks.forEach(link => {
      const href = link.getAttribute('href');
      expect(href).toMatch(/^(\.\/)?galeria\.html$/);
    });
    
    // Verificar enlace en galeria.html
    const galeriaContent = fs.readFileSync(galeriaPath, 'utf8');
    const galeriaDom = new JSDOM(galeriaContent);
    const galeriaDoc = galeriaDom.window.document;
    const galeriaLinks = galeriaDoc.querySelectorAll('a[href*="index"]');
    
    galeriaLinks.forEach(link => {
      const href = link.getAttribute('href');
      expect(href).toMatch(/^(\.\/)?index\.html$/);
    });
  });
});
