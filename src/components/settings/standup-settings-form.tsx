"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Config = {
  timezone: string;
  submitByHour: number;
  submitByMinute: number;
  graceMinutes: number;
} | null;

export function StandupSettingsForm({ config }: { config: Config }) {
  const [timezone, setTimezone] = useState(config?.timezone ?? "UTC");
  const [submitByHour, setSubmitByHour] = useState(config?.submitByHour ?? 10);
  const [submitByMinute, setSubmitByMinute] = useState(config?.submitByMinute ?? 30);
  const [graceMinutes, setGraceMinutes] = useState(config?.graceMinutes ?? 15);
  const [message, setMessage] = useState("");

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/settings/standup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ timezone, submitByHour, submitByMinute, graceMinutes }),
    });
    setMessage(res.ok ? "Saved!" : "Failed to save");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Standup window</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={save} className="grid gap-3 md:grid-cols-2">
          <label className="text-sm">
            Timezone
            <input
              className="mt-1 w-full rounded-lg border px-3 py-2"
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
            />
          </label>
          <label className="text-sm">
            Submit by hour
            <input
              type="number"
              className="mt-1 w-full rounded-lg border px-3 py-2"
              value={submitByHour}
              onChange={(e) => setSubmitByHour(Number(e.target.value))}
            />
          </label>
          <label className="text-sm">
            Submit by minute
            <input
              type="number"
              className="mt-1 w-full rounded-lg border px-3 py-2"
              value={submitByMinute}
              onChange={(e) => setSubmitByMinute(Number(e.target.value))}
            />
          </label>
          <label className="text-sm">
            Grace minutes
            <input
              type="number"
              className="mt-1 w-full rounded-lg border px-3 py-2"
              value={graceMinutes}
              onChange={(e) => setGraceMinutes(Number(e.target.value))}
            />
          </label>
          <Button type="submit" className="md:col-span-2">
            Save standup settings
          </Button>
          {message && <p className="text-sm text-zinc-600">{message}</p>}
        </form>
      </CardContent>
    </Card>
  );
}
