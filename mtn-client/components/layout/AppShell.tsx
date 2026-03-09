"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { getAccessToken, getUserRole } from "@/lib/storage";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { NavList } from "./NavList";
import { icons, userNavItems, adminNavItems } from "./icons";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isReady, setIsReady] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const token = getAccessToken();

    if (!token) {
      router.replace("/login");
      return;
    }

    const role = getUserRole();
    const onAdminRoute = pathname.startsWith("/admin");

    // Redirect non-admins away from admin routes
    if (onAdminRoute && role !== "ADMIN") {
      router.replace("/dashboard");
      return;
    }

    setIsAdmin(role === "ADMIN" && onAdminRoute);
    setIsReady(true);
  }, [router, pathname]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navItems = isAdmin ? adminNavItems : userNavItems;

  if (!isReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar isAdmin={isAdmin} />

      <div className="flex-1 flex flex-col min-h-screen">
        <Header onMenuToggle={() => setMobileMenuOpen(true)} />
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          {children}
        </main>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <aside className={`md:hidden fixed top-0 left-0 h-full w-72 bg-white z-50 transform transition-transform duration-300 ease-in-out ${
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      }`}>
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white ${
              isAdmin ? "bg-linear-to-br from-purple-500 to-purple-600" : "bg-linear-to-br from-indigo-500 to-indigo-600"
            }`}>
              {icons.tasks}
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-slate-900">TaskFlow</span>
              {isAdmin && <span className="text-xs font-medium text-purple-600">Admin Panel</span>}
            </div>
          </div>
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
          >
            {icons.close}
          </button>
        </div>

        {/* Drawer Navigation */}
        <NavList items={navItems} isAdmin={isAdmin} />
      </aside>
    </div>
  );
}
