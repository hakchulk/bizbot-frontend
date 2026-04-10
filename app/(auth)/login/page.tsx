"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { ko, type LoginErrorKey } from "@/lib/messages/ko";

type HttpLikeError = {
  status?: number;
  message?: string;
};

function resolveLoginErrorKey(error: unknown): LoginErrorKey {
  if (
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    typeof (error as HttpLikeError).status === "number"
  ) {
    const status = (error as HttpLikeError).status as number;

    if (status === 401) return "invalidCredentials";
    if (status === 403) return "forbidden";
    if (status >= 500) return "serverError";
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof (error as HttpLikeError).message === "string"
  ) {
    const message = (error as HttpLikeError).message?.toLowerCase() ?? "";
    if (
      message.includes("network") ||
      message.includes("failed to fetch") ||
      message.includes("timeout")
    ) {
      return "networkError";
    }
  }

  return "generic";
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // TODO: Spring Boot /auth/login 연동
      router.push("/chat");
    } catch (err: unknown) {
      setError(ko.auth.login.errors[resolveLoginErrorKey(err)]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="w-full max-w-sm space-y-6 px-6">
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">BizBot</h1>
          <p className="text-sm text-muted-foreground">{ko.auth.login.title}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              {ko.auth.login.fields.email}
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              required
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium">
              {ko.auth.login.fields.password}
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
          >
            {loading ? ko.auth.login.actions.submitting : ko.auth.login.actions.submit}
          </button>
        </form>
      </div>
    </div>
  );
}
