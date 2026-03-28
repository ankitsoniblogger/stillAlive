import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Data Deletion — I Am Alive",
  description: "How to request deletion of your data from the I Am Alive app.",
};

export default function DataDeletion() {
  return (
    <LegalLayout title="Data Deletion" lastUpdated="March 28, 2026">
      <p>
        At <strong>I Am Alive</strong>, we respect your right to control your personal data. This page
        explains how you can request the deletion of your data and what happens when you do.
      </p>

      <h2>1. How to Delete Your Data</h2>

      <h3>Option A: Delete from Within the App</h3>
      <ol>
        <li>Open the <strong>I Am Alive</strong> app</li>
        <li>Go to <strong>Settings</strong></li>
        <li>Tap <strong>&quot;Delete My Account &amp; Data&quot;</strong></li>
        <li>Confirm the deletion when prompted</li>
      </ol>
      <p>
        This will immediately delete your account and all associated data from our servers.
      </p>

      <h3>Option B: Request via Email</h3>
      <p>
        If you are unable to access the App, you can request data deletion by sending an email to:
      </p>
      <p>
        <strong>Email:</strong>{" "}
        <a href="mailto:privacy@imalive.app">privacy@imalive.app</a>
      </p>
      <p>
        Please include &quot;Data Deletion Request&quot; in the subject line. To help us identify your account,
        please provide the following (if available):
      </p>
      <ul>
        <li>The device you used with the App (make and model)</li>
        <li>Approximate date you last used the App</li>
        <li>Your display name or alias (if you set one)</li>
      </ul>
      <p>
        We will process your request within <strong>30 days</strong> and confirm deletion via email.
      </p>

      <h2>2. What Data Is Deleted</h2>
      <p>When you request data deletion, the following data is permanently removed:</p>
      <ul>
        <li><strong>Account data:</strong> Your anonymous device ID and authentication credentials</li>
        <li><strong>Check-in history:</strong> All timestamps, streaks, and milestone records</li>
        <li><strong>Trust Circle:</strong> All emergency contact information you added</li>
        <li><strong>Chat history:</strong> All messages exchanged with Alive Bot</li>
        <li><strong>Leaderboard data:</strong> Your rank and streak data are removed from the global leaderboard</li>
        <li><strong>Preferences:</strong> All settings and configuration choices</li>
      </ul>

      <h2>3. What Data May Be Retained</h2>
      <p>In certain cases, we may retain limited data as required:</p>
      <ul>
        <li>
          <strong>Aggregated analytics:</strong> Non-identifiable, aggregated usage statistics (e.g.,
          total app installs) that cannot be linked back to you.
        </li>
        <li>
          <strong>Legal obligations:</strong> Data that we are required to retain by law, regulation,
          or legal proceedings will be kept for the minimum required period.
        </li>
      </ul>

      <h2>4. Effects of Deletion</h2>
      <p>Please be aware that once your data is deleted:</p>
      <ul>
        <li>Your check-in streaks, badges, and milestones <strong>cannot be recovered</strong></li>
        <li>Your Trust Circle contacts will no longer receive alerts from your account</li>
        <li>Your leaderboard position will be removed</li>
        <li>If you reinstall the App, you will start with a completely fresh account</li>
      </ul>

      <h2>5. Automatic Deletion</h2>
      <p>
        Accounts that have been inactive for more than <strong>12 months</strong> may be automatically
        deleted along with all associated data.
      </p>

      <h2>6. Contact Us</h2>
      <p>
        If you have any questions about data deletion or your privacy rights, please contact us at:
      </p>
      <p>
        <strong>Email:</strong>{" "}
        <a href="mailto:privacy@imalive.app">privacy@imalive.app</a>
      </p>
    </LegalLayout>
  );
}
