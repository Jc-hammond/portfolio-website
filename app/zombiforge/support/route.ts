export const dynamic = "force-static";

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Zombie Forge Support | HMND Studios</title><link rel="canonical" href="https://hmndstudios.com/zombiforge/support/"><style>body{margin:0;background:#faf9f6;color:#202023;font:17px/1.7 system-ui,sans-serif}main{max-width:720px;margin:auto;padding:64px 24px}a{color:#62412a}h1{font-size:38px;line-height:1.2}h2{font-size:23px;margin-top:32px}.eyebrow,footer{font-size:14px;color:#656469}footer{margin-top:48px;border-top:1px solid #ddd;padding-top:20px}</style></head>
<body><main><p class="eyebrow">HMND STUDIOS LLC / ZOMBIE FORGE</p><h1>Zombie Forge support</h1><p>Need help keeping the plant running? Email <a href="mailto:connor@hmndstudios.com?subject=Zombie Forge%20support">connor@hmndstudios.com</a>.</p>
<p>For a bug report, include your iPhone model, iOS version, the app version and what happened. A screenshot can help. Please avoid including passwords or payment details.</p>
<h2>What's free?</h2><p>You can play through the first boss for free. One optional, non-consumable purchase unlocks the rest of the game. There are no subscriptions or ads.</p>
<h2>Restore the full-game unlock</h2><p>Use Restore purchase in Settings or on the full-game unlock screen. Use the same Apple Account that made the original purchase. If the purchase is awaiting approval, access becomes available after Apple approves it.</p>
<h2>Saved games</h2><p>The game saves your run at the start of each build phase. You can continue a saved run from the title screen. Deleting the app can remove your locally stored progress and settings.</p>
<h2>Billing and refunds</h2><p>Apple handles App Store billing. For purchase history or refund requests, visit <a href="https://reportaproblem.apple.com/">Apple's purchase support page</a>.</p>
<footer><a href="/zombiforge/privacy/">Privacy Policy</a> · <a href="/">HMND Studios</a></footer></main></body></html>
`;

export function GET() {
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
