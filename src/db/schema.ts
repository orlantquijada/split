import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import type { z } from "zod";
import type { ReceiptItem } from "~/split";

type SplitItem = ReceiptItem & {
	assignedPeople: string[];
};

export const split = sqliteTable("splits", {
	id: integer().primaryKey({ autoIncrement: true }),
	imageUrls: text({ mode: "json" }).$type<string[]>().notNull(),
	people: text({ mode: "json" }).$type<string[]>().notNull(),
	items: text({ mode: "json" }).$type<SplitItem[]>().notNull(),

	createdAt: integer({ mode: "timestamp_ms" })
		.notNull()
		.$defaultFn(() => new Date()),
});

export const createSplitSchema = createInsertSchema(split);
export const selectSplitSchema = createSelectSchema(split);

export type CreateSplitData = z.infer<typeof createSplitSchema>;
export type Split = z.infer<typeof selectSplitSchema>;
