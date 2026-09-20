import "dotenv/config";

import app from "./app.js";

const PORT = Number(process.env.PORT) || 5000;

process.on("uncaughtException", (err) => {
	console.error("UNCAUGHT EXCEPTION! Shutting down...", err);
	process.exit(1);
});

const server = app.listen(PORT, () => {
	console.log(`Listening to port http://localhost:${PORT}`);
});

process.on("unhandledRejection", (reason) => {
	console.error("UNHANDLED REJECTION! Shutting down...", reason);
	server.close(() => process.exit(1));
});
