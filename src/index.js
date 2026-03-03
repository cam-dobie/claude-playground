const { capitalise, clamp, unique } = require('./utils');

console.log('Claude Code Playground');
console.log('======================\n');

console.log('capitalise("hello"):', capitalise('hello'));
console.log('clamp(15, 0, 10):', clamp(15, 0, 10));
console.log('unique([1, 2, 2, 3, 3, 3]):', unique([1, 2, 2, 3, 3, 3]));
