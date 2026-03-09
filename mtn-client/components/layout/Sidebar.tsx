"use client";

import { icons, userNavItems, adminNavItems } from "./icons";
import { NavList } from "./NavList";

type SidebarProps = {
  isAdmin?: boolean;
};

export function Sidebar({ isAdmin = false }: SidebarProps) {
  const navItems = isAdmin ? adminNavItems : userNavItems;

  return (
    <aside className="hidden md:flex w-64 bg-white border-r border-slate-200 flex-col sticky top-0 h-screen">
      {/* Brand */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-slate-100">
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

      {/* Navigation */}
      <NavList items={navItems} isAdmin={isAdmin} />
    </aside>
  );
}
