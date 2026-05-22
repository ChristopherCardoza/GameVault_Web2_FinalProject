<<<<<<< HEAD
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../auth/AuthContext";

export default function LoginPage() {
	const { login } = useAuth();
	const navigate = useNavigate();
	const [error, setError] = useState<string | null>(null);
	const [submitting, setSubmitting] = useState(false);

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setError(null);
		setSubmitting(true);

		const form = new FormData(e.currentTarget);
		const username = String(form.get("username") ?? "").trim();
		const password = String(form.get("password") ?? "");

		if (!username || !password) {
			setError("Username and password are required.");
			setSubmitting(false);
			return;
		}

		const message = await login(username, password);
		setSubmitting(false);

		if (message) {
			setError(message);
			return;
		}

		navigate("/");
=======
import type { FormEvent } from "react";

/**
 * Login page UI only until POST /login is wired.
 */
export default function LoginPage() {
	const handleSubmit = (e: FormEvent) => {
		e.preventDefault();
>>>>>>> 66783ebc08ca70c62884703d6c1fe97a59c779ad
	};

	return (
		<div>
			<h1>Log in</h1>
<<<<<<< HEAD
			<form onSubmit={handleSubmit}>
				{error && (
					<p role="alert" style={{ color: "crimson" }}>
						{error}
					</p>
				)}
				<p>
					<label htmlFor="login-username">Username</label>
					<br />
					<input
						id="login-username"
						name="username"
						type="text"
						autoComplete="username"
						required
					/>
=======
			<p>Authentication will be connected here later.</p>
			<form onSubmit={handleSubmit}>
				<p>
					<label htmlFor="login-username">Username</label>
					<br />
					<input id="login-username" name="username" type="text" />
>>>>>>> 66783ebc08ca70c62884703d6c1fe97a59c779ad
				</p>
				<p>
					<label htmlFor="login-password">Password</label>
					<br />
					<input
						id="login-password"
						name="password"
						type="password"
<<<<<<< HEAD
						autoComplete="current-password"
						required
					/>
				</p>
				<button type="submit" disabled={submitting}>
					{submitting ? "Logging in…" : "Log in"}
				</button>
			</form>
			<p>
				No account? <Link to="/signup">Sign up</Link>
			</p>
=======
					/>
				</p>
				<button type="submit">Log in</button>
			</form>
>>>>>>> 66783ebc08ca70c62884703d6c1fe97a59c779ad
		</div>
	);
}
