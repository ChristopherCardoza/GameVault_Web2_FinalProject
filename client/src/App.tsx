/**
 * The `App` component serves as the main entry point of the application.
 * It sets up routing, renders navigation components, and determines which
 * page should be displayed based on the URL.
 */
import React, { useEffect, useState } from "react";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import "./App.css";

import { cartLineCount, type ApiCartLine } from "./api/cart";
import { apiGet } from "./api/client";
import { AuthProvider, useAuth } from "./auth/AuthContext";
import NavBar from "./components/nav/NavBar";
import AccountPage from "./pages/AccountPage";
import CartPage from "./pages/CartPage";
import GameDetailPage from "./pages/GameDetailPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";

function AppRoutes() {
	const { isAuthenticated, logout, loading: authLoading } = useAuth();
	const [cartCount, setCartCount] = useState(0);

	useEffect(() => {
		if (authLoading) return;

		if (!isAuthenticated) {
			setCartCount(0);
			return;
		}

		(async () => {
			const result = await apiGet<ApiCartLine[]>("/cart");
			if (result.ok) {
				setCartCount(cartLineCount(result.data));
			} else {
				setCartCount(0);
			}
		})();
	}, [isAuthenticated, authLoading]);

	return (
		<div className="container">
			<NavBar
				isAuthenticated={isAuthenticated}
				cartCount={cartCount}
				onLogout={() => {
					void logout();
				}}
			/>
			<article>
				<Routes>
					<Route path="/" element={<HomePage />} />
					<Route path="/login" element={<LoginPage />} />
					<Route path="/signup" element={<SignupPage />} />
					<Route path="/games/:id" element={<GameDetailPage />} />
					<Route path="/account" element={<AccountPage />} />
					<Route path="/cart" element={<CartPage />} />
				</Routes>
			</article>
		</div>
	);
}

function App() {
	return (
		<AuthProvider>
			<Router
				future={{
					v7_startTransition: true,
				}}
			>
				<AppRoutes />
			</Router>
		</AuthProvider>
	);
}

export default App;
