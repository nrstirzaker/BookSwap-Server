// `statusCode`, not `status`: Express's default handler expects a numeric err.status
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
