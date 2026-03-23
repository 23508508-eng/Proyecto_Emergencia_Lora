const { SerialPort } = require('serialport');
const { ReadlineParser } = require('@serialport/parser-readline');

// 1. Conectarnos al puerto de tu Receptor (Asegúrate de que sea COM3)
const puerto = new SerialPort({
  path: 'COM3',
  baudRate: 9600
});

// 2. Crear un "traductor" para leer los mensajes línea por línea
const parser = puerto.pipe(new ReadlineParser({ delimiter: '\r\n' }));

// 3. Aviso cuando la conexión USB es exitosa
puerto.on('open', () => {
  console.log('✅ Conectado al COM3.');
  console.log('🎧 Servidor Node.js escuchando emergencias por radio...');
});

// 4. LA MAGIA: ¿Qué pasa cuando llega un mensaje?
parser.on('data', (datos) => {
  console.log('\n----------------------------------------');
  console.log(`📡 ¡MENSAJE DE RADIO RECIBIDO!: ${datos}`);
  
  // Aquí identificamos si es un mensaje de pánico
  if (datos.includes('TYPE:SOS')) {
    console.log('🚨 ALERTA ROJA: Se presionó el botón de pánico.');
    console.log('➡️ Siguiente paso: Guardar en Base de Datos / Enviar WhatsApp / Alarma en Web');
  }
  console.log('----------------------------------------\n');
});

// 5. Por si algo sale mal (ej. si desconectas el cable por accidente)
puerto.on('error', (err) => {
  console.error('❌ Error en el puerto USB: ', err.message);
});