'use strict';
const { createCoreController } = require('@strapi/strapi').factories;
module.exports = createCoreController('api::metrics-counter.metrics-counter');
