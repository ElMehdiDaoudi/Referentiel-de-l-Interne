const fs = require('fs');
const files = ['index.html', 'medicaments.html', 'ordonnances.html', 'pathologies.html'];

for (const file of files) {
  // Read as buffer to detect BOM
  const buf = fs.readFileSync(file);
  let text;
  
  // Check for UTF-16 LE BOM (FF FE)
  if (buf[0] === 0xFF && buf[1] === 0xFE) {
    text = buf.toString('utf16le').replace(/^\uFEFF/, '');
    console.log(file + ': was UTF-16 LE, converting...');
  }
  // Check for UTF-8 BOM (EF BB BF)
  else if (buf[0] === 0xEF && buf[1] === 0xBB && buf[2] === 0xBF) {
    text = buf.slice(3).toString('utf8');
    console.log(file + ': had UTF-8 BOM, stripping...');
  }
  else {
    text = buf.toString('utf8');
    console.log(file + ': already UTF-8 (no BOM)');
  }

  // Write back as clean UTF-8 without BOM
  fs.writeFileSync(file, text, { encoding: 'utf8' });
}
console.log('Done: all files saved as UTF-8 without BOM.');
