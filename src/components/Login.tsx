"use client";

import { useActionState } from "react";

import { loginFormAction } from "~/actions";

import { Button } from "./ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export function Login() {
	const [message, action] = useActionState(loginFormAction, {
		message: "",
		success: false,
	});

	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button type="button" size="sm">
					Sign in
				</Button>
			</DialogTrigger>
			<DialogContent className="sm:max-w-[425px]">
				<form action={action} className="grid gap-4">
					<DialogHeader>
						<DialogTitle>Sign in</DialogTitle>
						<DialogDescription>
							Only users given the credentials can create split transactions.
						</DialogDescription>
					</DialogHeader>
					<div className="grid gap-4 py-4">
						<div className="grid grid-cols-4 items-center gap-y-2 gap-x-4">
							<div className="grid grid-cols-4 items-center gap-4 col-span-full">
								<Label htmlFor="password" className="text-right">
									Password
								</Label>
								<Input
									type="password"
									id="password"
									name="password"
									className="col-span-3"
								/>
							</div>
							{!message.success && (
								<small className="text-[0.8rem] font-medium text-destructive col-span-3 col-start-2">
									{message.message}
								</small>
							)}
						</div>
					</div>
					<DialogFooter>
						<Button type="submit">Sign in</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
