import type { FormEvent } from "react";

/**
 * Login page UI only until POST /login is wired.
 */
export default function LoginPage() {
	const handleSubmit = (e: FormEvent) => {
		e.preventDefault();
	};

	return (
		<div>
			<h1>Log in</h1>
			<p>Authentication will be connected here later.</p>
			<form onSubmit={handleSubmit}>
				<p>
					<label htmlFor="login-username">Username</label>
					<br />
					<input id="login-username" name="username" type="text" />
				</p>
				<p>
					<label htmlFor="login-password">Password</label>
					<br />
					<input
						id="login-password"
						name="password"
						type="password"
					/>
				</p>
				<button type="submit">Log in</button>
			</form>
		</div>
	);
}
