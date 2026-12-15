export default async function handler(req, res) {
  try {
    const response = await fetch("https://api.github.com/users/ashleyscomputer/events/public?per_page=100", {
      headers: { "User-Agent": "AshleyPortfolio" },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error();
    const events = await response.json();
    const today = Math.floor(Date.now() / 86400000);
    const dates = events.map(event => Math.floor(Date.parse(event.created_at) / 86400000));
    if (dates.length === 100 && Math.min(...dates) > today - 6) throw new Error();
    const days = new Set(dates.filter(date => date >= today - 6 && date <= today)).size;
    res.setHeader("Cache-Control", "public, max-age=300, s-maxage=1800, stale-while-revalidate=3600");
    res.status(200).json({ days });
  } catch {
    res.status(503).end();
  }
}
