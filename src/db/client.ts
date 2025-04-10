import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";

import * as schema from "./schema";

export const turso = createClient(
	process.env.NODE_ENV === "development"
		? {
				url: process.env.DATABASE_URL!,
			}
		: {
				url: process.env.DATABASE_URL!,
				authToken: process.env.TURSO_AUTH_TOKEN,
			},
);

export const db = drizzle(turso, { schema });
