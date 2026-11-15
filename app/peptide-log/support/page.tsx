import type { Metadata } from "next";
import LegalShell, { Card, PEPTIDE_LOG } from "../LegalShell";

export const metadata: Metadata = {
  title: { absolute: "Support | PepTree" },
  description: "Get help with PepTree: reminders, backups, moving to a new iPhone and deleting your data.",
  alternates: { canonical: `${PEPTIDE_LOG.base}/support` },
};

const faqs: [string, string][] = [
  ["I'm not getting reminders.", "Open iPhone Settings, then Notifications, then PepTree, and make sure Allow Notifications is on. In the app, open the protocol and check that Remind me is on and the protocol is not paused. Focus modes can also hide reminders."],
  ["How do I log a dose?", "On Today, tap the circle next to the dose. Tap the dose itself to change the time, pick an injection site, or add a note. You can also tap Log dose on the reminder."],
  ["I forgot to log yesterday.", "Open History, tap the day, then tap the dose to log it. Or use the missed doses banner on Today, which saves them at their planned time."],
  ["Where does the units number come from?", "You enter it yourself when you add a protocol: it is the number you draw on your syringe. The app never calculates doses."],
  ["How do I move my data to a new iPhone?", "Sign in with Apple in Settings on your old phone, then sign in with the same Apple ID on the new one. Everything comes back automatically. You can also export a full backup file and restore it."],
  ["Is there an account?", "Every install gets a private account automatically so your data is backed up. Sign in with Apple in Settings to keep it when you change phones."],
  ["How do I delete my account and data?", "In the app, go to Settings, then Delete account and data. It erases your account and everything you logged, on your iPhone and on our server. Cancel a subscription in your Apple ID settings."],
  ["How much does it cost?", "PepTree Pro starts with a 3-day free trial, then $19.99 a year or $5.99 a month (prices vary by country). No ads. People who used PepTree before subscriptions existed keep everything free. Cancel any time in your Apple ID settings."],
];

export default function PeptideLogSupport() {
  return (
    <LegalShell title="How can we help?" subtitle="Common questions, and a real person if you need one.">
      <Card title="Contact us">
        <p>Email us and we usually reply within 24 hours. Include your iPhone model and iOS version if something isn&apos;t working.</p>
        <a
          href={`mailto:${PEPTIDE_LOG.email}?subject=PepTree%20support`}
          className="inline-block mt-2 rounded-full bg-[#16161b] text-white px-6 py-3 font-semibold"
        >
          Email support
        </a>
      </Card>
      {faqs.map(([q, a]) => (
        <Card key={q} title={q}>
          <p>{a}</p>
        </Card>
      ))}
    </LegalShell>
  );
}
