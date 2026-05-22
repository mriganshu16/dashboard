"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function KarzalayJoinPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    inviteCode: "KARZALAY-BUILD",
  });
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/karzalay/join", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Join failed");
      return;
    }
    if (data.startupId) {
      await fetch("/api/startup/switch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ startupId: data.startupId }),
      });
    }

    const sign = await signIn("credentials", {
      email: form.email.trim().toLowerCase(),
      password: form.password,
      redirect: false,
    });
    if (sign?.error) {
      setError("Sign-in failed. Try /login with the same email and password.");
      return;
    }
    router.push("/karzalay/me");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-6 text-white">
      <div className="w-full max-w-md">
        <Link href="/karzalay" className="text-sm text-amber-400 hover:underline">
          ← Karzalay
        </Link>
        <h1 className="mt-4 text-2xl font-bold">Join Karzalay build team</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Use your real email. You&apos;ll get a 4-day sprint assigned by the founder —
          real GitHub streak, real integrations.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          <input
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            type="email"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
            placeholder="Your real email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            type="password"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <input
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
            placeholder="Invite code"
            value={form.inviteCode}
            onChange={(e) => setForm({ ...form, inviteCode: e.target.value })}
            required
          />
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button
            type="submit"
            className="w-full rounded-lg bg-emerald-600 py-2.5 font-medium hover:bg-emerald-500"
          >
            Join & open my sprint
          </button>
        </form>
        <p className="mt-4 text-xs text-zinc-600">
          Default invite: KARZALAY-BUILD (set KARZALAY_INVITE_CODE in .env)
        </p>
      </div>
    </div>
  );
}
