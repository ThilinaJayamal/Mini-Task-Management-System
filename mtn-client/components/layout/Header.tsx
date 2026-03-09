"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { clearAccessToken, clearUserIdentity, getUsername, getUserRole } from "@/lib/storage";
import { icons } from "./icons";

type HeaderProps = {
  onMenuToggle?: () => void;
};

export function Header({ onMenuToggle }: HeaderProps) {
  const router = useRouter();
  const [username, setUsernameState] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    setUsernameState(getUsername() ?? "User");
    setRole(getUserRole() ?? "USER");
  }, []);

  function handleLogout() {
    clearAccessToken();
    clearUserIdentity();
    router.replace("/login");
  }

  return (
    <header className="flex justify-between items-center px-4 md:px-6 py-4 bg-white border-b border-slate-200 gap-4">
      {/* Mobile Menu Button + Brand */}
      <div className="flex md:hidden items-center gap-3">
        <button 
          onClick={onMenuToggle}
          className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Open menu"
        >
          {icons.menu}
        </button>
        <span className="text-lg font-bold text-slate-900">TaskFlow</span>
      </div>

      {/* Spacer for desktop */}
      <div className="hidden md:block flex-1" />

      {/* User Section */}
      <div className="flex items-center gap-3 md:gap-4">
        <div className="flex items-center gap-2 md:gap-3">
          <div className="w-8 h-8 md:w-9 md:h-9 bg-linear-to-br from-indigo-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
            {username.charAt(0).toUpperCase()}
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="font-semibold text-sm text-slate-900">{username}</span>
            <span className="text-xs text-slate-500">{role}</span>
          </div>
        </div>

        <button 
          onClick={handleLogout}
          className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center border border-slate-200 rounded-lg text-slate-500 hover:text-red-500 hover:border-red-300 hover:bg-red-50 transition-colors"
          title="Logout"
        >
          {icons.logout}
        </button>
      </div>
    </header>
  );
}
