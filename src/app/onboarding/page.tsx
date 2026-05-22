"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const steps = [
  {
    title: "Connect Discord",
    description: "Link your account and configure working voice channels.",
    href: "/api/integrations/discord/connect",
  },
  {
    title: "Connect GitHub",
    description: "Sync PRs and engineering activity.",
    href: "/api/integrations/github/connect",
  },
  {
    title: "Connect Jira",
    description: "Pull issues and boards into the dashboard.",
    href: "/api/integrations/jira/connect",
  },
  {
    title: "Set standup time",
    description: "Configure timezone and daily submit-by window.",
    href: "/dashboard/settings",
  },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const current = steps[step];

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 p-6">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Setup your virtual office</CardTitle>
          <p className="text-sm text-zinc-500">
            Step {step + 1} of {steps.length}
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <h3 className="font-semibold">{current.title}</h3>
          <p className="text-sm text-zinc-600">{current.description}</p>
          <div className="flex gap-2">
            <Button asChild>
              <Link href={current.href}>{current.title}</Link>
            </Button>
            {step < steps.length - 1 ? (
              <Button variant="secondary" onClick={() => setStep(step + 1)}>
                Skip for now
              </Button>
            ) : (
              <Button variant="secondary" asChild>
                <Link href="/dashboard">Go to dashboard</Link>
              </Button>
            )}
          </div>
          <div className="flex justify-between pt-4">
            <Button
              variant="ghost"
              disabled={step === 0}
              onClick={() => setStep(step - 1)}
            >
              Back
            </Button>
            <Button
              variant="ghost"
              disabled={step === steps.length - 1}
              onClick={() => setStep(step + 1)}
            >
              Next
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
