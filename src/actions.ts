"use server";

import { generateObject } from "ai";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createSplit } from "./api";
import { attempt } from "./attempt";
import type { CreateSplitData } from "./db/schema";
import { type LoginData, getSession, google, loginSchema } from "./lib";
import { receiptItemSchema } from "./split";

export async function loginFormAction(_: any, formData: FormData) {
	const parseFormAttempt = loginSchema.safeParse(
		Object.fromEntries(formData.entries()),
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

export async function getReceiptData(files: string[]) {
	const res = await generateObject({
		model: google("gemini-2.0-flash-exp", { structuredOutputs: true }),
		schema: z.array(receiptItemSchema),
		messages: [
			{
				role: "user",
				content: [
					{
						type: "text",
						text: `
              Analyze the provided receipt image.
              Identify the service charge rate listed (e.g., 5%, 10%). If no service charge rate is explicitly mentioned, assume 0%.
              For each individual purchased item listed on the receipt:
              1. Extract the item's name.
              2. Extract the item's base price.
              3. Calculate the service charge amount for this specific item by multiplying its base price by the identified service charge rate.
              4. Calculate the total for this specific item by adding its base price and its calculated service charge amount.

              Format the results as a JSON array. Each object in the array should represent one purchased item and must have the following structure:
              {
                "item_name": string, // The name of the item
                "price": number, // The base price of the item
                "service_charge_rate": number, // The service charge rate as a decimal (e.g., 0.05 for 5%)
                "service_charge_amount": number, // The calculated service charge for this item
                "total": number // The calculated total (price + service_charge_amount) for this item
              }

              IMPORTANT: Only include actual purchased items in the array. Do not include lines like 'Subtotal', 'Tax', 'Total', or the overall 'Service Charge' summary line as items in the final JSON array.
            `,
					},
					...files.map(
						(file) =>
							({
								type: "image",
								image: file,
							}) as const,
					),
				],
			},
		],
	});

	return res.object;
}

export async function createSplitAction(values: CreateSplitData) {
	const split = (await createSplit(values))[0];
	redirect(`/${split.id}`);
}
