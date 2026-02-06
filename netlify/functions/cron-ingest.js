exports.handler = async () => {
  // Netlify Scheduled Function (optional):
  // Call the Ops ingest endpoint. In production you should protect /api/ops/ingest with a secret header.
  const site = process.env.NEXT_PUBLIC_SITE_URL;
  if (!site) return { statusCode: 500, body: "NEXT_PUBLIC_SITE_URL missing" };

  const url = `${site.replace(/\/$/, "")}/api/ops/ingest`;
  const res = await fetch(url, { method: "POST" });
  const text = await res.text();
  return { statusCode: res.status, body: text };
};
