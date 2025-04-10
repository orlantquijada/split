"use client";

import { BadgeDollarSign } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { ClientUploadedFileData } from "uploadthing/types";
import { getReceiptData } from "~/actions";
import { cn } from "~/lib/utils";
import type { AssignItemsStepData } from "~/split";
import { UploadDropzone } from "~/uploadthing";

type Props = {
	setNextStep: (step2: AssignItemsStepData) => void;
};

export default function UploadReceiptStep({ setNextStep }: Props) {
	const [uploadedFiles, setUploadedFiles] = useState<
		ClientUploadedFileData<{}>[]
	>([]);
	const [files, setFiles] = useState<string[]>([]);
	const [status, setStatus] = useState<
		"pending" | "fetching" | "success" | "error"
	>("pending");

	useEffect(() => {
		if (uploadedFiles.length && files.length) {
			setStatus("fetching");
			getReceiptData(files)
				.then((data) => {
					setNextStep({
						step: 2,
						data: {
							items: data,
							imageUrls: uploadedFiles.map(({ ufsUrl }) => ufsUrl),
						},
					});
				})
				.then(() => setStatus("success"))
				.catch(() => setStatus("error"));
		}
	}, [uploadedFiles, files]);

	return (
		<div>
			<div className="flex items-center py-3 h-14">
				<h1 className="text-sm font-semibold flex gap-2 items-center">
					<BadgeDollarSign size={20} className="text-primary" />
					New Split
				</h1>
			</div>

			<div className="py-4">
				<div className="flex flex-col gap-2">
					<p className="text-sm font-medium">Upload receipt</p>
					{uploadedFiles.length ? (
						<div className="w-full aspect-video border-2 border-dashed flex flex-wrap gap-4 p-4 rounded-md">
							{uploadedFiles.map((file) => (
								<div
									className="h-full relative aspect-[9/16] rounded-md border"
									key={file.customId}
								>
									<Image
										src={file.ufsUrl}
										alt="hello"
										fill
										sizes="(max-width: 768px) 10vw"
										style={{
											height: "100%",
											objectFit: "contain",
										}}
									/>
								</div>
							))}
						</div>
					) : (
						<UploadDropzone
							endpoint="imageUploader"
							onChange={async (files) => {
								const base64Files: string[] = [];

								for (const file of files) {
									const arrayBuffer = await file.arrayBuffer();
									const buffer = Buffer.from(arrayBuffer);
									const base64String = buffer.toString("base64");

									base64Files.push(base64String);
								}

								setFiles(base64Files);
							}}
							onClientUploadComplete={(res) => {
								setUploadedFiles(res);
							}}
							config={{ mode: "auto", cn }}
							appearance={{
								uploadIcon: "size-10",
								container:
									"aspect-video border-2 relative border-dashed rounded-md",
								button:
									"mt-4 h-8 rounded-md gap-1.5 px-3 bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] after:transition-all after:isolate after:bg-primary focus-within:ring-primary ut-uploading:cursor-not-allowed ut-readying:cursor-not-allowed ut-uploading:bg-primary/70 ut-ready:bg-primary ut-readying:bg-primary/70",
								allowedContent: "text-sm",
							}}
							content={{
								button({ ready, isUploading }) {
									if (!ready) return "Loading...";

									return (
										<span className="z-10">
											{isUploading ? "Uploading..." : "Choose files"}
										</span>
									);
								},
							}}
						/>
					)}
					<p className="text-[0.8rem] text-muted-foreground">
						Take a photo or upload an image of your receipt to get started
					</p>
				</div>
			</div>

			{status === "fetching" ? (
				<p className="text-muted-foreground text-sm">
					Extracting items from receipt...
				</p>
			) : null}
		</div>
	);
}
