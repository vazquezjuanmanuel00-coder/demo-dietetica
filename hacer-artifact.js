// Genera artifact.html a partir de index.html.
// El artifact ya trae su propio <head>, así que sacamos las etiquetas de afuera
// y dejamos title + style + contenido + script. index.html sigue siendo la fuente.
const fs = require('fs');
const ruta = __dirname + '/';

const html = fs.readFileSync(ruta + 'index.html', 'utf8');

const cuerpo = html
  .slice(html.indexOf('<title>'))
  .replace('</head>', '')
  .replace('<body>', '')
  .replace('</body>', '')
  .replace('</html>', '')
  // en la galería de artifacts el título es el nombre a secas, sin el bajada del <title> de SEO
  .replace(/<title>[^<]*<\/title>/, '<title>DIETETICSJU</title>')
  .trim();

const salida = '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' + cuerpo + '\n';

for (const etiqueta of ['<!doctype', '<html', '<head>', '<body>', '</body>', '</html>']) {
  if (salida.toLowerCase().includes(etiqueta)) throw new Error('quedó una etiqueta de afuera: ' + etiqueta);
}
if (!salida.includes('<title>')) throw new Error('falta el <title>');

fs.writeFileSync(ruta + 'artifact.html', salida);
console.log('artifact.html generado —', salida.length, 'caracteres');
