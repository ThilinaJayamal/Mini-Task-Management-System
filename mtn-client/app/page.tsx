"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getAccessToken, getUserRole } from "@/lib/storage";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    if (getAccessToken()) {
      const role = getUserRole();
      router.replace(role === "ADMIN" ? "/admin/dashboard" : "/dashboard");
      return;
    }

    router.replace("/login");
  }, [router]);

  return <main className="center-screen"><div className="loading-spinner"></div></main>;
}
