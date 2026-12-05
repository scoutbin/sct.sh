const TOOLS = new Set(["digest", "explore", "pin", "review"]);
const ORG_URL = "https://github.com/scoutbin";
const RAW_URL = "https://raw.githubusercontent.com/scoutbin";
const POWERSHELL = /PowerShell\//;

export function resolve(path: string, userAgent: string): string | null {
  if (path === "/") return ORG_URL;
  const tool = path.slice(1);
  if (!TOOLS.has(tool)) return null;
  const installer = POWERSHELL.test(userAgent) ? "install.ps1" : "install.sh";
  return `${RAW_URL}/${tool}/main/${installer}`;
}

export default {
  fetch(request: Request): Response {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response(null, {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      });
    }
    const { pathname } = new URL(request.url);
    const target = resolve(pathname, request.headers.get("User-Agent") ?? "");
    if (target === null) return new Response("not found\n", { status: 404 });
    return new Response(null, {
      status: 302,
      headers: { Location: target, Vary: "User-Agent" },
    });
  },
};
