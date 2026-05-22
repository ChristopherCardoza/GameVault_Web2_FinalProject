/**
 * The `App` component serves as the main entry point of the application.
 * It sets up routing, renders navigation components, and determines which
 * page should be displayed based on the URL.
 */
import React from "react";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import "./App.css";

import { AuthProvider, useAuth } from "./auth/AuthContext";
import NavBar from "./components/nav/NavBar";
import GameDetailPage from "./pages/GameDetailPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import AccountPage from "./pages/AccountPage"

function AppRoutes() {
	const { isAuthenticated, logout } = useAuth();

	return (
		<div className="container">
			<NavBar
				isAuthenticated={isAuthenticated}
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
