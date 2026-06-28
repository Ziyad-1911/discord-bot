const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildMembers,
  ],
});

const WATCH_CHANNEL_ID  = "1342895320006262809";
const NOTIFY_CHANNEL_ID = "1374133668192456804";
const BOT_TOKEN         = "process.env.DISCORD_TOKEN";

client.once("ready", () => {
  console.log(`Bot is online as ${client.user.tag}`);
});

client.on("voiceStateUpdate", async (oldState, newState) => {
  console.log("Voice event detected! Channel ID:", newState.channelId);
  if (!newState.channelId) return;
  if (oldState.channelId === newState.channelId) return;
  if (newState.channelId !== WATCH_CHANNEL_ID) return;

  const member = newState.member;
  const channel = newState.channel;

  const notifyChannel = await client.channels.fetch(NOTIFY_CHANNEL_ID).catch(() => null);
  if (!notifyChannel) return;

  await notifyChannel.send(`🔔 **${member.displayName}** just joined **${channel.name}**!`);
});

client.login(BOT_TOKEN);