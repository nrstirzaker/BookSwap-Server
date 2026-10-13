import "dotenv/config";

import app from "./app.js";

const PORT = Number(process.env.PORT) || 5000;
const SHUTDOWN_TIMEOUT_MS = 10_000;

process.on("uncaughtException", (err) => {
	console.error("UNCAUGHT EXCEPTION! Shutting down...", err);
	process.exit(1);
});

// Express 5 passes listen errors (e.g. EADDRINUSE) to this callback
const server = app.listen(PORT, (error) => {
	if (error) throw error;
	console.log(`Listening to port http://localhost:${PORT}`);
});

let shuttingDown = false;

function shutdown(reason: string, exitCode: number) {
	if (shuttingDown) return;
	shuttingDown = true;
	console.log(`${reason}: closing HTTP server...`);

	// Stops accepting connections and waits for in-flight requests (Node also drops idle keep-alive sockets)
	server.close((error) => {
		if (error) console.error(error);
		console.log("HTTP server closed.");
		process.exit(error ? 1 : exitCode);
	});

	setTimeout(() => {
		console.error(`Shutdown took over ${SHUTDOWN_TIMEOUT_MS}ms, forcing exit.`);
		process.exit(1);
	}, SHUTDOWN_TIMEOUT_MS).unref();
}

process.on("SIGTERM", () => shutdown("SIGTERM received", 0));
process.on("SIGINT", () => shutdown("SIGINT received", 0));

process.on("unhandledRejection", (reason) => {
	console.error("UNHANDLED REJECTION! Shutting down...", reason);
	shutdown("Unhandled rejection", 1);
});
