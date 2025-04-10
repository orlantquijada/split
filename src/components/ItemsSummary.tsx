"use client";

import { useState } from "react";
import type { Split } from "~/db/schema";
import { toPrice } from "~/fns";
import { cn } from "~/lib/utils";
import InlineNumber from "./InlineNumber";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";

type Props = {
	className?: string;
	items: Split["items"];
};

export default function ({ items, className }: Props) {
	const [show, setShow] = useState(false);

	return (
		<div className={className}>
			<div className="flex justify-between items-center mb-4">
				<h2 className="text-sm font-semibold">Items</h2>

				{!!items[0].service_charge_rate && (
					<div className="flex items-center gap-1.5">
						<span className="text-xs text-muted-foreground">
							<InlineNumber className="font-semibold">
								{items[0].service_charge_rate * 100}%
							</InlineNumber>{" "}
							<span className="text-">service charge</span>
						</span>
						<Switch
							id="show-calculation"
							checked={show}
							onCheckedChange={setShow}
						/>
					</div>
				)}
			</div>

			<div className="flex flex-col gap-2">
				{items.map((item, idx) => (
					<div
						key={item.item_name + idx}
						className="flex gap-2 items-center justify-between w-full"
					>
						<span className="text-sm truncate shrink">{item.item_name}</span>
						<div className="flex justify-end items-center gap-2 grow shrink-0">
							{!!item.service_charge_rate && (
								<span
									className={cn(
										"text-xs text-muted-foreground transition-opacity",
										!show && "opacity-0",
									)}
								>
									{toPrice(item.price)} + {toPrice(item.service_charge_amount)}{" "}
									=
								</span>
							)}
							<InlineNumber>
								{toPrice(show ? item.total : item.price)}
							</InlineNumber>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
