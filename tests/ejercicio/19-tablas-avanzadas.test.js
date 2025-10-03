const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

describe('Ejercicio 19: Tablas HTML avanzadas con combinación de celdas', () => {
  const rootPath = path.join(__dirname, '../../');
  const exercisePath = path.join(rootPath, 'docs', 'ejercicio-19');
  const tablePath = path.join(exercisePath, 'tabla-avanzada.html');
  
  test('La carpeta docs/ejercicio-19 debe existir', () => {
    expect(fs.existsSync(exercisePath)).toBe(true);
    
    const stats = fs.statSync(exercisePath);
    expect(stats.isDirectory()).toBe(true);
  });
  
  test('El archivo docs/ejercicio-19/tabla-avanzada.html debe existir', () => {
    expect(fs.existsSync(tablePath)).toBe(true);
    
    const stats = fs.statSync(tablePath);
    expect(stats.isFile()).toBe(true);
  });

  test('El archivo tabla-avanzada.html debe tener estructura HTML básica', () => {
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

  test('El archivo tabla-avanzada.html debe tener título', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    expect(content).toMatch(/<title[^>]*>.*<\/title>/i);
  });

  test('tabla-avanzada.html debe contener un encabezado principal', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    expect(content).toMatch(/<h1[^>]*>.*Horario de Clases de Informática.*<\/h1>/i);
  });

  test('tabla-avanzada.html debe contener una tabla con border="1"', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    expect(content).toMatch(/<table[^>]*border\s*=\s*["']1["'][^>]*>/i);
    expect(content).toMatch(/<\/table>/i);
  });

  test('La tabla debe tener un caption con el texto correcto', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    expect(content).toMatch(/<caption[^>]*>.*Horario semanal de materias de informática - Semestre 2025.*<\/caption>/i);
  });

  test('La tabla debe tener un thead con encabezados de columna correctos', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const thead = document.querySelector('thead');
    expect(thead).not.toBeNull();
    
    const thElements = thead.querySelectorAll('th');
    expect(thElements.length).toBeGreaterThanOrEqual(6);
    
    const headerTexts = Array.from(thElements).map(th => th.textContent.trim().toLowerCase());
    expect(headerTexts).toEqual(expect.arrayContaining(['hora', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes']));
  });

  test('La tabla debe tener un tbody con al menos 5 filas', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const tbody = document.querySelector('tbody');
    expect(tbody).not.toBeNull();
    
    const rows = tbody.querySelectorAll('tr');
    expect(rows.length).toBeGreaterThanOrEqual(5);
  });

  test('La tabla debe tener encabezados de fila (th) para las horas', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const tbody = document.querySelector('tbody');
    const rows = tbody.querySelectorAll('tr');
    
    // Verificar que al menos 3 filas tengan th como primer elemento (encabezado de fila)
    let rowHeadersCount = 0;
    rows.forEach(row => {
      const firstCell = row.querySelector('th');
      if (firstCell && firstCell.textContent.match(/\d{1,2}:\d{2}/)) {
        rowHeadersCount++;
      }
    });
    
    expect(rowHeadersCount).toBeGreaterThanOrEqual(3);
  });

  test('La tabla debe tener al menos una celda con colspan', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const cellsWithColspan = document.querySelectorAll('td[colspan], th[colspan]');
    expect(cellsWithColspan.length).toBeGreaterThanOrEqual(1);
    
    // Verificar que al menos una celda combine 2 o más columnas
    const hasValidColspan = Array.from(cellsWithColspan).some(cell => {
      const colspan = parseInt(cell.getAttribute('colspan'));
      return colspan >= 2;
    });
    
    expect(hasValidColspan).toBe(true);
  });

  test('La tabla debe tener al menos una celda con rowspan', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const cellsWithRowspan = document.querySelectorAll('td[rowspan], th[rowspan]');
    expect(cellsWithRowspan.length).toBeGreaterThanOrEqual(1);
    
    // Verificar que al menos una celda combine 2 o más filas
    const hasValidRowspan = Array.from(cellsWithRowspan).some(cell => {
      const rowspan = parseInt(cell.getAttribute('rowspan'));
      return rowspan >= 2;
    });
    
    expect(hasValidRowspan).toBe(true);
  });

  test('La tabla debe tener al menos una celda que combine tanto filas como columnas', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const cellsWithBoth = document.querySelectorAll('td[colspan][rowspan], th[colspan][rowspan]');
    expect(cellsWithBoth.length).toBeGreaterThanOrEqual(1);
    
    // Verificar que tenga valores válidos para ambos atributos
    const hasValidBoth = Array.from(cellsWithBoth).some(cell => {
      const colspan = parseInt(cell.getAttribute('colspan'));
      const rowspan = parseInt(cell.getAttribute('rowspan'));
      return colspan >= 2 && rowspan >= 2;
    });
    
    expect(hasValidBoth).toBe(true);
  });

  test('Los datos deben incluir materias relacionadas con informática', () => {
    const content = fs.readFileSync(tablePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const tbody = document.querySelector('tbody');
    const cells = tbody.querySelectorAll('td, th');
    const cellTexts = Array.from(cells).map(cell => cell.textContent.trim().toLowerCase());
    
    const informaticsTerms = [
      'programación', 'bases de datos', 'algoritmos', 'redes', 
      'desarrollo', 'ciberseguridad', 'laboratorio', 'web',
      'móvil', 'informática', 'receso'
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
    expect(theadThs.length).toBeGreaterThanOrEqual(6);
    
    // Verificar que hay elementos td en tbody
    const tbodyTds = document.querySelectorAll('tbody td');
    expect(tbodyTds.length).toBeGreaterThanOrEqual(10);
    
    // Verificar que hay elementos th en tbody (para encabezados de fila)
    const tbodyThs = document.querySelectorAll('tbody th');
    expect(tbodyThs.length).toBeGreaterThanOrEqual(3);
  });
});
