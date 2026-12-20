// Vercel serverless endpoint: fetch GitHub release statistics server-side.
// This avoids browser CORS/extensions and shares a cached response between visitors.
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
  res.setHeader("Access-Control-Allow-Methods", "GET");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const response = await fetch(
      "https://api.github.com/repos/humblelyy/Humble-Music-Player-/releases/tags/v2.0.0",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          "User-Agent": "HUMBLE-MUSIC-Website"
        }
      }
    );

    if (!response.ok) {
      return res.status(502).json({
        error: "GitHub release statistics are temporarily unavailable",
        upstreamStatus: response.status
      });
    }

    const release = await response.json();
    if (!Array.isArray(release.assets)) {
      return res.status(502).json({ error: "Invalid GitHub release response" });
    }

    const total = release.assets.reduce((sum, asset) => {
      const count = Number(asset.download_count);
      return sum + (Number.isFinite(count) ? count : 0);
    }, 0);

    return res.status(200).json({
      total,
      tag_name: release.tag_name || "v2.0.0",
      updated_at: new Date().toISOString()
    });
  } catch (error) {
    return res.status(502).json({ error: "Unable to reach GitHub" });
  }
}
