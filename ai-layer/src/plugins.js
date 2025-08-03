const aiLayer = require('./providers/ai-layer/initialize')();
const outputs = [];
const auths = [];
const caches = [];
const plugins = [aiLayer];
module.exports = [...outputs, ...auths, ...caches, ...plugins];