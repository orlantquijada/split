import { asc, eq } from "drizzle-orm";
import { db } from "./db/client";
import { type CreateSplitData, split } from "./db/schema";

export function createSplit(values: CreateSplitData) {
	return db.insert(split).values(values).returning();
}

export function getSplits() {
	return db.query.split.findMany({ orderBy: asc(split.id) });
}

export function getSplit(id: number) {
	return db.query.split.findFirst({ where: eq(split.id, id) });
}
