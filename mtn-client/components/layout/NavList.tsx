"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  href: string;
  label: string;
  icon: React.ReactNode;
};

type NavListProps = {
  items: NavItem[];
  isAdmin?: boolean;
};

export function NavList({ items, isAdmin = false }: NavListProps) {
  const pathname = usePathname();

  function isActive(href: string) {
    if (pathname === href) return true;
    return pathname.startsWith(href + "/") && 
      !items.some(item => item.href !== href && pathname.startsWith(item.href));
  }

  return (
    <nav className="px-3 py-4 space-y-1">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
            isActive(item.href)
              ? isAdmin ? "bg-purple-50 text-purple-600" : "bg-indigo-50 text-indigo-600"
              : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
          }`}
        >
          <span className="shrink-0">{item.icon}</span>
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}
