import assert from "node:assert/strict";
import { test } from "node:test";
import worker from "../src/index.ts";

const RAW = "https://raw.githubusercontent.com/scoutbin";
const CURL = "curl/8.11.0";
const WINDOWS_POWERSHELL =
  "Mozilla/5.0 (Windows NT; Windows NT 10.0; en-US) WindowsPowerShell/5.1.26100.1";
const PWSH =
  "Mozilla/5.0 (Windows NT 10.0; Microsoft Windows 10.0.26100; en-US) PowerShell/7.5.0";

const testcases = [
  {
    name: "curl gets install.sh",
    path: "/pin",
    userAgent: CURL,
    status: 302,
    location: `${RAW}/pin/main/install.sh`,
  },
  {
    name: "wget gets install.sh",
    path: "/review",
    userAgent: "Wget/1.24.5",
    status: 302,
    location: `${RAW}/review/main/install.sh`,
  },
  {
    name: "missing user agent gets install.sh",
    path: "/digest",
    userAgent: null,
    status: 302,
    location: `${RAW}/digest/main/install.sh`,
  },
  {
    name: "Windows PowerShell gets install.ps1",
    path: "/explore",
    userAgent: WINDOWS_POWERSHELL,
    status: 302,
    location: `${RAW}/explore/main/install.ps1`,
  },
  {
    name: "pwsh gets install.ps1",
    path: "/pin",
    userAgent: PWSH,
    status: 302,
    location: `${RAW}/pin/main/install.ps1`,
  },
  {
    name: "root goes to the org",
    path: "/",
    userAgent: CURL,
    status: 302,
    location: "https://github.com/scoutbin",
  },
  {
    name: "query string is ignored",
    path: "/pin?x=1",
    userAgent: CURL,
    status: 302,
    location: `${RAW}/pin/main/install.sh`,
  },
  {
    name: "unknown tool is not found",
    path: "/spine",
    userAgent: CURL,
    status: 404,
    location: null,
  },
  {
    name: "nested path is not found",
    path: "/pin/install.sh",
    userAgent: CURL,
    status: 404,
    location: null,
  },
  {
    name: "trailing slash is not found",
    path: "/pin/",
    userAgent: CURL,
    status: 404,
    location: null,
  },
  {
    name: "case differs is not found",
    path: "/Pin",
    userAgent: CURL,
    status: 404,
    location: null,
  },
  {
    name: "path traversal is not found",
    path: "/pin/..%2F..%2Fother",
    userAgent: CURL,
    status: 404,
    location: null,
  },
  {
    name: "POST is not allowed",
    path: "/pin",
    userAgent: CURL,
    method: "POST",
    status: 405,
    location: null,
  },
  {
    name: "HEAD redirects",
    path: "/pin",
    userAgent: CURL,
    method: "HEAD",
    status: 302,
    location: `${RAW}/pin/main/install.sh`,
  },
];

for (const tc of testcases) {
  test(tc.name, () => {
    const headers = new Headers();
    if (tc.userAgent !== null) headers.set("User-Agent", tc.userAgent);
    const response = worker.fetch(
      new Request(`https://sct.sh${tc.path}`, {
        method: tc.method ?? "GET",
        headers,
      }),
    );
    assert.equal(response.status, tc.status);
    assert.equal(response.headers.get("Location"), tc.location);
  });
}
