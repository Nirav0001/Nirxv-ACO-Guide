// pages/api/auth/callback.js
export default async function handler(req, res) {
  const { code } = req.query;

  if (!code) return res.redirect('/guide?error=no_code');

  try {
    // Exchange code for token
    const tokenRes = await fetch('https://discord.com/api/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id:     process.env.DISCORD_CLIENT_ID,
        client_secret: process.env.DISCORD_CLIENT_SECRET,
        grant_type:    'authorization_code',
        code,
        redirect_uri:  process.env.DISCORD_REDIRECT_URI,
      }),
    });

    const tokenData = await tokenRes.json();
    if (!tokenData.access_token) return res.redirect('/guide?error=token_failed');

    // Get user info
    const userRes = await fetch('https://discord.com/api/users/@me', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    const user = await userRes.json();

    // Get guild member info (checks roles)
    const memberRes = await fetch(
      `https://discord.com/api/users/@me/guilds/${process.env.DISCORD_GUILD_ID}/member`,
      { headers: { Authorization: `Bearer ${tokenData.access_token}` } }
    );
    const member = await memberRes.json();

    const ACO_ROLE_ID    = process.env.ACO_ROLE_ID;
    const OG_ACO_ROLE_ID = process.env.OG_ACO_ROLE_ID;

    const hasAccess =
      member.roles &&
      (member.roles.includes(ACO_ROLE_ID) || member.roles.includes(OG_ACO_ROLE_ID));

    // Store in cookie (simple base64 — not sensitive, just role access)
    const sessionData = {
      username:  user.username,
      avatar:    user.avatar,
      id:        user.id,
      hasAccess: !!hasAccess,
      exp:       Date.now() + 1000 * 60 * 60 * 24, // 24h
    };

    const encoded = Buffer.from(JSON.stringify(sessionData)).toString('base64');
    res.setHeader('Set-Cookie', `nirxv_session=${encoded}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400`);
    res.redirect('/guide');
  } catch (err) {
    console.error(err);
    res.redirect('/guide?error=server_error');
  }
}
