crypto=new require('crypto');

let result=0
while(true){
    const temp=result.toString();
    const hash=crypto.createHash('sha256').update(temp).digest('hex');
    if(hash.startsWith('00000')){
        console.log(`Found hash: ${hash} for number: ${temp}`);
        break;
    }
    result++;
}