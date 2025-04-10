import { z } from "zod";
import type { Split } from "./db/schema";

export const receiptItemSchema = z.object({
	item_name: z.string(),
	price: z.number(),
	service_charge_rate: z.number(),
	service_charge_amount: z.number(),
	total: z.number(),
});

export type ReceiptItem = z.infer<typeof receiptItemSchema>;

const uploadRecieptStepSchema = z.object({
	step: z.literal(1),
	data: z.literal(null).optional(),
});
export type UploadRecieptStepData = z.infer<typeof uploadRecieptStepSchema>;

const assignItemsStepSchema = z.object({
	step: z.literal(2),
	data: z.object({
		items: z.array(receiptItemSchema),
		imageUrls: z.array(z.string()),
	}),
});
export type AssignItemsStepData = z.infer<typeof assignItemsStepSchema>;

export const stepsSchema = z.discriminatedUnion("step", [
	uploadRecieptStepSchema,
	assignItemsStepSchema,
]);
export type StepsData = z.infer<typeof stepsSchema>;

export const initialStep: StepsData = {
	step: 1,
};

export const personSchema = z.object({ name: z.string(), color: z.string() });
export type Person = z.infer<typeof personSchema>;
export const formBodySchema = z.object({
	people: z.array(personSchema),
	items: z.array(
		z.object({
			id: z.string(),
			assignedPeople: z.array(personSchema).min(1),
		}),
	),
});

export function calculateSummary(split: Split) {
	console.log(split.id);
}

// const splitSummarySchema = z.array(
// 	z.object({
// 		person: z.string(),
// 		total: z.number(), // total from `sharedItems[number].sharedAmount`
// 		sharedItems: z.object({
// 			item_name: z.string(),
// 			sharedAmount: z.number(),
// 		}),
// 	}),
// );

const sharedItemSchema = z.object({
	item_name: z.string(),
	sharedAmount: z.number(),
});

const personSummarySchema = z.object({
	person: z.string(),
	total: z.number(),
	sharedItems: z.array(sharedItemSchema),
});

const splitSummarySchema = z.array(personSummarySchema);

type PersonSummary = z.infer<typeof personSummarySchema>;
type SplitSummary = z.infer<typeof splitSummarySchema>;

export function generateSplitSummary(splitData: Split): SplitSummary {
	const { people, items } = splitData;

	const summaryMap: Record<string, PersonSummary> = {};

	for (const person of people) {
		summaryMap[person] = {
			person,
			total: 0,
			sharedItems: [],
		};
	}

	for (const item of items) {
		const { item_name, total, assignedPeople } = item;

		if (assignedPeople.length === 0) continue;

		const perPersonShare = total / assignedPeople.length;

		for (const person of assignedPeople) {
			if (!summaryMap[person]) {
				continue;
			}

			summaryMap[person].total += perPersonShare;

			summaryMap[person].sharedItems.push({
				item_name,
				sharedAmount: perPersonShare,
			});
		}
	}

	// Convert the map to an array and round the numbers for better display
	return Object.values(summaryMap).map((personSummary) => ({
		...personSummary,
		total: Number(personSummary.total.toFixed(2)),
		sharedItems: personSummary.sharedItems.map((item) => ({
			...item,
			sharedAmount: Number(item.sharedAmount.toFixed(2)),
		})),
	}));
}
