/**
 * Custom request logger middleware.
 * Logs: timestamp, method, URL, status code, and response time.
 */
function logger(req, res, next) {
    const start = Date.now();
    const timestamp = new Date().toISOString();

    res.on('finish', () => {
        const duration = Date.now() - start;
        const log = `[${timestamp}] ${req.method} ${req.originalUrl} → ${res.statusCode} (${duration}ms)`;

        // Color-code by status
        if (res.statusCode >= 500) console.log('5XX Error', log);
        else if (res.statusCode >= 400) console.log('4XX Error', log);
        else console.log('2XX Success', log);
    });

    next();
}

module.exports = logger;
