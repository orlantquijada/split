import { logout } from "~/actions";
import { getSession } from "~/lib";
import { Login } from "./Login";
import { Button } from "./ui/button";

export default async function Header() {
	const session = await getSession();

	return (
		<header className="flex w-full pt-4 pb-2 border-b">
			<div className="w-full max-w-lg mx-auto px-4 flex justify-end">
				{session.isLoggedIn ? (
					<form action={logout}>
						<Button type="submit" size="sm">
							Sign out
						</Button>
					</form>
				) : (
					<Login />
				)}
			</div>
		</header>
	);
}
