import { ChevronsUpDown } from "lucide-react";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { getSplit } from "~/api";
import InlineNumber from "~/components/InlineNumber";
import ItemsSummary from "~/components/ItemsSummary";
import { Button } from "~/components/ui/button";
import {
	Collapsible,
	CollapsibleContent,
	CollapsibleTrigger,
} from "~/components/ui/collapsible";
import { toPrice } from "~/fns";
import { cn } from "~/lib/utils";
import { generateSplitSummary } from "~/split";

export default async function SplitDetailPage({
	params,
}: { params: Promise<{ id: string }> }) {
	const { id } = await params;
	const split = await getSplit(Number(id));

	if (!split) notFound();

	const summary = generateSplitSummary(split);

	return (
		<main className="w-full max-w-lg mx-auto px-4 py-8">
			<h1 className="text-sm font-semibold leading-7 mb-8 text-center">
				Split Summary
			</h1>

			<div className="mb-8">
				<h2 className="text-sm font-semibold">Breakdown</h2>
				<p className="text-sm text-muted-foreground mb-4">
					here&apos;s what everyone owes
				</p>

				<div>
					{summary.map((person) => (
						<div key={person.person} className="py-3">
							<Collapsible>
								<div
									className="grid w-full items-center"
									style={{
										gridTemplateColumns: "1fr 1fr auto",
									}}
								>
									<div className="flex flex-col">
										<span className="text-sm font-medium">{person.person}</span>
										<span className="text-sm text-muted-foreground">
											{person.sharedItems.length}{" "}
											{person.sharedItems.length > 1 ? "Items" : "Item"}
										</span>
									</div>

									<div className="text-end">
										<InlineNumber>{toPrice(person.total)}</InlineNumber>
									</div>

									<CollapsibleTrigger asChild>
										<Button variant="ghost" size="sm" className="ml-2">
											<ChevronsUpDown className="size-3 text-muted-foreground" />
											<span className="sr-only">Toggle</span>
										</Button>
									</CollapsibleTrigger>
								</div>

								<CollapsibleContent className="space-y-2 border-l-2 py-2 mt-2 transition-all data-[state=open]:h-auto data-[state=closed]:h-[0px] overflow-hidden">
									{person.sharedItems.map((item) => (
										<div
											className="grid justify-between"
											style={{ gridTemplateColumns: "1fr 1fr 2.5rem" }}
											key={item.item_name}
										>
											<span className="text-xs text-muted-foreground pl-4">
												{item.item_name}
											</span>
											<span className="text-xs text-muted-foreground text-end mr-1.5">
												{toPrice(item.sharedAmount)}
											</span>
										</div>
									))}
								</CollapsibleContent>
							</Collapsible>
						</div>
					))}
				</div>
			</div>

			<ItemsSummary items={split.items} />
		</main>
	);
}
