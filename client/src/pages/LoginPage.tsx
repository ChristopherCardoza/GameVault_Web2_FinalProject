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
	};

	return (
		<div>
			<h1>Log in</h1>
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
				</p>
				<p>
					<label htmlFor="login-password">Password</label>
					<br />
					<input
						id="login-password"
						name="password"
						type="password"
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
		</div>
	);
}
