import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Page } from "../components/SiteLayout";
import { useStore } from "../lib/store";

export const Route = (createFileRoute as any)("/dashboard")({
  component: DashboardPage,
});

type TabType = "overview" | "profile" | "orders" | "addresses";

function DashboardPage() {
  const { user, logout, cartCount } = useStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [saveSuccess, setSaveSuccess] = useState(false);

  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [dob, setDob] = useState(user?.dateOfBirth || "");

  const handleLogout = async () => {
    try {
      if (logout) {
        await logout();
      }
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    } finally {
      navigate({ to: "/login" });
    }
  };

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    if (user) {
      user.name = name;
      user.phone = phone;
      user.dateOfBirth = dob;
      localStorage.setItem("user", JSON.stringify(user));
    }
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  if (!user) {
    return (
      <Page>
        <div className="mx-auto max-w-md py-16 text-center">
          <h1 className="font-display text-5xl md:text-6xl text-[#001f27]">Please Log In</h1>
          <p className="mt-3 text-sm text-[#607274]">
            You need to be signed in to view your dashboard.
          </p>
          <Link
            to="/login"
            className="mt-6 inline-block rounded-md bg-[#f07b2a] px-6 py-2.5 font-display text-sm uppercase tracking-wider text-[#001f27] transition hover:brightness-105"
          >
            Go to Login
          </Link>
        </div>
      </Page>
    );
  }

  const isAdmin = user.role === "admin" || (user as any).isAdmin;

  const tabStyle = (tab: TabType) =>
    `shrink-0 whitespace-nowrap rounded-md px-3 py-2 text-xs sm:px-4 sm:text-sm font-semibold uppercase tracking-wider transition-colors ${
      activeTab === tab
        ? "bg-[#001f27] text-[#faf3e5]"
        : "text-[#001f27]/70 hover:bg-[#001f27]/5 hover:text-[#001f27]"
    }`;

  return (
    <Page>
      <h1 className="font-display text-5xl break-words md:text-7xl text-[#001f27]">
        Hi, {user.name || "Rider"}
      </h1>
      <nav className="mt-6 flex items-center gap-1 overflow-x-auto border-b border-[#001f27]/15 pb-3 sm:gap-2">
        <button type="button" onClick={() => setActiveTab("overview")} className={tabStyle("overview")}>
          Overview
        </button>
        <button type="button" onClick={() => setActiveTab("profile")} className={tabStyle("profile")}>
          My profile
        </button>
        <button type="button" onClick={() => setActiveTab("orders")} className={tabStyle("orders")}>
          Order history
        </button>
        <button type="button" onClick={() => setActiveTab("addresses")} className={tabStyle("addresses")}>
          My addresses
        </button>

        {isAdmin && (
          <Link
            to="/admin"
            className="shrink-0 rounded-md px-3 py-2 text-xs sm:px-4 sm:text-sm font-semibold uppercase tracking-wider text-[#f07b2a] hover:bg-[#f07b2a]/10"
          >
            Admin
          </Link>
        )}

        <button
          type="button"
          onClick={handleLogout}
          className="ml-auto shrink-0 rounded-md px-3 py-2 text-xs sm:px-4 sm:text-sm font-semibold uppercase tracking-wider text-[#607274] hover:text-[#001f27]"
        >
          Log out
        </button>
      </nav>
    </Page>
  );
}
