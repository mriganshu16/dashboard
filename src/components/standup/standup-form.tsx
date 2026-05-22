"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Submission = {
  id: string;
  yesterday: string;
  today: string;
  blockers: string;
  status: string;
};

export function StandupForm({
  submission,
  canSubmit,
}: {
  submission: Submission;
  canSubmit: boolean;
}) {
  const [yesterday, setYesterday] = useState(submission.yesterday);
  const [today, setToday] = useState(submission.today);
  const [blockers, setBlockers] = useState(submission.blockers);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function save(draft: boolean) {
    setLoading(true);
    setMessage("");
    const res = await fetch("/api/standups", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        yesterday,
        today,
        blockers,
        submit: !draft,
      }),
    });
    setLoading(false);
    if (!res.ok) {
      const err = await res.json();
      setMessage(err.error ?? "Failed to save");
      return;
    }
    setMessage(draft ? "Draft saved" : "Standup submitted!");
    window.location.reload();
  }

  const statusVariant =
    submission.status === "SUBMITTED"
      ? "success"
      : submission.status === "LATE"
        ? "warning"
        : submission.status === "MISSED"
          ? "danger"
          : "secondary";

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Today&apos;s standup</CardTitle>
        <Badge variant={statusVariant}>{submission.status}</Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium text-zinc-700">Yesterday</label>
          <textarea
            className="mt-1 w-full rounded-lg border border-zinc-300 p-3 text-sm"
            rows={3}
            value={yesterday}
            onChange={(e) => setYesterday(e.target.value)}
            disabled={!canSubmit && submission.status !== "DRAFT"}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700">
            Today&apos;s goals
          </label>
          <textarea
            className="mt-1 w-full rounded-lg border border-zinc-300 p-3 text-sm"
            rows={3}
            value={today}
            onChange={(e) => setToday(e.target.value)}
            disabled={!canSubmit && submission.status !== "DRAFT"}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-700">Blockers</label>
          <textarea
            className="mt-1 w-full rounded-lg border border-zinc-300 p-3 text-sm"
            rows={2}
            value={blockers}
            onChange={(e) => setBlockers(e.target.value)}
            disabled={!canSubmit && submission.status !== "DRAFT"}
          />
        </div>
        {canSubmit && (
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => save(true)} disabled={loading}>
              Save draft
            </Button>
            <Button onClick={() => save(false)} disabled={loading}>
              Submit standup
            </Button>
          </div>
        )}
        {message && <p className="text-sm text-zinc-600">{message}</p>}
      </CardContent>
    </Card>
  );
}
