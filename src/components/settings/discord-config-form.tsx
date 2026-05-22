"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type DiscordConfig = {
  guildId: string | null;
  workingChannelIds: string;
  awayChannelIds: string;
} | null;

export function DiscordConfigForm({
  config,
  discordLinked,
}: {
  config: DiscordConfig;
  discordLinked: boolean;
}) {
  const [guildId, setGuildId] = useState(config?.guildId ?? "");
  const [workingChannels, setWorkingChannels] = useState(
    () => {
      try {
        return (JSON.parse(config?.workingChannelIds ?? "[]") as string[]).join(", ");
      } catch {
        return "";
      }
    },
  );
  const [awayChannels, setAwayChannels] = useState(() => {
    try {
      return (JSON.parse(config?.awayChannelIds ?? "[]") as string[]).join(", ");
    } catch {
      return "";
    }
  });
  const [message, setMessage] = useState("");

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/integrations/discord/config", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        guildId: guildId || undefined,
        workingChannelIds: workingChannels
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        awayChannelIds: awayChannels
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      }),
    });
    setMessage(res.ok ? "Discord config saved" : "Failed");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Discord presence</CardTitle>
        <p className="text-sm text-zinc-500">
          Account linked: {discordLinked ? "Yes" : "No — connect Discord account first"}
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={save} className="space-y-3">
          <label className="block text-sm">
            Guild ID
            <input
              className="mt-1 w-full rounded-lg border px-3 py-2"
              value={guildId}
              onChange={(e) => setGuildId(e.target.value)}
              placeholder="Discord server ID"
            />
          </label>
          <label className="block text-sm">
            Working voice channel IDs (comma-separated)
            <input
              className="mt-1 w-full rounded-lg border px-3 py-2"
              value={workingChannels}
              onChange={(e) => setWorkingChannels(e.target.value)}
            />
          </label>
          <label className="block text-sm">
            Away channel IDs (comma-separated)
            <input
              className="mt-1 w-full rounded-lg border px-3 py-2"
              value={awayChannels}
              onChange={(e) => setAwayChannels(e.target.value)}
            />
          </label>
          <Button type="submit">Save Discord config</Button>
          {message && <p className="text-sm">{message}</p>}
        </form>
      </CardContent>
    </Card>
  );
}
