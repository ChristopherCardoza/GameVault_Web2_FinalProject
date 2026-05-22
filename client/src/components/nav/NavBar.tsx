import { Link } from "react-router-dom";
import styles from "./NavBar.module.css";

export interface NavBarProps {
	/** When true, show cart + logout instead of login/sign up (wire from AuthContext later). */
	isAuthenticated?: boolean;
	cartCount?: number;
	onLogout?: () => void;
}

function GuestNav() {
	return (
		<>
			<Link to="/login" className={styles.link}>
				Login
			</Link>
			<Link to="/signup" className={styles.link}>
				Sign Up
			</Link>
		</>
	);
}

function AuthenticatedNav({
	cartCount = 0,
	onLogout,
}: {
	cartCount?: number;
	onLogout?: () => void;
}) {
	return (
		<>
			<Link
				to="/cart"
				className={styles.cartLink}
				aria-label="Shopping cart"
			>
				<svg
					className={styles.cartIcon}
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					aria-hidden="true"
				>
					<circle cx="9" cy="21" r="1" />
					<circle cx="20" cy="21" r="1" />
					<path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
				</svg>
				{cartCount > 0 && (
					<span
						className={styles.badge}
						aria-label={`${cartCount} items in cart`}
					>
						{cartCount}
					</span>
				)}
			</Link>
			<Link to="/account" className={styles.link}>
				Account
			</Link>
			<button
				type="button"
				className={styles.logoutBtn}
				onClick={onLogout}
			>
				Logout
			</button>
		</>
	);
}

/**
 * Top navigation: GameVault and Home on the left with login/sign up or cart/logout on the right.
 */
export default function NavBar({
	isAuthenticated = false,
	cartCount = 0,
	onLogout,
}: NavBarProps) {
	return (
		<header className={styles.header}>
			<nav className={styles.nav} aria-label="Main">
				<div className={styles.left}>
					<Link to="/" className={styles.brand}>
						GameVault
					</Link>
					<Link to="/" className={styles.link}>
						Home
					</Link>
				</div>
				<div className={styles.right}>
					{isAuthenticated ? (
						<AuthenticatedNav
							cartCount={cartCount}
							onLogout={onLogout}
						/>
					) : (
						<GuestNav />
					)}
				</div>
			</nav>
		</header>
	);
}
