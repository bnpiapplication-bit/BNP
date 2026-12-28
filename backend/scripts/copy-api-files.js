const fs = require('fs');
const path = require('path');

const srcApi = path.join(__dirname, '..', 'src', 'api');
const distApi = path.join(__dirname, '..', 'dist', 'src', 'api');

if (fs.existsSync(srcApi)) {
  fs.readdirSync(srcApi).forEach((apiDir) => {
    ['controllers', 'routes', 'services'].forEach((sub) => {
      const srcSub = path.join(srcApi, apiDir, sub);
      const distSub = path.join(distApi, apiDir, sub);
      if (fs.existsSync(srcSub)) {
        fs.mkdirSync(distSub, { recursive: true });
        fs.readdirSync(srcSub).forEach((file) => {
          if (file.endsWith('.js')) {
            fs.copyFileSync(path.join(srcSub, file), path.join(distSub, file));
          }
        });
      }
    });
  });
  console.log('✅ Synchronized API controllers, routes, and services to dist.');
}
