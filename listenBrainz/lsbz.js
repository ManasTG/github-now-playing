import "dotenv/config";

const TOKEN = process.env.LB_TOKEN;
const USER = process.env.LISTENBRAINZ_USER;

const url = 'https://api.listenbrainz.org'

async function main() {
    const response = await fetch(url);

    console.log(response.status);
    console.log(response.ok);
}

main().catch(console.error);
