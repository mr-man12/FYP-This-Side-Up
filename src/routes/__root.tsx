import { createRootRoute, Outlet } from "@tanstack/react-router";
import { StoreProvider } from "../lib/store";
import { SiteHeader, SiteFooter } from "../components/SiteLayout";

export const Route = createRootRoute({
  component: () => (
    <StoreProvider>
      <div className="flex min-h-screen flex-col bg-[#faf3e5] text-[#001f27]">
        <SiteHeader />
        <div className="flex-1">
          <Outlet />
        </div>
        <SiteFooter />
      </div>
    </StoreProvider>
  ),
});
