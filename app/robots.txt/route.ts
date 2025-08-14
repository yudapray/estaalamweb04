
export async function GET() {
  const body = `User-agent: *
Allow: /
Sitemap: https://www.estaalam.co.id/sitemap.xml
`;
  return new Response(body, { headers: { "Content-Type": "text/plain" } });
}
