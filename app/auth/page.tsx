"use client";

import { useState } from "react";
import { LoginForm } from "@/components/auth/LoginForm";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { useAuth } from "@/components/providers/AuthProvider";
import { useRouter } from "next/navigation";
import { LoginFormData, RegisterFormData } from "@/lib/validations/auth";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const { login, register } = useAuth();
  const router = useRouter();

  const handleLogin = async (data: LoginFormData) => {
    await login(data.email, data.password);
    router.push("/dashboard");
  };

  const handleRegister = async (data: RegisterFormData) => {
    await register(data.email, data.password);
    router.push("/dashboard");
  };

  return (
    <div className="fixed inset-0 min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md">
        {mode === "login" ? (
          <LoginForm
            onSubmit={handleLogin}
            onSwitchToRegister={() => setMode("register")}
          />
        ) : (
          <RegisterForm
            onSubmit={handleRegister}
            onSwitchToLogin={() => setMode("login")}
          />
        )}
      </div>
    </div>
  );
}