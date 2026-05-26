const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

(async () => {
  try {
    console.log('🚀 Iniciando generación de PDF...');

    const browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();

    // Ruta del archivo HTML
    const htmlPath = path.join(__dirname, '..', 'Documentacion_Lista_Tareas.html');
    const fileUrl = `file://${htmlPath.replace(/\\/g, '/')}`;

    console.log('📄 Cargando HTML...');
    await page.goto(fileUrl, { waitUntil: 'networkidle2' });

    // Ruta de salida del PDF
    const pdfPath = path.join(__dirname, '..', 'Documentacion_Lista_Tareas.pdf');

    console.log('🖨️  Generando PDF...');
    await page.pdf({
      path: pdfPath,
      format: 'A4',
      margin: {
        top: '20px',
        right: '20px',
        bottom: '20px',
        left: '20px'
      },
      printBackground: true,
      preferCSSPageSize: true
    });

    await browser.close();

    console.log('✅ PDF generado exitosamente en:');
    console.log(`   ${pdfPath}`);
    console.log('\n📊 Información del archivo:');
    const stats = fs.statSync(pdfPath);
    console.log(`   Tamaño: ${(stats.size / 1024).toFixed(2)} KB`);

  } catch (error) {
    console.error('❌ Error al generar PDF:', error.message);
    process.exit(1);
  }
})();
