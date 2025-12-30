import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/login")({
	component: Login,
});

function Login() {
	const handleLogin = () => {
		window.location.href =
			"http://localhost:8080/oauth2/authorization/keycloak";
	};

	return (
		<div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gray-50">
			<div className="w-full max-w-md space-y-8 rounded-lg bg-white p-10 shadow-xl">
				<div className="text-center">
					<h2 className="mt-6 text-3xl font-extrabold text-gray-900">
						Sign in to your account
					</h2>
					<p className="mt-2 text-sm text-gray-600">
						Please sign in to continue
					</p>
				</div>
				<div className="mt-8 space-y-6">
					<Button className="w-full" onClick={handleLogin}>
						Sign in
					</Button>
				</div>
			</div>
		</div>
	);
}
