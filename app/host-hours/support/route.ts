import { hostHoursPage } from "../document";

export const dynamic = "force-static";

export function GET() {
  return hostHoursPage("support", `
<p>Host Hours helps you manage one vacation rental on iPhone, iPad and Mac. Start with your property name, or explore the sample house before entering real data.</p>
<aside><strong>Already set up on another device?</strong> Choose Open from iCloud Drive on the welcome screen. Select your existing folder before adding a property.</aside>
<h2>Keep two devices in sync</h2>
<p>On your first device, open More and choose Sync with iCloud Drive. Create an empty private folder. Wait for iCloud to upload it, then open that same folder on the second device using the same Apple Account.</p>
<p>If changes are missing, check that both devices are online, iCloud Drive is on and the folders match. Open More and choose Sync now. Host Hours keeps separate logs separate, even if two properties have the same name.</p>
<h2>Bring in reservations</h2>
<p>Copy your <a href="https://www.airbnb.com/help/article/99">Airbnb calendar export link</a>. In Calendar, choose Airbnb &amp; stays, paste the link and tap Import stays. Use Refresh now for recent changes. Blocked nights are skipped. Change imported dates on Airbnb.</p>
<h2>Track your time</h2>
<p>Start and stop the timer for a task. For optional suggestions, open More and choose Tracking. On iPhone, set your location while at the rental. On Mac, select an open work app. Review suggested sessions before counting them.</p>
<h2>Save a receipt</h2>
<p>Choose Add receipt. Scan on iPhone or choose a photo or PDF. Check the merchant, date and total. If you’ve already recorded the cost, attach the receipt to that expense.</p>
<h2>Report a problem</h2>
<p>Include your device, software version, what you tried and what happened. During the beta you can also send feedback in TestFlight.</p>`);
}
