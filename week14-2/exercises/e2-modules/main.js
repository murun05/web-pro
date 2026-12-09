const a = require('./math-module-exports');
const b = require('./math-exports');
const c = require('./math-broken');
const greet = require('./greet');

console.log('module.exports = {...}  ->', a, '  add(2, 3) =', a.add(2, 3));
console.log('exports.add = ...       ->', b, '  add(2, 3) =', b.add(2, 3));
console.log('exports = {...}         ->', c, '  add is', typeof c.add);
console.log('module.exports = fn     ->', greet('Murun'));
console.log('exports === module.exports at the start:', exports === module.exports);
