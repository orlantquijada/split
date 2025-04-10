"use client";

import { Plus } from "lucide-react";
import { type ComponentRef, useRef } from "react";
import { createSplitAction } from "~/actions";
import { type UserColor, userColors } from "~/colors";
import type { CreateSplitData } from "~/db/schema";
import { choice, toPrice } from "~/fns";
import { useAppForm } from "~/form";
import { type AssignItemsStepData, type Person, formBodySchema } from "~/split";
import { Button } from "../ui/button";
import UserBadge from "./UserBadge";

type Props = {
	data: AssignItemsStepData["data"];
};

export default function AssignItemsStep({ data }: Props) {
	const { items, imageUrls } = data;
	const form = useAppForm({
		defaultValues: {
			people: [{ color: choice(userColors).name, name: "You" }] as Person[],
			items: items.map(({ item_name }, idx) => ({
				id: item_name + idx,
				assignedPeople: [] as Person[],
			})),
		},
		defaultState: {
			canSubmit: false,
		},
		validators: {
			onChange: formBodySchema,
		},
		onSubmit: ({ value }) => {
			const splitValues: CreateSplitData = {
				imageUrls,
				items: value.items.map((item) => ({
					assignedPeople: item.assignedPeople.map(({ name }) => name),
					...items.find(({ item_name }, idx) => item_name + idx === item.id)!,
				})),
				people: value.people.map(({ name }) => name),
			};

			createSplitAction(splitValues);
		},
	});

	const inputRef = useRef<ComponentRef<"input">>(null);

	return (
		<div>
			<form
				className="flex flex-col"
				onSubmit={(e) => {
					e.preventDefault();
					form.handleSubmit();
				}}
			>
				<form.AppField
					name="people"
					mode="array"
					children={(field) => (
						<div className="flex flex-col gap-2">
							<field.Label
								htmlFor={field.name}
								className="text-sm font-semibold"
							>
								Friends
							</field.Label>

							<div className="flex gap-4">
								<field.Input
									ref={inputRef}
									placeholder="Add friends..."
									id={field.name}
									name={field.name}
									onKeyDown={(e) => {
										const name = e.currentTarget.value.trim();
										const isAddedAlready = field.state.value
											.map((people) => people.name)
											.includes(name);

										if (e.key === "Enter" && name && !isAddedAlready) {
											e.preventDefault();
											field.pushValue({
												name,
												color: choice(userColors).name,
											});
											e.currentTarget.value = "";
										}
									}}
								/>
								<Button
									type="button"
									size="icon"
									onClick={() => {
										if (!inputRef.current) return;

										const name = inputRef.current.value.trim();
										const isAddedAlready = field.state.value
											.map((people) => people.name)
											.includes(name);

										if (name && !isAddedAlready) {
											field.pushValue({
												name: inputRef.current.value,
												color: choice(userColors).name,
											});
											inputRef.current.value = "";
										}
									}}
								>
									<Plus size={20} />
								</Button>
							</div>

							{!!field.state.value.length && (
								<div className="flex gap-2 flex-wrap">
									{field.state.value.map((friend) => (
										<UserBadge
											color={friend.color as UserColor}
											key={friend.name}
										>
											{friend.name}
										</UserBadge>
									))}
								</div>
							)}
						</div>
					)}
				/>

				<form.AppField
					name="items"
					mode="array"
					children={(field) => (
						<div className="flex flex-col gap-2 mt-8">
							<p className="text-sm font-semibold">Receipt Items</p>

							<div className="flex flex-col gap-2">
								{field.state.value.map((item, idx) => {
									const data = items.find(
										({ item_name }, idx) => item_name + idx === item.id,
									);
									if (!data) return null;

									return (
										<div
											key={item.id}
											className="py-4 flex flex-col not-last:border-b gap-4"
										>
											<div className="flex items-center relative">
												<small className="hidden md:flex text-xs font-medium text-muted-foreground/50 font-mono md:absolute md:-left-5">
													{idx + 1}
												</small>

												<div className="flex justify-between flex-1 w-full">
													<span className="text-sm font-medium">
														{data.item_name}
													</span>
													<span className="text-sm font-medium">
														{toPrice(data.total)}
													</span>
												</div>
											</div>

											<form.AppField
												name={`items[${idx}].assignedPeople`}
												mode="array"
												children={(subField) => {
													const names = subField.state.value.map(
														({ name }) => name,
													);
													const people = subField.form.state.values.people;

													if (!people.length) return null;

													return (
														<div className="flex gap-2 flex-wrap">
															{people.map((friend) => {
																const selected = names.includes(friend.name);

																return (
																	<button
																		type="button"
																		onClick={() => {
																			if (selected)
																				subField.removeValue(
																					names.indexOf(friend.name),
																				);
																			else subField.pushValue(friend);
																		}}
																		key={friend.name}
																	>
																		<UserBadge
																			color={friend.color as UserColor}
																			selected={selected}
																		>
																			{friend.name}
																		</UserBadge>
																	</button>
																);
															})}
														</div>
													);
												}}
											/>
										</div>
									);
								})}
							</div>
						</div>
					)}
				/>

				<form.Subscribe
					selector={(s) => s.canSubmit}
					children={(canSubmit) => (
						<Button
							type="submit"
							className="mt-8 ml-auto self-end"
							disabled={!canSubmit}
						>
							Submit
						</Button>
					)}
				/>
			</form>
		</div>
	);
}
