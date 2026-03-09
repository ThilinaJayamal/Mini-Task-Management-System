"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { 
  clearAccessToken, 
  clearUserIdentity, 
  getUsername, 
  getUserRole 
} from "@/lib/storage";

export default function ProfilePage() {
  const router = useRouter();
  const [username, setUsernameState] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    setUsernameState(getUsername() ?? "");
    setRole(getUserRole() ?? "USER");
  }, []);

  function handleLogout() {
    clearAccessToken();
    clearUserIdentity();
    router.replace("/login");
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Profile</h1>
          <p className="text-slate-500 mt-1">Manage your account settings</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6 text-center">
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
              {username.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-xl font-semibold text-slate-900 mt-4">{username}</h2>
            <span className="inline-block mt-2 px-3 py-1 rounded-full text-sm font-medium bg-slate-100 text-slate-700">
              {role}
            </span>
          </div>

          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Account Information</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-slate-100">
                <span className="text-slate-500">Username</span>
                <span className="font-medium text-slate-900">{username}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Role</span>
                <span className="font-medium text-slate-900">{role}</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200">
              <button className="btn-danger inline-flex items-center gap-2" onClick={handleLogout}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
