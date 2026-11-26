/**
 * Account API used by /login and /signup.
 *
 * Set NEXT_PUBLIC_AUTH_API_URL to your auth backend; the forms POST JSON to `${url}/login` and
 * `${url}/signup` and expect a 2xx on success (a JSON `{ message }` on errors is shown to the user).
 * Without it the site has no account system yet: requests are simulated so the UI can be reviewed,
 * and NOTHING is stored — no passwords are ever written to the browser.
 */
const API = process.env.NEXT_PUBLIC_AUTH_API_URL;

export const authConfigured = Boolean(API);

export type LoginInput = { identifier: string; kind: "email" | "phone"; password: string; remember: boolean };
export type SignupInput = { name: string; identifier: string; kind: "email" | "phone"; password: string };

async function post(path: string, body: unknown) {
  if (!API) {
    await new Promise((r) => setTimeout(r, 700));
    return;
  }
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    credentials: "include",
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.message || String(res.status));
  }
}

export const login = (input: LoginInput) => post("/login", input);
export const signup = (input: SignupInput) => post("/signup", input);
