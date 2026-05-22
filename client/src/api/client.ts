const API_BASE = import.meta.env.VITE_API_URL ?? "/api";

export type ApiResult<T> =
	| { ok: true; data: T }
	| { ok: false; message: string };

interface ApiBody<T = unknown> {
	message: string;
	payload?: T;
}

export async function apiPost<T>(
	path: string,
	body: Record<string, string>,
): Promise<ApiResult<T>> {
	try {
		const res = await fetch(`${API_BASE}${path}`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			credentials: "include",
			body: JSON.stringify(body),
		});

		const json = (await res.json()) as ApiBody<T>;

		if (!res.ok) {
			return {
				ok: false,
				message: json.message ?? "Request failed",
			};
		}

		if (json.payload === undefined) {
			return {
				ok: false,
				message: json.message ?? "Missing response data",
			};
		}

		return { ok: true, data: json.payload };
	} catch {
		return { ok: false, message: "Could not reach the server" };
	}
}

export async function apiPostNoPayload(path: string): Promise<ApiResult<void>> {
	try {
		const res = await fetch(`${API_BASE}${path}`, {
			method: "POST",
			credentials: "include",
		});

		const json = (await res.json()) as ApiBody;

		if (!res.ok) {
			return {
				ok: false,
				message: json.message ?? "Request failed",
			};
		}

		return { ok: true, data: undefined };
	} catch {
		return { ok: false, message: "Could not reach the server" };
	}
}

export async function apiGet<T>(path: string): Promise<ApiResult<T>> {
	const res = await fetch(`${API_BASE}${path}`, { credentials: "include" });
	const json = (await res.json()) as ApiBody<T>;
	if (!res.ok)
		return { ok: false, message: json.message ?? "Request failed" };
	if (json.payload === undefined)
		return { ok: false, message: "Missing response data" };
	return { ok: true, data: json.payload };
}

export async function apiPostAction(
	path: string,
	body: Record<string, string> = {},
): Promise<ApiResult<void>> {
	try {
		const res = await fetch(`${API_BASE}${path}`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			credentials: "include",
			body: JSON.stringify(body),
		});
		const json = (await res.json()) as ApiBody;
		if (!res.ok)
			return { ok: false, message: json.message ?? "Request failed" };
		return { ok: true, data: undefined };
	} catch {
		return { ok: false, message: "Could not reach the server" };
	}
}

export async function apiDelete(path: string): Promise<ApiResult<void>> {
	try {
		const res = await fetch(`${API_BASE}${path}`, {
			method: "DELETE",
			credentials: "include",
		});
		const json = (await res.json()) as ApiBody;
		if (!res.ok)
			return { ok: false, message: json.message ?? "Request failed" };
		return { ok: true, data: undefined };
	} catch {
		return { ok: false, message: "Could not reach the server" };
	}
}

export async function apiPut<T>(
	path: string,
	body: Record<string, string>,
): Promise<ApiResult<T>> {
	try {
		const res = await fetch(`${API_BASE}${path}`, {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			credentials: "include",
			body: JSON.stringify(body),
		});

		const json = (await res.json()) as ApiBody<T>;

		if (!res.ok) {
			return { ok: false, message: json.message ?? "Request failed" };
		}
		if (json.payload === undefined) {
			return { ok: false, message: json.message ?? "Missing response data" };
		}
		return { ok: true, data: json.payload };
	} catch {
		return { ok: false, message: "Could not reach the server" };
	}
}
