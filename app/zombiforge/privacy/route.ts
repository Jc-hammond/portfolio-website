export const dynamic = "force-static";

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Zombie Forge Privacy Policy | HMND Studios</title><link rel="canonical" href="https://hmndstudios.com/zombiforge/privacy/"><style>body{margin:0;background:#faf9f6;color:#202023;font:17px/1.7 system-ui,sans-serif}main{max-width:720px;margin:auto;padding:64px 24px}a{color:#62412a}h1{font-size:38px;line-height:1.2}h2{font-size:23px;margin-top:32px}.eyebrow,footer{font-size:14px;color:#656469}footer{margin-top:48px;border-top:1px solid #ddd;padding-top:20px}</style></head>
<body><main><p class="eyebrow">HMND STUDIOS LLC / ZOMBIE FORGE</p><h1>Privacy Policy</h1><p>Last updated: November 15, 2026</p>
<p>This policy describes the Zombie Forge iPhone game and support provided by HMND STUDIOS LLC.</p>
<h2>Gameplay data stays on your device</h2><p>Zombie Forge stores your saved run, best results, settings, intro status and a cached full-game purchase status locally on your device. The app does not send this gameplay information to HMND Studios. Your device and backup settings may determine whether local app data is included in a device backup.</p>
<h2>No advertising or tracking</h2><p>The game has no advertising, third-party analytics SDKs, user accounts, social features or tracking. HMND Studios does not collect gameplay data through the app.</p>
<h2>Purchases</h2><p>Apple processes the optional one-time full-game purchase through the App Store. The app uses StoreKit to check whether the full game is unlocked and to restore purchases. HMND Studios does not receive your payment card details. Apple's handling of purchase and account information is governed by <a href="https://www.apple.com/legal/privacy/">Apple's Privacy Policy</a>.</p>
<h2>Support messages</h2><p>If you email us, we receive the email address and information you choose to send. We use that information to respond to your request. Please avoid sending passwords, payment details or other sensitive information.</p>
<h2>Your choices</h2><p>You can remove locally stored gameplay data by deleting the app from your device. Deleting the app does not cancel or erase an App Store purchase. You can reinstall the app and use Restore purchase with the Apple Account that made the purchase. For questions about information you sent in a support message, contact us.</p>
<h2>Changes and contact</h2><p>We will update this page if the game's privacy practices change. For privacy questions, email <a href="mailto:connor@hmndstudios.com">connor@hmndstudios.com</a>.</p>
<footer><a href="/zombiforge/support/">Zombie Forge support</a> · <a href="/">HMND Studios</a></footer></main></body></html>
`;

export function GET() {
  return new Response(html, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
