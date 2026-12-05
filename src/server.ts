import { createApp } from "./app";
import http from "node:http";
import mongoose from "mongoose";
import { env } from "./lib/config/env";

const app = createApp();

const server = http.createServer(app);

async function startServer() {
    try {
        await mongoose.connect(env.db.url);
        console.log("MongoDB connected successfully");

        server.listen(3000, (): void => {
            console.log("Server is running on port 3000");
        });
    } catch (error) {
        console.error("MongoDB connection failed:", error);
        process.exit(1);
    }
}
   

// server.listen(3000,():void =>{
//     console.log("Server is running on port 3000");

// });
startServer();
 async function shutdown() {
    await mongoose.disconnect();
    server.close();
    process.exit(0)

}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown)