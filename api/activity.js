export default async function handler(req, res) {
  try {
    const response = await fetch("https://api.github.com/users/ashleyscomputer/events/public?per_page=100", {
      headers: { "User-Agent": "AshleyPortfolio" },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error();
    const events = await response.json();
    const localDay = ms => Math.floor((ms + 7200000) / 86400000); // South Africa, UTC+2
    const today = localDay(Date.now());
    const dates = events.map(event => localDay(Date.parse(event.created_at)));
    if (dates.length === 100 && Math.min(...dates) > today - 6) throw new Error();
    const days = dates.includes(today) ? new Set(dates.filter(date => date >= today - 6 && date <= today)).size : 0;
    const ttl = Math.min(900, Math.max(0, (today + 1) * 86400 - 7200 - Math.ceil(Date.now() / 1000)));
    res.setHeader("Cache-Control", `public, max-age=0, s-maxage=${ttl}`);
    res.status(200).json({ days });
  } catch {
    res.status(503).end();
  }
}
