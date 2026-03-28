import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Terms of Service — I Am Alive",
  description: "Terms of Service for the I Am Alive safety check-in app.",
};

export default function TermsOfService() {
  return (
    <LegalLayout title="Terms of Service" lastUpdated="March 28, 2026">
      <p>
        These Terms of Service (&quot;Terms&quot;) govern your use of the <strong>I Am Alive</strong> mobile
        application (the &quot;App&quot;). By downloading, installing, or using the App, you agree to be bound
        by these Terms.
      </p>

      <h2>1. Acceptance of Terms</h2>
      <p>
        By accessing or using the App, you confirm that you are at least 13 years of age and agree to
        comply with these Terms. If you do not agree, please do not use the App.
      </p>

      <h2>2. Description of Service</h2>
      <p>
        I Am Alive is a safety check-in application designed for individuals living alone. The App allows
        users to perform daily check-ins and designate trusted emergency contacts (&quot;Trust Circle&quot;)
        who are automatically notified if a check-in is missed. The App also provides gamification features,
        an AI companion chatbot, and voice-based check-in capabilities.
      </p>

      <h2>3. Account &amp; Authentication</h2>
      <ul>
        <li>The App uses anonymous authentication. No email, password, or personal identity is required.</li>
        <li>Your account is tied to your device. If you uninstall the App or change devices, your data may not be recoverable.</li>
        <li>You are responsible for maintaining the security of your device and access to the App.</li>
      </ul>

      <h2>4. Trust Circle &amp; Emergency Contacts</h2>
      <ul>
        <li>
          You are solely responsible for the accuracy of the contact information you provide for your
          Trust Circle.
        </li>
        <li>
          By adding contacts, you represent that you have their consent to share their phone number
          and to receive emergency notifications from the App.
        </li>
        <li>
          The App will send automated notifications to your Trust Circle contacts when escalation is
          triggered. You acknowledge and agree to this automated communication.
        </li>
      </ul>

      <h2>5. Important Disclaimers</h2>

      <h3>5.1 Not a Replacement for Emergency Services</h3>
      <p>
        <strong>The App is NOT a substitute for emergency services (e.g., 911, 112, 999).</strong> In
        any life-threatening situation, always contact your local emergency services first. The App is
        designed as a supplementary safety tool and does not guarantee emergency response.
      </p>

      <h3>5.2 No Guarantee of Delivery</h3>
      <p>
        While we strive to ensure reliable notification delivery, we cannot guarantee that alerts to your
        Trust Circle will always be delivered successfully. Factors such as network availability, device
        settings, and third-party service outages may affect delivery.
      </p>

      <h3>5.3 Offline Functionality</h3>
      <p>
        The App is designed to work offline; however, Trust Circle notifications require an active internet
        connection. Check-ins performed offline will sync when connectivity is restored, but escalation
        alerts cannot be sent without internet access.
      </p>

      <h2>6. Acceptable Use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>Use the App for any unlawful or fraudulent purpose</li>
        <li>Deliberately trigger false emergency alerts to your Trust Circle</li>
        <li>Attempt to manipulate streaks, leaderboards, or gamification features through automated means</li>
        <li>Reverse-engineer, decompile, or tamper with the App</li>
        <li>Use the App to harass, threaten, or harm others</li>
        <li>Impersonate another person or misrepresent your identity</li>
      </ul>

      <h2>7. AI Companion (Alive Bot)</h2>
      <ul>
        <li>
          The AI companion is designed for general emotional support and entertainment purposes only.
        </li>
        <li>
          <strong>Alive Bot is not a licensed therapist, counselor, or medical professional.</strong> Its
          responses should not be considered medical, psychological, or professional advice.
        </li>
        <li>
          If you are experiencing a mental health crisis, please contact a professional helpline or
          emergency services immediately.
        </li>
      </ul>

      <h2>8. Intellectual Property</h2>
      <p>
        All content, features, branding, and functionality of the App — including but not limited to text,
        graphics, logos, icons, badges, and software — are the property of I Am Alive and are protected
        by applicable intellectual property laws.
      </p>

      <h2>9. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by applicable law, I Am Alive and its developers shall not be
        liable for any indirect, incidental, special, consequential, or punitive damages arising from
        your use of the App, including but not limited to:
      </p>
      <ul>
        <li>Failure to deliver notifications or alerts</li>
        <li>Loss of data or check-in history</li>
        <li>Reliance on AI companion responses</li>
        <li>Any harm arising from the use or inability to use the App</li>
      </ul>

      <h2>10. Indemnification</h2>
      <p>
        You agree to indemnify and hold harmless I Am Alive, its developers, and affiliates from any
        claims, damages, or expenses arising from your use of the App or violation of these Terms.
      </p>

      <h2>11. Modifications to the Service</h2>
      <p>
        We reserve the right to modify, suspend, or discontinue the App (or any part of it) at any time,
        with or without notice. We shall not be liable to you or any third party for any modification,
        suspension, or discontinuation.
      </p>

      <h2>12. Changes to These Terms</h2>
      <p>
        We may update these Terms from time to time. Changes will be posted on this page with an updated
        date. Continued use of the App after changes constitutes acceptance of the revised Terms.
      </p>

      <h2>13. Governing Law</h2>
      <p>
        These Terms shall be governed by and construed in accordance with the laws of India, without
        regard to conflict of law provisions.
      </p>

      <h2>14. Contact Us</h2>
      <p>
        If you have any questions about these Terms, please contact us at:
      </p>
      <p>
        <strong>Email:</strong> support@imalive.app
      </p>
    </LegalLayout>
  );
}
