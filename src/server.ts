import "dotenv/config";

import app from "./app.js";
import { logger } from "./utils/logger.js";

const PORT = Number(process.env.PORT) || 5000;
const SHUTDOWN_TIMEOUT_MS = 10_000;

process.on("uncaughtException", (err) => {
	logger.fatal({ err }, "Uncaught exception, shutting down");
	process.exit(1);
});

process.on("unhandledRejection", (reason) => {
	logger.fatal({ err: reason }, "Unhandled rejection, shutting down");
	shutdown("Unhandled rejection", 1);
});

// Express 5 passes listen errors (e.g. EADDRINUSE) to this callback
const server = app.listen(PORT, (error) => {
	if (error) throw error;
	logger.info(`Listening on http://localhost:${PORT}`);
});

let shuttingDown = false;

function shutdown(reason: string, exitCode: number) {
	if (shuttingDown) return;
	shuttingDown = true;
	logger.info(`${reason}: closing HTTP server`);

	// Stops accepting connections and waits for in-flight requests (Node also drops idle keep-alive sockets)
	server.close((error) => {
		if (error) logger.error({ err: error }, "Error closing HTTP server");
		logger.info("HTTP server closed");
		process.exit(error ? 1 : exitCode);
	});

	setTimeout(() => {
		logger.error(`Shutdown took over ${SHUTDOWN_TIMEOUT_MS}ms, forcing exit`);
		process.exit(1);
	}, SHUTDOWN_TIMEOUT_MS).unref();
}

process.on("SIGTERM", () => shutdown("SIGTERM received", 0));
process.on("SIGINT", () => shutdown("SIGINT received", 0));
