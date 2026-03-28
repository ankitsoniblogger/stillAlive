import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Privacy Policy — I Am Alive",
  description: "Privacy Policy for the I Am Alive safety check-in app.",
};

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="March 28, 2026">
      <p>
        This Privacy Policy describes how <strong>I Am Alive</strong> (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;)
        collects, uses, and protects information when you use our mobile application (the &quot;App&quot;).
        By using the App, you agree to the practices described in this policy.
      </p>

      <h2>1. Information We Collect</h2>

      <h3>1.1 Information Collected Automatically</h3>
      <ul>
        <li>
          <strong>Anonymous Device Identifier:</strong> We generate a unique, anonymous device-specific ID
          for authentication purposes. We do not collect your name, email address, phone number, or any
          other personally identifiable information for your account.
        </li>
        <li>
          <strong>Check-In Data:</strong> Timestamps of your daily check-ins, streak counts, and milestone
          achievements are stored to provide core app functionality.
        </li>
        <li>
          <strong>App Usage Data:</strong> Basic usage analytics such as app opens, feature usage, and
          crash reports to help us improve the App.
        </li>
      </ul>

      <h3>1.2 Information You Provide Voluntarily</h3>
      <ul>
        <li>
          <strong>Trust Circle Contacts:</strong> Names, relationships, and phone numbers of emergency
          contacts you add to your Trust Circle. This data is stored securely and used solely for
          emergency notification purposes.
        </li>
        <li>
          <strong>Voice Data:</strong> If you enable voice check-in, audio is processed on-device for
          speech recognition. We do not store, transmit, or retain any audio recordings.
        </li>
        <li>
          <strong>Chat Messages:</strong> Messages sent to the AI companion (Alive Bot) are processed
          to generate responses. We do not use chat content for advertising or share it with third parties.
        </li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <p>We use the collected information to:</p>
      <ul>
        <li>Provide and maintain the safety check-in service</li>
        <li>Send reminders and escalation alerts when check-ins are missed</li>
        <li>Notify your Trust Circle contacts in emergency situations</li>
        <li>Track your streaks, milestones, and leaderboard position</li>
        <li>Power the AI companion chat feature</li>
        <li>Improve app performance and fix bugs</li>
      </ul>

      <h2>3. Data Storage &amp; Security</h2>
      <ul>
        <li>
          All data is stored using <strong>Google Firebase</strong>, which provides industry-standard
          encryption in transit (TLS) and at rest.
        </li>
        <li>
          The App is designed with an <strong>offline-first architecture</strong> — your data is stored
          locally on your device and syncs to the cloud when a connection is available.
        </li>
        <li>
          We implement appropriate technical and organizational security measures to protect your data
          against unauthorized access, alteration, or destruction.
        </li>
      </ul>

      <h2>4. Data Sharing</h2>
      <p>We do <strong>not</strong> sell, rent, or trade your personal information. We may share data only in the following cases:</p>
      <ul>
        <li>
          <strong>Emergency Contacts:</strong> Your Trust Circle contacts will receive notifications
          (including your name/alias if provided) when a check-in is missed and escalation is triggered.
        </li>
        <li>
          <strong>Service Providers:</strong> We use Google Firebase for backend infrastructure. Firebase
          processes data in accordance with{" "}
          <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">
            Google&apos;s Privacy Policy
          </a>.
        </li>
        <li>
          <strong>Legal Requirements:</strong> We may disclose information if required by law, court order,
          or governmental authority.
        </li>
      </ul>

      <h2>5. Permissions</h2>
      <p>The App may request the following device permissions:</p>
      <ul>
        <li>
          <strong>Microphone:</strong> Required only if you enable voice check-in. Audio is processed
          on-device and is never stored or transmitted.
        </li>
        <li>
          <strong>Speech Recognition (iOS):</strong> Used for voice command detection. Processing happens
          locally on your device.
        </li>
        <li>
          <strong>Notifications:</strong> Used to send check-in reminders and escalation alerts.
        </li>
        <li>
          <strong>Internet Access:</strong> Required for cloud sync, leaderboard, and Trust Circle notifications.
        </li>
      </ul>

      <h2>6. Children&apos;s Privacy</h2>
      <p>
        The App is not directed at children under the age of 13. We do not knowingly collect personal
        information from children. If you believe a child has provided us with data, please contact us
        and we will promptly delete it.
      </p>

      <h2>7. Data Retention</h2>
      <ul>
        <li>Your data is retained as long as the App remains installed and your anonymous account is active.</li>
        <li>
          You may request deletion of all your data at any time. See our{" "}
          <a href="/data-deletion">Data Deletion</a> page for instructions.
        </li>
        <li>
          If your account is inactive for more than 12 months, we may automatically delete your data.
        </li>
      </ul>

      <h2>8. Your Rights</h2>
      <p>Depending on your jurisdiction, you may have the right to:</p>
      <ul>
        <li>Access the personal data we hold about you</li>
        <li>Request correction of inaccurate data</li>
        <li>Request deletion of your data</li>
        <li>Object to or restrict certain data processing</li>
        <li>Data portability</li>
      </ul>
      <p>
        To exercise any of these rights, please contact us at the email address provided below.
      </p>

      <h2>9. Third-Party Services</h2>
      <p>The App uses the following third-party services:</p>
      <ul>
        <li><strong>Google Firebase</strong> — Authentication, database, cloud storage, and analytics</li>
        <li><strong>WhatsApp</strong> — Used for sending Trust Circle invitations (opens WhatsApp externally)</li>
      </ul>
      <p>
        Each third-party service has its own privacy policy governing the use of your information.
      </p>

      <h2>10. Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Changes will be posted on this page with
        an updated &quot;Last updated&quot; date. Continued use of the App after changes constitutes
        acceptance of the revised policy.
      </p>

      <h2>11. Contact Us</h2>
      <p>
        If you have any questions or concerns about this Privacy Policy or our data practices, please
        contact us at:
      </p>
      <p>
        <strong>Email:</strong> privacy@imalive.app
      </p>
    </LegalLayout>
  );
}
