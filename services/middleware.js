import { connectDb } from "../config/mongoDb";

async function timeMiddleware(req, res, next) {
    const start = Date.now();
    await connectDb();
    next();
    const end = Date.now();
    console.log(`timeMiddleware: Request took ${end - start}ms`);
}

async function requestLoggerMiddleware(req, res, next) {
    console.log(`requestLoggerMiddleware request  ${req.method} ${req.url}`);
    next();
    console.log(`requestLoggerMiddleware response ${res.statusCode} ${res.statusMessage}`);
}

async function requestIpMiddleware(req, res, next) {
    console.log(`requestIpMiddleware request ${req.ip}`);
    next();
    console.log(`requestIpMiddleware response ${res.statusCode}`);
}

async function errorHandler(err, req, res, next) {
    console.error(err.stack);
    res.status(500).send("Something broke!");
}

async function middleware() {
    
}



export { timeMiddleware, requestLoggerMiddleware, requestIpMiddleware, errorHandler };