// Expected ("operational") errors: bad input, missing resources, etc.
// Uses `statusCode` (a number) because Express's default error handler reads err.status / err.statusCode.
export class AppError extends Error {
	constructor(
		message: string,
		public readonly statusCode: number,
		public readonly details?: unknown,
	) {
		super(message);
		this.name = "AppError";
	}
}
