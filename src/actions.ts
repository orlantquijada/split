"use server";

import * as v from "valibot";
import { attempt } from "./attempt";
import { type LoginData, getSession, loginSchema } from "./lib";

export async function loginFormAction(_: any, formData: FormData) {
	const parseFormAttempt = await attempt(
		v.parseAsync(loginSchema, Object.fromEntries(formData.entries())),
	);

	if (!parseFormAttempt.success)
		return {
			success: false,
			message: "Invalid form data.",
		};

	const loginAttempt = await attempt(login(parseFormAttempt.data));

	if (!loginAttempt.success)
		return {
			success: false,
			message: "Something went wrong.",
		};

	return {
		success: loginAttempt.data,
		message: loginAttempt.data ? "Login successful." : "Invalid password.",
	};
}

export async function logout() {
	const session = await getSession();
	session.destroy();
}

export async function login(data: LoginData) {
	const session = await getSession();

	session.isLoggedIn = data.password === process.env.PASSWORD;

	await session.save();
	return session.isLoggedIn;
}
