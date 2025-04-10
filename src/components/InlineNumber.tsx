import React, { type ReactNode } from "react";
import { cn } from "~/lib/utils";

type Props = { children: ReactNode; className?: string };

export default function InlineNumber({ children, className }: Props) {
	return (
		<span
			className={cn(
				"relative rounded bg-muted px-1.5 py-[0.2rem] font-mono text-xs font-medium",
				className,
			)}
		>
			{children}
		</span>
	);
}
