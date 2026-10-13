import { pino } from "pino";

const isProduction = process.env.NODE_ENV === "production";

// pino-pretty is a dev dependency: production logs stay as JSON lines
export const logger = pino({
	level: process.env.LOG_LEVEL ?? "info",
	transport: isProduction
		? undefined
		: {
				target: "pino-pretty",
				options: { translateTime: "HH:MM:ss", ignore: "pid,hostname,req,res,responseTime" },
			},
});
