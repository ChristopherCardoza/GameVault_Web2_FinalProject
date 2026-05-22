import { useCallback, useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { apiDelete, apiGet, apiPostAction } from "../api/client";
import { cartLineCount, groupCartLines, type ApiCartLine } from "../api/cart";
import { useAuth } from "../auth/AuthContext";

export default function CartPage() {
	const { isAuthenticated, loading: authLoading } = useAuth();
	const [lines, setLines] = useState<ApiCartLine[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [actionError, setActionError] = useState<string | null>(null);

	const loadCart = useCallback(async () => {
		setLoading(true);
		setError(null);
		const result = await apiGet<ApiCartLine[]>("/cart");
		setLoading(false);
		if (!result.ok) {
			setError(result.message);
			setLines([]);
			return;
		}
		setLines(result.data);
	}, []);

	useEffect(() => {
		if (!isAuthenticated) {
			setLoading(false);
			return;
		}
		void loadCart();
	}, [isAuthenticated, loadCart]);

	if (authLoading) return <p>Loading…</p>;
	if (!isAuthenticated) return <Navigate to="/login" replace />;

	const grouped = groupCartLines(lines);

	const handleRemove = async (gameId: number) => {
		setActionError(null);
		const result = await apiDelete(`/cart/${gameId}`);
		if (!result.ok) {
			setActionError(result.message);
			return;
		}
		await loadCart();
	};

	const handleCheckout = async () => {
		setActionError(null);
		const result = await apiPostAction("/cart/checkout", {});
		if (!result.ok) {
			setActionError(result.message);
			return;
		}
		await loadCart();
	};

	if (loading) {
		return <p>Loading cart…</p>;
	}

	return (
		<div>
			<h1>Your cart</h1>

			{error && (
				<p role="alert" style={{ color: "crimson" }}>
					{error}
				</p>
			)}

			{actionError && (
				<p role="alert" style={{ color: "crimson" }}>
					{actionError}
				</p>
			)}

			{grouped.length === 0 ? (
				<p>Your cart is empty.</p>
			) : (
				<ul>
					{grouped.map((item) => (
						<li key={item.gameId}>
							<Link to={`/games/${item.gameId}`}>
								{item.title}
							</Link>
							{" — "}
							{item.quantity} × ${item.price.toFixed(2)}{" "}
							<button
								type="button"
								onClick={() => {
									void handleRemove(item.gameId);
								}}
							>
								Remove
							</button>
						</li>
					))}
				</ul>
			)}

			{grouped.length > 0 && (
				<p>
					<button
						type="button"
						onClick={() => {
							void handleCheckout();
						}}
					>
						Checkout
					</button>
				</p>
			)}

			<p>
				<Link to="/">Continue shopping</Link>
			</p>
		</div>
	);
}
