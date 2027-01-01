import LegalPage from "@/components/LegalPage";

/* Legal wording kept exactly as it was. Structure only changed. */
export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      label="Privacy Policy"
      lastUpdated="Last updated: August 30, 2026"
      sections={[
        {
          id: "information-we-collect",
          heading: "1. Information We Collect",
          body: "We collect personal information that you voluntarily provide to us when expressing an interest in obtaining information about us or our services.",
        },
        {
          id: "how-we-use-your-information",
          heading: "2. How We Use Your Information",
          body: "We use the information we collect or receive to communicate with you, optimize our website, and ensure compliance with legal obligations.",
        },
        {
          id: "data-security",
          heading: "3. Data Security",
          body: "We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process.",
        },
        {
          id: "your-privacy-rights",
          heading: "4. Your Privacy Rights",
          body: "Depending on your location, you may have the right to request access to, correction, or deletion of your personal data.",
        },
      ]}
    />
  );
}
