const { createMint } = require('@solana/spl-token');
const { Keypair, Connection, clusterApiUrl,  TOKEN_PROGRAM_ID } = require('@solana/web3.js');

const payer = Keypair.fromSecretKey(Uint8Array.from([255,157,125,154,239,186,190,63,180,166,157,37,156,128,161,181,192,66,49,227,67,129,187,165,96,104,147,42,150,29,162,232,34,191,140,161,90,188,125,115,214,213,16,107,226,254,42,117,43,126,19,12,195,78,32,170,59,111,230,138,244,99,84,207]));

const mintAthority = payer;

const connection = new Connection(clusterApiUrl('devnet'));

async function createMintForToken(payer, mintAuthority) {
    const mint = await createMint(
        connection,
        payer,
        mintAuthority,
        null,
        6,
        TOKEN_PROGRAM_ID
    );
    console.log('Mint created at', mint.toBase58());
    console.log('Mint authority:', mintAuthority.toBase58());
    console.log('Payer:', payer.publicKey.toBase58());
    console.log('Connection URL:', connection.rpcEndpoint);

    return mint;
}

async function main() {
    const mint = await createMintForToken(payer, mintAthority.publicKey);
}

main();
