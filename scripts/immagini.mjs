// Ricava da public/lampada.png l'icona del sito e l'immagine di anteprima.
// Si esegue a mano quando cambia il logo: "npm run immagini". I risultati sono nel repository.
import sharp from 'sharp';

const LOGO = 'public/lampada.png';

await sharp(LOGO).resize(48, 48).png().toFile('public/favicon.png');
await sharp(LOGO).resize(180, 180).png().toFile('public/apple-touch-icon.png');

// Il fondo dell'anteprima è il colore del pixel d'angolo del logo, così il quadrato non si vede.
const [r, g, b] = await sharp(LOGO).extract({ left: 0, top: 0, width: 1, height: 1 }).raw().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: { r, g, b } } })
  .composite([{ input: await sharp(LOGO).resize(560, 560).toBuffer(), gravity: 'center' }])
  .png()
  .toFile('public/anteprima.png');
