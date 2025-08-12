const crypto = require('crypto');

const base='100xdevs'
let nounce=0
while (true) {
    const temp = base+nounce.toString();
    const hash = crypto.createHash('sha256').update(temp).digest('hex');
    if (hash.startsWith('00000')) {
        console.log(`Found hash: ${hash} for string: ${temp}`);
        break;
    }
    nounce++;
}