const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

describe('Ejercicio 16: Contenido de Audio y Video en HTML', () => {
  const rootPath = path.join(__dirname, '../../');
  const filePath = path.join(rootPath, 'docs', 'ejercicio-16', 'multimedia.html');
  const mediaPath = path.join(rootPath, 'docs', 'ejercicio-16', 'media');
  const audioPath = path.join(mediaPath, 'audio');
  const videoPath = path.join(mediaPath, 'video');

  test('La carpeta docs/ejercicio-16 debe existir', () => {
    const exercisePath = path.join(rootPath, 'docs', 'ejercicio-16');
    expect(fs.existsSync(exercisePath)).toBe(true);
    const stats = fs.statSync(exercisePath);
    expect(stats.isDirectory()).toBe(true);
  });

  test('La carpeta media debe existir', () => {
    expect(fs.existsSync(mediaPath)).toBe(true);
    const stats = fs.statSync(mediaPath);
    expect(stats.isDirectory()).toBe(true);
  });

  test('La carpeta media/audio debe existir', () => {
    expect(fs.existsSync(audioPath)).toBe(true);
    const stats = fs.statSync(audioPath);
    expect(stats.isDirectory()).toBe(true);
  });

  test('La carpeta media/video debe existir', () => {
    expect(fs.existsSync(videoPath)).toBe(true);
    const stats = fs.statSync(videoPath);
    expect(stats.isDirectory()).toBe(true);
  });

  test('El archivo multimedia.html debe existir', () => {
    expect(fs.existsSync(filePath)).toBe(true);
    const stats = fs.statSync(filePath);
    expect(stats.isFile()).toBe(true);
  });

  test('El archivo multimedia.html debe tener estructura HTML5 básica', () => {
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

  test('El archivo multimedia.html debe tener título', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    expect(content).toMatch(/<title[^>]*>.*<\/title>/i);
  });

  test('Debe contener encabezado principal "Centro Multimedia"', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const h1Elements = document.querySelectorAll('h1');
    expect(h1Elements.length).toBeGreaterThan(0);
    
    const hasCorrectTitle = Array.from(h1Elements).some(h1 => 
      h1.textContent.toLowerCase().includes('centro multimedia')
    );
    expect(hasCorrectTitle).toBe(true);
  });

  test('Debe contener sección de audio con encabezado de nivel 2', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const h2Elements = document.querySelectorAll('h2');
    const hasAudioSection = Array.from(h2Elements).some(h2 => 
      h2.textContent.toLowerCase().includes('contenido de audio') ||
      h2.textContent.toLowerCase().includes('audio')
    );
    expect(hasAudioSection).toBe(true);
  });

  test('Debe contener sección de video con encabezado de nivel 2', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const h2Elements = document.querySelectorAll('h2');
    const hasVideoSection = Array.from(h2Elements).some(h2 => 
      h2.textContent.toLowerCase().includes('contenido de video') ||
      h2.textContent.toLowerCase().includes('video')
    );
    expect(hasVideoSection).toBe(true);
  });

  test('Debe contener al menos un elemento <audio> con controls', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const audioElements = document.querySelectorAll('audio');
    expect(audioElements.length).toBeGreaterThan(0);
    
    const hasControls = Array.from(audioElements).some(audio => 
      audio.hasAttribute('controls')
    );
    expect(hasControls).toBe(true);
  });

  test('El elemento <audio> debe tener múltiples fuentes', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const audioElements = document.querySelectorAll('audio');
    expect(audioElements.length).toBeGreaterThan(0);
    
    let hasMultipleSources = false;
    audioElements.forEach(audio => {
      const sources = audio.querySelectorAll('source');
      if (sources.length >= 2) {
        hasMultipleSources = true;
      }
    });
    expect(hasMultipleSources).toBe(true);
  });

  test('Debe contener fuentes de audio en formato MP3 y OGG', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const sources = document.querySelectorAll('audio source');
    const srcValues = Array.from(sources).map(source => source.getAttribute('src'));
    
    const hasMp3 = srcValues.some(src => src && src.includes('.mp3'));
    const hasOgg = srcValues.some(src => src && src.includes('.ogg'));
    
    expect(hasMp3).toBe(true);
    expect(hasOgg).toBe(true);
  });

  test('Debe contener al menos un elemento <video> con controls', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const videoElements = document.querySelectorAll('video');
    expect(videoElements.length).toBeGreaterThan(0);
    
    const hasControls = Array.from(videoElements).some(video => 
      video.hasAttribute('controls')
    );
    expect(hasControls).toBe(true);
  });

  test('El elemento <video> debe tener dimensiones especificadas', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const videoElements = document.querySelectorAll('video');
    expect(videoElements.length).toBeGreaterThan(0);
    
    const hasDimensions = Array.from(videoElements).some(video => 
      video.hasAttribute('width') && video.hasAttribute('height')
    );
    expect(hasDimensions).toBe(true);
  });

  test('El elemento <video> debe tener múltiples fuentes', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const videoElements = document.querySelectorAll('video');
    expect(videoElements.length).toBeGreaterThan(0);
    
    let hasMultipleSources = false;
    videoElements.forEach(video => {
      const sources = video.querySelectorAll('source');
      if (sources.length >= 2) {
        hasMultipleSources = true;
      }
    });
    expect(hasMultipleSources).toBe(true);
  });

  test('Debe contener fuentes de video en formato MP4 y WebM', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const sources = document.querySelectorAll('video source');
    const srcValues = Array.from(sources).map(source => source.getAttribute('src'));
    
    const hasMp4 = srcValues.some(src => src && src.includes('.mp4'));
    const hasWebM = srcValues.some(src => src && src.includes('.webm'));
    
    expect(hasMp4).toBe(true);
    expect(hasWebM).toBe(true);
  });

  test('Al menos un elemento <video> debe tener atributo poster', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const videoElements = document.querySelectorAll('video');
    const hasPoster = Array.from(videoElements).some(video => 
      video.hasAttribute('poster')
    );
    expect(hasPoster).toBe(true);
  });

  test('Debe contener contenido de respaldo en elementos multimedia', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const audioElements = document.querySelectorAll('audio');
    const videoElements = document.querySelectorAll('video');
    
    let hasFallbackContent = false;
    
    // Verificar contenido de respaldo en audio
    audioElements.forEach(audio => {
      if (audio.textContent.trim().length > 0) {
        hasFallbackContent = true;
      }
    });
    
    // Verificar contenido de respaldo en video
    videoElements.forEach(video => {
      if (video.textContent.trim().length > 0) {
        hasFallbackContent = true;
      }
    });
    
    expect(hasFallbackContent).toBe(true);
  });

  test('Debe contener al menos un elemento con preload configurado', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const mediaElements = document.querySelectorAll('audio, video');
    const hasPreload = Array.from(mediaElements).some(element => 
      element.hasAttribute('preload')
    );
    expect(hasPreload).toBe(true);
  });

  test('Las rutas de archivos multimedia deben usar la estructura correcta', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const audioSources = document.querySelectorAll('audio source');
    const videoSources = document.querySelectorAll('video source');
    
    // Verificar rutas de audio
    let hasCorrectAudioPath = false;
    audioSources.forEach(source => {
      const src = source.getAttribute('src');
      if (src && src.includes('media/audio/')) {
        hasCorrectAudioPath = true;
      }
    });
    
    // Verificar rutas de video
    let hasCorrectVideoPath = false;
    videoSources.forEach(source => {
      const src = source.getAttribute('src');
      if (src && src.includes('media/video/')) {
        hasCorrectVideoPath = true;
      }
    });
    
    expect(hasCorrectAudioPath).toBe(true);
    expect(hasCorrectVideoPath).toBe(true);
  });

  test('Debe contener párrafos descriptivos', () => {
    const content = fs.readFileSync(filePath, 'utf8');
    const dom = new JSDOM(content);
    const document = dom.window.document;
    
    const paragraphs = document.querySelectorAll('p');
    expect(paragraphs.length).toBeGreaterThan(0);
  });
});
