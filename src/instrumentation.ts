export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs" && process.env.DISCORD_BOT_TOKEN) {
    const { startDiscordBot } = await import("@/lib/integrations/discord-bot");
    await startDiscordBot();
  }
}
