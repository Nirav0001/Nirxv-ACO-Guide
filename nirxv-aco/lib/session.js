// lib/session.js
export function getSession(req) {
  try {
    const cookie = req.cookies?.nirxv_session;
    if (!cookie) return null;
    const data = JSON.parse(Buffer.from(cookie, 'base64').toString('utf8'));
    if (data.exp < Date.now()) return null;
    return data;
  } catch {
    return null;
  }
}
