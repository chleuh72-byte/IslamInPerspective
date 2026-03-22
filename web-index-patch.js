const fs = require('fs');
const path = 'dist/index.html';
let html = fs.readFileSync(path, 'utf8');
if (!html.includes('google-adsense-account')) {
  html = html.replace('<head>', '<head><meta name="google-adsense-account" content="ca-pub-3921970243149272">');
  fs.writeFileSync(path, html);
  console.log('OK adsense ajoute');
} else {
  console.log('Deja present');
}
