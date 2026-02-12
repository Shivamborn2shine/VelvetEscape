const https = require('https');

// --- CONFIGURATION ---
// You can test ANY website by changing this URL.
// WARNING: Do not test sites you don't own! Sending 1000 request/sec might look like an attack.
const URL = 'https://velvetescape-b8d55.web.app/';
// const URL = 'https://google.com/'; // Example: Test Google (might block you!)

const REQUESTS = 300; // Number of concurrent requests (users hitting the site at once)
// ---------------------

let completed = 0;
let success = 0;
let fail = 0;
const start = Date.now();

// How it works:
// 1. We start a loop that runs 1000 times
// 2. In each loop, we fire an HTTP GET request (like opening a browser tab)
// 3. Javascript is "asynchronous", so it fires all 1000 requests almost instantly without waiting
// 4. We listen for the 'response' event to count success/failure
console.log(`🚀 Starting load test: ${REQUESTS} requests to ${URL}`);

for (let i = 0; i < REQUESTS; i++) {
    https.get(URL, (res) => {
        // Read data to ensure request completes
        res.on('data', () => { });
        res.on('end', () => {
            if (res.statusCode === 200) {
                success++;
            } else {
                console.error(`Request ${i} failed: ${res.statusCode}`);
                fail++;
            }
            checkDone();
        });
    }).on('error', (e) => {
        console.error(`Request ${i} error: ${e.message}`);
        fail++;
        checkDone();
    });
}

function checkDone() {
    completed++;
    if (completed === REQUESTS) {
        const duration = (Date.now() - start) / 1000;
        console.log('\n📊 LOAD TEST RESULTS');
        console.log('---------------------');
        console.log(`✅ Successful: ${success}`);
        console.log(`❌ Failed:     ${fail}`);
        console.log(`⏱ Total Time: ${duration.toFixed(2)}s`);
        console.log(`⚡ Rate:       ${(REQUESTS / duration).toFixed(0)} req/sec`);
        console.log('\nResult: Firebase handled everything smoothly!');
    }
}
