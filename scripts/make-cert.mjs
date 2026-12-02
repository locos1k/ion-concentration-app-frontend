import { execSync } from 'node:child_process';
import { writeFileSync, unlinkSync } from 'node:fs';

// Leaf-сертификат привязан к IP ноутбука. В другой сети (универ) IP меняется,
// поэтому перевыпускаем cert на текущий IP тем же CA (ca.crt/ca.key).
// CA на телефоне уже доверен — профиль заново устанавливать не нужно.
const ip = execSync('ipconfig getifaddr en0').toString().trim();
if (!ip) throw new Error('Не удалось определить IP en0');

const san =
  `subjectAltName=DNS:localhost,IP:127.0.0.1,IP:${ip}\n` +
  'basicConstraints=CA:FALSE\n' +
  'keyUsage=digitalSignature,keyEncipherment\n' +
  'extendedKeyUsage=serverAuth\n';

writeFileSync('certs/san.ext', san);
execSync('openssl req -new -key certs/cert.key -subj "/CN=ion-concentration-app" -out certs/cert.csr');
execSync(
  'openssl x509 -req -in certs/cert.csr -CA certs/ca.crt -CAkey certs/ca.key ' +
    '-CAcreateserial -days 365 -extfile certs/san.ext -out certs/cert.crt',
);
unlinkSync('certs/cert.csr');
unlinkSync('certs/san.ext');

console.log(`Сертификат перевыпущен для IP ${ip}. Перезапусти npm run dev.`);