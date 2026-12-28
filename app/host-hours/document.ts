export function hostHoursPage(section: "support" | "privacy", content: string) {
  const support = section === "support";
  const title = support ? "Host Hours support" : "Privacy policy";
  const other = support ? "privacy" : "support";

  return new Response(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · Host Hours</title>
<link rel="icon" href="/host-hours.png">
<link rel="canonical" href="https://connorhammond.dev/host-hours/${section}">
<style>
* { box-sizing:border-box }
body { margin:0; color:#183149; background:#fffdf9; font:17px/1.6 system-ui,sans-serif }
main { max-width:720px; margin:auto; padding:clamp(24px,7vw,80px) 24px }
header,footer { display:flex; flex-wrap:wrap; align-items:center; gap:14px; font-weight:650 }
img { border-radius:24%; width:66px; height:66px }
header a { margin-left:auto }
h1,h2 { line-height:1.15; letter-spacing:-.035em; text-wrap:balance }
h1 { font-size:clamp(34px,6vw,48px); margin:44px 0 16px }
h2 { font-size:23px; margin:36px 0 8px }
p { margin:8px 0 16px }
a { color:#185d43; text-underline-offset:3px; overflow-wrap:anywhere }
aside { padding:18px; border-radius:18px; background:#ffebd8 }
footer { margin-top:44px; border-top:1px solid #e4ddd6; padding-top:20px; font-size:15px }
</style>
</head>
<body><main>
<header><img src="/host-hours.png" alt="">Host Hours<a href="/host-hours/${other}">${support ? "Privacy" : "Support"}</a></header>
<h1>${title}</h1>
${content}
<h2>Contact</h2>
<p>Email <a href="mailto:connor@hmndstudios.com?subject=Host%20Hours">connor@hmndstudios.com</a>. Please leave out guest details, receipts, addresses and private calendar links.</p>
<footer><a href="/">Connor Hammond</a> · <a href="/host-hours/${other}">${support ? "Privacy policy" : "Host Hours support"}</a></footer>
</main></body></html>`, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
