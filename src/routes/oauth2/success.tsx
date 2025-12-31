import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/oauth2/success")({
	component: OAuth2Success,
});

function OAuth2Success() {
	return (
		<div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gray-50">
			<div className="w-full max-w-md space-y-8 rounded-lg bg-white p-10 shadow-xl text-center">
				<h2 className="mt-6 text-3xl font-extrabold text-green-600">
					Login Successful!
				</h2>
				<p className="mt-2 text-sm text-gray-600">
					You have successfully logged in.
				</p>
				<div className="mt-8">
					<Button asChild className="w-full">
						<Link to="/">Go to Home</Link>
					</Button>
				</div>
			</div>
		</div>
	);
}
