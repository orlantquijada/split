import React, { type ReactNode } from "react";
import { type UserColor, userColorsMap } from "~/colors";

type Props = {
	color: UserColor;
	children: ReactNode;
	selected?: boolean;
};

export default function UserBadge({ children, color, selected }: Props) {
	const colors = userColorsMap[color];

	return (
		<span
			className="grid place-items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors"
			style={{
				backgroundColor: selected
					? colors.selectedBackground
					: colors.background,
				borderColor: selected ? colors.selectedBackground : colors.border,
				color: selected ? colors.selectedText : colors.text,
			}}
		>
			{children}
		</span>
	);
}
