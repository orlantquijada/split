import { logout } from "~/actions";
import { Login } from "~/components/Login";
import { Button } from "~/components/ui/button";
import { getSession } from "~/lib";

export default async function Home() {
	const session = await getSession();
	return (
		<div className="flex flex-col">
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
		</div>
	);
}
