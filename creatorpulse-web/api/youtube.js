/**
 * Vercel serverless function: GET /api/youtube?channel=<@handle | channel URL | UC… id>
 * Returns the newest public comments on a channel's latest videos, for the
 * dashboard's Sources → "Check the import" step. Nothing is written anywhere.
 *
 * Needs the Vercel environment variable YOUTUBE_API_KEY (YouTube Data API v3).
 * Only signed-in CreatorPulse users (valid Supabase session) may call it, so the
 * API allowance can't be used up by strangers.
 *
 * Quota use per call: 1 (channel) + 1 (uploads) + 1 per video = about 8 units
 * (the free daily allowance is 10,000 units).
 */

const SUPABASE_URL = 'https://xzmufeshdouwoascfklw.supabase.co';
const SUPABASE_ANON = process.env.SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh6bXVmZXNoZG91d29hc2Nma2x3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwNzQyMjcsImV4cCI6MjExMjY1MDIyN30.EYbwoqjA8NUGwVUib5k3IzpQZyqY2BZfNlGzXxbTsr8';
const YT = 'https://www.googleapis.com/youtube/v3/';
const VIDEOS = 6, PER_VIDEO = 50;

function parseChannel(raw) {
  const s = String(raw || '').trim();
  if (!s) return null;
  const id = s.match(/(UC[\w-]{22})/);
  if (id) return { id: id[1] };
  const h = s.match(/@([\w.\-]{3,30})/) || s.match(/^([\w.\-]{3,30})$/);
  return h ? { handle: '@' + h[1] } : null;
}

async function yt(path, params, key) {
  const u = new URL(YT + path);
  Object.entries({ ...params, key }).forEach(([k, v]) => u.searchParams.set(k, v));
  const r = await fetch(u);
  const j = await r.json().catch(() => ({}));
  if (!r.ok) {
    const reason = j.error && j.error.errors && j.error.errors[0] && j.error.errors[0].reason;
    const e = new Error((j.error && j.error.message) || 'YouTube error ' + r.status);
    e.reason = reason; e.status = r.status; throw e;
  }
  return j;
}

async function signedIn(req) {
  const auth = req.headers.authorization || '';
  if (!/^Bearer\s+\S+/.test(auth)) return false;
  const r = await fetch(SUPABASE_URL + '/auth/v1/user', { headers: { apikey: SUPABASE_ANON, Authorization: auth } });
  return r.ok;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const send = (code, body) => res.status(code).json(body);
  if (req.method !== 'GET') return send(405, { error: 'Use GET.' });

  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return send(503, { error: 'YouTube is not connected yet: the site owner needs to add a YouTube API key.' });
  if (!(await signedIn(req))) return send(401, { error: 'Sign in to fetch YouTube comments.' });

  const ch = parseChannel(req.query.channel);
  if (!ch) return send(400, { error: 'Enter a channel handle like @yourchannel, or a channel link.' });

  try {
    const c = await yt('channels', { part: 'snippet,contentDetails', ...(ch.id ? { id: ch.id } : { forHandle: ch.handle }) }, key);
    const channel = c.items && c.items[0];
    if (!channel) return send(404, { error: 'No YouTube channel found for ' + (ch.handle || ch.id) + '.' });

    const uploads = channel.contentDetails.relatedPlaylists.uploads;
    const pl = await yt('playlistItems', { part: 'contentDetails,snippet', playlistId: uploads, maxResults: VIDEOS }, key);
    const videos = (pl.items || []).map(i => ({ id: i.contentDetails.videoId, title: i.snippet.title }));

    const rows = [], skipped = [];
    await Promise.all(videos.map(async v => {
      try {
        const t = await yt('commentThreads', { part: 'snippet', videoId: v.id, maxResults: PER_VIDEO, order: 'time', textFormat: 'plainText' }, key);
        (t.items || []).forEach(it => {
          const s = it.snippet.topLevelComment.snippet;
          rows.push({
            authorDisplayName: s.authorDisplayName,
            textOriginal: s.textOriginal || s.textDisplay,
            publishedAt: s.publishedAt,
            likeCount: s.likeCount || 0,
            video: v.title,
            permalink: 'https://www.youtube.com/watch?v=' + v.id + '&lc=' + it.id
          });
        });
      } catch (e) {
        skipped.push({ video: v.title, reason: e.reason === 'commentsDisabled' ? 'comments are turned off' : e.message });
      }
    }));

    rows.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
    return send(200, { channel: { id: channel.id, title: channel.snippet.title }, videos: videos.length, skipped, comments: rows });
  } catch (e) {
    if (e.reason === 'quotaExceeded') return send(429, { error: 'Today’s YouTube allowance is used up. Try again tomorrow.' });
    if (e.status === 400 || e.status === 403) return send(502, { error: 'YouTube refused the request: ' + e.message });
    return send(502, { error: 'Could not reach YouTube: ' + e.message });
  }
};
