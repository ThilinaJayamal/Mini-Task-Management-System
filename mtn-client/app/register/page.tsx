"use client";

import { useRouter } from "next/navigation";
import { AuthForm } from "@/components/auth/AuthForm";
import { getErrorMessage } from "@/lib/api/client";
import { register } from "@/lib/api/auth";
import { setAccessToken, setUsername, setUserRole } from "@/lib/storage";

export default function RegisterPage() {
  const router = useRouter();

  async function handleRegister(payload: { fullName?: string; email: string; password: string }) {
    try {
      const authUser = await register({
        fullName: payload.fullName ?? "",
        email: payload.email,
        password: payload.password,
      });
      // Auto-login after successful registration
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
      <AuthForm mode="register" onSubmit={handleRegister} />
    </main>
  );
}
