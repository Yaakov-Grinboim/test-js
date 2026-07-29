import express from "express";
import {connectDb} from "./config/mongoDb.js"

const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json());

// app.use(errorHandler);

async function runServer() {
    try {
        await connectDb();
        app.listen(PORT, () => {
            console.log(`server is running in http://localhost:${PORT}`);
        });
    } catch (e) {
        console.error("failed to start server", e);
    }
}

runServer();