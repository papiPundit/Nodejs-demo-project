const fs = require('fs');

function logReqRes(filename) {
    return function (req, res, next) {
        const logEntry = `${new Date().toISOString()} - ${req.method} ${req.url}\n`;
        fs.appendFile(filename, logEntry, (err) => {
            if (err) console.error('Error writing to log file', err);
        });
        next();
    }
}

module.exports = logReqRes;