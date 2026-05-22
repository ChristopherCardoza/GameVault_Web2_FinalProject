<<<<<<< HEAD
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../auth/AuthContext";

export default function SignupPage() {
	const { register } = useAuth();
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

		const message = await register(username, password);
		setSubmitting(false);

		if (message) {
			setError(message);
			return;
		}

		navigate("/");
=======
import type { FormEvent } from "react";

/**
 * Sign up page UI until POST /signup is wired.
 */
export default function SignupPage() {
	const handleSubmit = (e: FormEvent) => {
		e.preventDefault();
>>>>>>> 66783ebc08ca70c62884703d6c1fe97a59c779ad
	};

	return (
		<div>
			<h1>Sign up</h1>
<<<<<<< HEAD
			<form onSubmit={handleSubmit}>
				{error && (
					<p role="alert" style={{ color: "crimson" }}>
						{error}
					</p>
				)}
				<p>
					<label htmlFor="signup-username">Username</label>
					<br />
					<input
						id="signup-username"
						name="username"
						type="text"
						autoComplete="username"
						required
					/>
=======
			<p>Create an account page, Auth to be done.</p>
			<form onSubmit={handleSubmit}>
				<p>
					<label htmlFor="signup-username">Username</label>
					<br />
					<input id="signup-username" name="username" type="text" />
>>>>>>> 66783ebc08ca70c62884703d6c1fe97a59c779ad
				</p>
				<p>
					<label htmlFor="signup-password">Password</label>
					<br />
					<input
						id="signup-password"
						name="password"
						type="password"
<<<<<<< HEAD
						autoComplete="new-password"
						required
					/>
				</p>
				<button type="submit" disabled={submitting}>
					{submitting ? "Creating account…" : "Sign up"}
				</button>
			</form>
			<p>
				Already have an account? <Link to="/login">Log in</Link>
			</p>
=======
					/>
				</p>
				<button type="submit">Sign up</button>
			</form>
>>>>>>> 66783ebc08ca70c62884703d6c1fe97a59c779ad
		</div>
	);
}
