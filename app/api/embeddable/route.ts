import type { NextRequest } from "next/server";
import { isEmbeddable } from "../../_lib/embeddable";

/** In seconds. A "no" may just be a slow site, so it is forgotten sooner. */
const REMEMBER = { yes: 60 * 60 * 24, no: 60 };

/**
 * GET /api/embeddable?url=… tells Cirrus if a site can be shown in an iframe.
 * It only ever answers true or false, never anything from the site itself.
 */
export async function GET(request: NextRequest) {
  // Only for this website, not a free service for others.
  if (request.headers.get("sec-fetch-site") !== "same-origin") {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }

  const url = request.nextUrl.searchParams.get("url");
  if (!url) {
    return Response.json({ error: "Missing url" }, { status: 400 });
  }

  const embeddable = await isEmbeddable(url);
  const maxAge = embeddable ? REMEMBER.yes : REMEMBER.no;
  return Response.json(
    { embeddable },
    { headers: { "Cache-Control": `private, max-age=${maxAge}` } },
  );
}
