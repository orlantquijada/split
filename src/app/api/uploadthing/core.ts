import { type FileRouter, createUploadthing } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { getSession } from "~/lib";

const f = createUploadthing();

export const ourFileRouter = {
	imageUploader: f({
		image: {
			maxFileSize: "4MB",
			maxFileCount: 5,
			minFileCount: 1,
		},
	})
		.middleware(async ({ req }) => {
			const session = await getSession();

			if (!session.isLoggedIn) throw new UploadThingError("Unauthorized");

			return {};
		})
		.onUploadComplete(async ({ metadata, file }) => {
			return {};
		}),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
