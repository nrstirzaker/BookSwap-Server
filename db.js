import { createClient } from "@neondatabase/neon-js";

// Database type generated via: npx @neondatabase/neon-js gen-types --db-url "..."
// See "TypeScript" section below for details
const client =
	createClient <
	Database >
	{
		auth: {
			url: import.meta.env.VITE_NEON_AUTH_URL,
			// Optional: allow unauthenticated users to query data via RLS
			// allowAnonymous: true,
		},
		dataApi: {
			url: import.meta.env.VITE_NEON_DATA_API_URL,
		},
	};

// Authenticate
await client.auth.signIn.email({
	email: "user@example.com",
	password: "secure-password",
});

// Query database (token automatically injected)
const { data: users } = await client.from("users").select("*").eq("status", "active");
