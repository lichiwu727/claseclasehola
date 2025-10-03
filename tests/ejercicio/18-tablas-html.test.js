const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

describe('Ejercicio 18: Uso de tablas HTML', () => {
  const rootPath = path.join(__dirname, '../../');
  const exercisePath = path.join(rootPath, 'docs', 'ejercicio-18');
  const tablePath = path.join(exercisePath, 'tabla.html');
  
  test('La carpeta docs/ejercicio-18 debe existir', () => {
    expect(fs.existsSync(exercisePath)).toBe(true);
    
    const stats = fs.statSync(exercisePath);
    expect(stats.isDirectory()).toBe(true);
  });
  
  test('El archivo docs/ejercicio-18/tabla.html debe existir', () => {
    expect(fs.existsSync(tablePath)).toBe(true);
    
    const stats = fs.statSync(tablePath);
    expect(stats.isFile()).toBe(true);
  });

  test('El archivo tabla.html debe tener estructura HTML básica', () => {
    expect(fs.existsSync(tablePath)).toBe(true);
    
    const content = fs.readFileSync(tablePath, 'utf8');
    
    expect(content).toMatch(/<!DOCTYPE\s+html>/i);
    expect(content).toMatch(/<html[^>]*>/i);
    expect(content).toMatch(/<head[^>]*>/i);
    expect(content).toMatch(/<\/head>/i);
    expect(content).toMatch(/<body[^>]*>/i);
    expect(content).toMatch(/<\/body>/i);
    expect(content).toMatch(/<\/html>/i);
  });

  test('El archivo tabla.html debe tener título', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    expect(content).toMatch(/<title[^>]*>.*<\/title>/i);
  });

  test('tabla.html debe contener un encabezado principal', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    expect(content).toMatch(/<h1[^>]*>.*Datos de Estudiantes de Informática.*<\/h1>/i);
  });

  test('tabla.html debe contener una tabla con border="1"', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    expect(content).toMatch(/<table[^>]*border\s*=\s*["']1["'][^>]*>/i);
    expect(content).toMatch(/<\/table>/i);
  });

  test('La tabla debe tener un caption', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    expect(content).toMatch(/<caption[^>]*>.*Listado de estudiantes del curso de Desarrollo Web.*<\/caption>/i);
  });

  test('La tabla debe tener un thead con encabezados correctos', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const thead = document.querySelector('thead');
    expect(thead).not.toBeNull();
    
    const thElements = thead.querySelectorAll('th');
    expect(thElements.length).toBeGreaterThanOrEqual(5);
    
    const headerTexts = Array.from(thElements).map(th => th.textContent.trim().toLowerCase());
    expect(headerTexts).toEqual(expect.arrayContaining(['id', 'nombre', 'apellido', 'edad', 'especialidad']));
  });

  test('La tabla debe tener un tbody con al menos 5 filas de datos', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const tbody = document.querySelector('tbody');
    expect(tbody).not.toBeNull();
    
    const rows = tbody.querySelectorAll('tr');
    expect(rows.length).toBeGreaterThanOrEqual(5);
    
    // Verificar que cada fila tiene el número correcto de celdas
    rows.forEach(row => {
      const cells = row.querySelectorAll('td');
      expect(cells.length).toBe(5); // ID, Nombre, Apellido, Edad, Especialidad
    });
  });

  test('Los datos deben incluir especialidades relacionadas con informática', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const tbody = document.querySelector('tbody');
    const cells = tbody.querySelectorAll('td');
    const cellTexts = Array.from(cells).map(td => td.textContent.trim().toLowerCase());
    
    const informaticsTerms = [
      'desarrollo web', 'bases de datos', 'programación', 
      'redes', 'ciberseguridad', 'informática'
    ];
    
    const hasInformaticsContent = informaticsTerms.some(term => 
      cellTexts.some(text => text.includes(term))
    );
    
    expect(hasInformaticsContent).toBe(true);
  });

  test('La tabla debe usar elementos th para encabezados y td para datos', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    // Verificar que hay elementos th en thead
    const theadThs = document.querySelectorAll('thead th');
    expect(theadThs.length).toBeGreaterThanOrEqual(5);
    
    // Verificar que hay elementos td en tbody
    const tbodyTds = document.querySelectorAll('tbody td');
    expect(tbodyTds.length).toBeGreaterThanOrEqual(25); // 5 filas × 5 columnas
    
    // Verificar que no hay th en tbody (buena práctica)
    const tbodyThs = document.querySelectorAll('tbody th');
    expect(tbodyThs.length).toBe(0);
  });
});
