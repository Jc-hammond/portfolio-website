import { hostHoursPage } from "../document";

export const dynamic = "force-static";

export function GET() {
  return hostHoursPage("privacy", `
<p>Effective December 28, 2026</p>
<aside>Host Hours works without an account. The developer does not receive your rental log. The app contains no advertising or third-party analytics.</aside>
<h2>Records and receipts</h2>
<p>Host Hours stores property details, contacts, stays, tasks, time entries, notes and expenses on your device. When you choose an image or scan a receipt, the app reads it on the device and saves the original file. You control which reports you export and where you share them.</p>
<h2>Optional time suggestions</h2>
<p>On iPhone, location permission lets the device detect when you enter or leave the area you set around the rental, including in the background with Always access. On Mac, the app checks whether your chosen app is active and estimates idle time. It does not read window titles, browsing history or what you type. Suggestions stay on the device until saved as time entries. You can turn off detection in Tracking.</p>
<h2>iCloud Drive</h2>
<p>If you enable sync, the selected folder holds copies of your records, original attachments and any saved calendar link. Anyone with access to the folder could read them. Choose a private folder. Apple manages iCloud Drive under its <a href="https://www.apple.com/legal/privacy/">privacy policy</a>. Your device backups may also contain app data.</p>
<h2>Airbnb calendar</h2>
<p>When you connect a calendar, the app saves your private link and requests reservations directly from Airbnb. Airbnb receives the link and network information such as your IP address. Disconnecting stops refreshes and retains imported stays. Protect the link as you would a password.</p>
<h2>Removing data</h2>
<p>Disconnect sync on all devices first. Clear all local data in More resets the log on that device. Separate files, including attachments, may remain in app storage. To remove those copies, remove the app and its data from each device. Delete the dedicated sync folder, exports and any backups separately if you no longer need them.</p>
<h2>Support and beta feedback</h2>
<p>If you contact support, the developer receives the address and details you provide to resolve your request. Apple handles TestFlight distribution, diagnostics and feedback and may share reports with the developer.</p>`);
}
