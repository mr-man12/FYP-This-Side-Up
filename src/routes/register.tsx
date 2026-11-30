import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Page } from "../components/SiteLayout";

export const Route = (createFileRoute as any)("/register")({
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setNotice("");
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const dob = String(form.get("dob") ?? "");
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("https://skimboard-shop-backend.onrender.com/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      navigate({ to: "/login" });
    } catch (err: any) {
      setError(err?.message || "Registration failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page>
      <div className="mx-auto max-w-md">
        <h1 className="text-6xl md:text-7xl font-display">Register</h1>
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-[#607274]" htmlFor="name">
              Full Name
            </label>
            <input
              id="name"
              name="name"
              required
              className="h-11 w-full rounded-md border border-[#dfd4be] bg-white px-3 text-sm text-[#001f27] outline-none focus:border-[#001f27]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#607274]" htmlFor="phone">
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                className="h-11 w-full rounded-md border border-[#dfd4be] bg-white px-3 text-sm text-[#001f27] outline-none focus:border-[#001f27]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#607274]" htmlFor="dob">
                Date of Birth
              </label>
              <input
                id="dob"
                name="dob"
                type="date"
                required
                max={new Date().toISOString().slice(0, 10)}
                className="h-11 w-full rounded-md border border-[#dfd4be] bg-white px-3 text-sm text-[#001f27] outline-none focus:border-[#001f27]"
              />
            </div>
          </div>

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

          {notice && <p className="text-sm font-medium text-emerald-700">{notice}</p>}
          {error && <p className="text-sm font-medium text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="h-12 w-full rounded-md bg-[#f07b2a] font-display text-lg uppercase tracking-wider text-[#001f27] transition hover:brightness-105 disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <p className="mt-5 text-sm text-[#607274]">
          Have an account?{" "}
          <Link to="/login" className="font-semibold text-[#001f27] underline">
            Login
          </Link>
        </p>
      </div>
    </Page>
  );
}
