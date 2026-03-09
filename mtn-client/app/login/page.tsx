"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthForm } from "@/components/auth/AuthForm";
import { getErrorMessage } from "@/lib/api/client";
import { login } from "@/lib/api/auth";
import { getAccessToken, getUserRole, setAccessToken, setUsername, setUserRole } from "@/lib/storage";

export default function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    if (getAccessToken()) {
      const role = getUserRole();
      router.replace(role === "ADMIN" ? "/admin/dashboard" : "/tasks");
    }
  }, [router]);

  async function handleLogin(payload: { email: string; password: string }) {
    try {
      const authUser = await login(payload);
      setAccessToken(authUser.token);
      setUserRole(authUser.role);
      setUsername(authUser.username);
      router.replace(authUser.role === "ADMIN" ? "/admin/dashboard" : "/tasks");
    } catch (error) {
      throw new Error(getErrorMessage(error));
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <AuthForm mode="login" onSubmit={handleLogin} />
    </main>
  );
}
