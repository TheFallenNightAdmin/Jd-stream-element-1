const GUILD_ID = '1517034768922050650';
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  try {
    const response = await fetch(`https://discord.com/api/guilds/${GUILD_ID}/widget.json`);
    if (!response.ok) {
      throw new Error(`Discord widget request failed: ${response.status}. Make sure Server Settings > Widget > "Enable Server Widget" is turned on.`);
    }
    const data = await response.json();
    // Note: the public widget endpoint only exposes online presence count,
    // not total member count. This is a Discord API limitation, not a bug.
    res.status(200).json({
      online: data.presence_count ?? 0
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
