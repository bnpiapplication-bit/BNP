const fs = require('fs');
const path = require('path');

const apiDir = path.join(__dirname, '..', 'src', 'api');
const apis = fs.readdirSync(apiDir).filter(f => fs.statSync(path.join(apiDir, f)).isDirectory());

apis.forEach(api => {
  // controller
  const ctrlDir = path.join(apiDir, api, 'controllers');
  if (fs.existsSync(ctrlDir)) {
    fs.writeFileSync(
      path.join(ctrlDir, `${api}.ts`),
      `import { factories } from '@strapi/strapi';\n\nexport default factories.createCoreController('api::${api}.${api}');\n`
    );
  }
  // router
  const routeDir = path.join(apiDir, api, 'routes');
  if (fs.existsSync(routeDir)) {
    fs.writeFileSync(
      path.join(routeDir, `${api}.ts`),
      `import { factories } from '@strapi/strapi';\n\nexport default factories.createCoreRouter('api::${api}.${api}');\n`
    );
  }
  // service
  const srvDir = path.join(apiDir, api, 'services');
  if (fs.existsSync(srvDir)) {
    fs.writeFileSync(
      path.join(srvDir, `${api}.ts`),
      `import { factories } from '@strapi/strapi';\n\nexport default factories.createCoreService('api::${api}.${api}');\n`
    );
  }
});

console.log('✅ Generated TypeScript controllers, routes, and services for all ' + apis.length + ' APIs.');
