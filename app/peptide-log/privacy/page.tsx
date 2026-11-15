import type { Metadata } from "next";
import LegalShell, { Card, PEPTIDE_LOG } from "../LegalShell";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | PepTree" },
  description: "How PepTree stores, syncs and protects your doses, food and weight data, and how to delete it.",
  alternates: { canonical: `${PEPTIDE_LOG.base}/privacy` },
};

const sections: [string, string][] = [
  ["The short version", "PepTree backs up what you log to our own server so it is safe and can follow you to a new phone. We never sell your data, never show ads and never share it for advertising."],
  ["What the app stores", "Your plan answers (goal, sex, birth year, height and weights), the protocols, doses, vial details, injection sites, notes and side effects you enter, and the meals and weigh-ins you log. Everything is kept in a database on your iPhone and copied to PepTree's server, encrypted in transit."],
  ["Accounts", "Each install gets an anonymous account automatically. If you choose Sign in with Apple, we receive an Apple user ID and, if you share it, your email address, so your data can be restored on another phone."],
  ["Food photos and descriptions", "When you ask for a calorie estimate, the photo or text is sent to our server and to Microsoft Azure OpenAI to work out the estimate. We do not keep the photo after the estimate is returned."],
  ["Subscriptions", "Purchases are handled by Apple. RevenueCat processes your subscription status for us. We never see your payment details."],
  ["Analytics", "We use PostHog to count app events, such as finishing onboarding or logging a meal, to improve the app. These events never include compound names, doses, food or body measurements."],
  ["Reminders", "Reminders are local notifications scheduled on your iPhone."],
  ["Face ID", "If you turn on the app lock, iOS checks your face or passcode. The app never receives your biometric data."],
  ["Deleting your data", "In the app, go to Settings, then Delete account and data. This erases your account and everything you logged, on your iPhone and on our server, straight away. A subscription is managed by Apple and is cancelled in your Apple ID settings."],
  ["Medical disclaimer", "PepTree is for personal tracking. Calorie and protein targets are general estimates. It does not give medical advice and does not recommend or calculate doses. Follow your clinician's guidance."],
  ["Children", "The app is not directed at children under 17."],
  ["Changes", "If this policy changes, the new version will appear in the app and on this page with a new date."],
];

export default function PeptideLogPrivacy() {
  return (
    <LegalShell title="Privacy policy" subtitle={`Last updated ${PEPTIDE_LOG.updated}`}>
      {sections.map(([t, b]) => (
        <Card key={t} title={t}>
          <p>{b}</p>
        </Card>
      ))}
      <Card title="Contact">
        <p>
          {PEPTIDE_LOG.company}, <a className="text-[#7c5cfa] font-medium" href={`mailto:${PEPTIDE_LOG.email}`}>{PEPTIDE_LOG.email}</a>
        </p>
      </Card>
    </LegalShell>
  );
}
