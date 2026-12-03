// Build a same-origin API URL from fixed path segments.
//
// Every caller-supplied segment is percent-encoded, so an id can never
// change the host, escape the /api/ prefix, or inject extra path segments
// or query parameters. These fetch() calls run in the browser against the
// site's own origin — there is no server-side request, so SSRF does not
// apply — but the fixed base + encoding keeps the URL well-formed even
// for a hostile id.
export function apiUrl(segments, query) {
  const path = "/api/" + segments.map((s) => encodeURIComponent(String(s))).join("/");
  if (!query) return path;
  const qs = new URLSearchParams(query).toString();
  return qs ? path + "?" + qs : path;
}
