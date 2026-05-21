import type { FormEvent } from "react";

/**
 * Sign up page UI until POST /signup is wired.
 */
export default function SignupPage() {
	const handleSubmit = (e: FormEvent) => {
		e.preventDefault();
	};

	return (
		<div>
			<h1>Sign up</h1>
			<p>Create an account page, Auth to be done.</p>
			<form onSubmit={handleSubmit}>
				<p>
					<label htmlFor="signup-username">Username</label>
					<br />
					<input id="signup-username" name="username" type="text" />
				</p>
				<p>
					<label htmlFor="signup-password">Password</label>
					<br />
					<input
						id="signup-password"
						name="password"
						type="password"
					/>
				</p>
				<button type="submit">Sign up</button>
			</form>
		</div>
	);
}
