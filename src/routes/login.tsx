import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Page } from "../components/SiteLayout";
import { useStore } from "../lib/store";

export const Route = (createFileRoute as any)("/login")({
  component: LoginPage,
});

function LoginPage() {
  const { login } = useStore();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Invalid email or password.");
        return;
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        if (typeof login === "function") {
          try {
            await (login as any)(email, password);
          } catch {
            // fallback if store login already expects user object
            try {
              (login as any)(data.user);
            } catch {
              // ignore
            }
          }
        }

        window.dispatchEvent(new Event("storage"));
      }

      navigate({ to: "/products" });
    } catch (err: any) {
      setError(err?.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page>
      <div className="mx-auto max-w-md">
        <h1 className="text-6xl md:text-7xl font-display">Login</h1>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#607274]" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="h-11 w-full rounded-md border border-[#dfd4be] bg-white px-3 text-sm text-[#001f27] outline-none focus:border-[#001f27]"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#607274]" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={6}
              className="h-11 w-full rounded-md border border-[#dfd4be] bg-white px-3 text-sm text-[#001f27] outline-none focus:border-[#001f27]"
            />
          </div>

          {error && <p className="text-sm font-medium text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="h-12 w-full rounded-md bg-[#f07b2a] font-display text-lg uppercase tracking-wider text-[#001f27] transition hover:brightness-105 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <p className="mt-5 text-sm text-[#607274]">
          New here?{" "}
          <Link to="/register" className="font-semibold text-[#001f27] underline">
            Register
          </Link>
        </p>
      </div>
    </Page>
  );
}
