export async function POST(req) {
  const { url } = await req.json();

  try {
    const res = await fetch(url);
    const html = await res.text();

    const titleMatch = html.match(/<title>(.*?)<\/title>/);
    const title = titleMatch ? titleMatch[1] : "No title";

    return Response.json({
      summary: title,
      source: url,
      timestamp: new Date()
    });
  } catch {
    return Response.json({ error: "Failed to fetch" });
  }
}