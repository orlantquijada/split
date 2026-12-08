"use client";

import {
	BadgeDollarSign,
	CircleAlert,
	LoaderCircle,
	RotateCw,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { ClientUploadedFileData } from "uploadthing/types";
import { getReceiptData } from "~/actions";
import { Button } from "~/components/ui/button";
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
	const [status, setStatus] = useState<"idle" | "extracting" | "error">(
		"idle",
	);

	async function extractItems() {
		setStatus("extracting");
		try {
			const items = await getReceiptData(files);
			if (!items.length) throw new Error("No items found");
			setNextStep({
				step: 2,
				data: {
					items,
					imageUrls: uploadedFiles.map(({ ufsUrl }) => ufsUrl),
				},
			});
		} catch {
			setStatus("error");
		}
	}

	function reset() {
		setUploadedFiles([]);
		setFiles([]);
		setStatus("idle");
	}

	useEffect(() => {
		if (uploadedFiles.length && files.length) extractItems();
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
						<div className="relative w-full aspect-video border-2 border-dashed flex flex-wrap gap-4 p-4 rounded-md overflow-hidden">
							{status === "extracting" ? (
								<div
									role="status"
									className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-background/75 backdrop-blur-[2px] animate-in fade-in"
								>
									<LoaderCircle className="size-6 animate-spin text-primary" />
									<div className="text-center">
										<p className="text-sm font-medium">Reading your receipt…</p>
										<p className="text-xs text-muted-foreground">
											This usually takes a few seconds
										</p>
									</div>
								</div>
							) : null}
							{uploadedFiles.map((file) => (
								<div
									className="h-full relative aspect-[9/16] rounded-md border"
									key={file.customId}
								>
									<Image
										src={file.ufsUrl}
										alt="Uploaded receipt"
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

			{status === "error" ? (
				<div
					role="alert"
					className="flex gap-3 rounded-md border border-destructive/30 bg-destructive/5 p-4 animate-in fade-in"
				>
					<CircleAlert className="size-5 shrink-0 text-destructive" />
					<div className="flex flex-col gap-3">
						<div>
							<p className="text-sm font-medium">Something went wrong</p>
							<p className="text-sm text-muted-foreground">
								We couldn't read the items on this receipt.
							</p>
						</div>
						<div className="flex gap-2">
							<Button size="sm" onClick={extractItems}>
								<RotateCw />
								Try again
							</Button>
							<Button size="sm" variant="ghost" onClick={reset}>
								Use another photo
							</Button>
						</div>
					</div>
				</div>
			) : null}
		</div>
	);
}
