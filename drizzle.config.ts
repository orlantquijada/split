import { config } from "dotenv";
import type { Config } from "drizzle-kit";

config({ path: ".env" });

export default {
	schema: "./src/db/schema.ts",
	out: "./drizzle",
	dialect: "turso",
	dbCredentials:
		process.env.NODE_ENV === "development"
			? {
					url: process.env.DATABASE_URL!,
				}
			: {
					url: process.env.DATABASE_URL!,
					authToken: process.env.TURSO_AUTH_TOKEN,
				},
} satisfies Config;
