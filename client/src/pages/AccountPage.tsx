import { useState } from "react";
import { Link, Navigate } from "react-router-dom";

import { apiGet } from "../api/client";
import { useAuth } from "../auth/AuthContext";
import type { PurchasedGame } from "../types";

function formatPrice(value: number | string): string {
	const n = typeof value === "string" ? parseFloat(value) : value;
	return Number.isFinite(n) ? `$${n.toFixed(2)}` : String(value);
}

function formatDate(value: string): string {
	const d = new Date(value);
	return Number.isNaN(d.getTime()) ? value : d.toLocaleDateString();
}

export default function AccountPage() {
	const { user, isAuthenticated, loading: authLoading } = useAuth();

	const [library, setLibrary] = useState<PurchasedGame[] | null>(null);
	const [libraryLoading, setLibraryLoading] = useState(false);
	const [libraryError, setLibraryError] = useState<string | null>(null);

	const loadPurchases = async () => {
		setLibraryError(null);
		setLibraryLoading(true);

		const result = await apiGet<PurchasedGame[]>("/profile/purchases");

		setLibraryLoading(false);

		if (!result.ok) {
			setLibrary(null);
			setLibraryError(result.message);
			return;
		}

		setLibrary(result.data);
	};

	if (authLoading) {
		return <p>Loading account…</p>;
	}

	if (!isAuthenticated || !user) {
		return <Navigate to="/login" replace />;
	}

	return (
		<div>
			<h1>Account</h1>
			<p>
				Welcome, <strong>{user.username}</strong>
				{user.role ? (
					<>
						{" "}
						<span>({user.role})</span>
					</>
				) : null}
			</p>

			<p>
				<button
					type="button"
					onClick={() => {
						void loadPurchases();
					}}
					disabled={libraryLoading}
				>
					{libraryLoading ? "Loading…" : "View purchased games"}
				</button>
			</p>

			{libraryError && (
				<p role="alert" style={{ color: "crimson" }}>
					{libraryError}
				</p>
			)}

			{library !== null && !libraryError && (
				<section aria-labelledby="library-heading">
					<h2 id="library-heading">Purchased games</h2>
					{library.length === 0 ? (
						<p>You have not purchased any games yet.</p>
					) : (
						<ul>
							{library.map((item) => (
								<li
									key={`${item.game_id}-${item.purchase_date}`}
								>
									<Link to={`/games/${item.game_id}`}>
										{item.title}
									</Link>
									{" — "}
									{formatPrice(item.purchased_price)}
									{" · "}
									Purchased {formatDate(item.purchase_date)}
								</li>
							))}
						</ul>
					)}
				</section>
			)}
		</div>
	);
}
