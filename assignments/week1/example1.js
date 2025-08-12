crypto = require('crypto');

const hash = crypto.createHash('sha256').update('sri vathsav').digest('hex');
console.log(`SHA-256 Hash: ${hash}`);