import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { type SessionOptions, getIronSession } from "iron-session";
import { cookies } from "next/headers";
import { z } from "zod";

export interface SessionData {
	isLoggedIn: boolean;
}

export const defaultSession: SessionData = {
	isLoggedIn: false,
};

export const sessionOptions: SessionOptions = {
	password: process.env.SECRET!,
	cookieName: "split-session",
	cookieOptions: {
		secure: process.env.NODE_ENV === "production",
	},
};

export const loginSchema = z.object({
	password: z.string(),
});

export type LoginData = z.infer<typeof loginSchema>;

export async function getSession() {
	const session = await getIronSession<SessionData>(
		await cookies(),
		sessionOptions,
	);

	if (!session.isLoggedIn) {
		session.isLoggedIn = defaultSession.isLoggedIn;
	}

	return session;
}

export const google = createGoogleGenerativeAI({
	apiKey: process.env.GEMINI_API_KEY,
});
