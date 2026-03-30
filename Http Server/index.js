const http = require('http');
const fs = require('fs');
const url = require('url');
console.log('Hello World');
const myServer = http.createServer((req, res) => {
    if(req.url === '/favicon.ico') {
        return res.end();
    }
    console.log('Request received');
    const log = `${Date.now()} :${req.url} : New Request Received \n`;
    const myUrl = url.parse(req.url, true);
    console.log('Parsed URL:', myUrl);
    fs.appendFile("log.txt", log, (err, data) => {
        if (err) {
            console.error('Error writing to log file:', err);
        } else {
            console.log('Request logged successfully');
                // res.end('Hello World server');
           switch (myUrl.pathname) {
                case '/':
                    res.end('Hello World server');
                    break;
                case '/about':
                    const pathVariable = myUrl.query.myName;
                    res.end(`This is the about page, : ${pathVariable}`);
                    break;    
                default:
                    res.statusCode = 404;
                    res.end('Not Found');
            }
        }
    });
    // console.log('Request URL:', req.headers);
})
myServer.listen(8000, () => {
    console.log('Server is listening on port 8000');
});