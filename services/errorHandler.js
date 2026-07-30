export default function errorHandler(err, req, res, next) {
    console.error("Error caught by middleware:", err.message || err);

    const status = err.status || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({
        error: message
    });
}
