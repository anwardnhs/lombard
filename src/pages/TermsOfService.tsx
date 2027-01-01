import LegalPage from "@/components/LegalPage";

/* Legal wording kept exactly as it was. Structure only changed. */
export default function TermsOfService() {
  return (
    <LegalPage
      title="Terms of Service"
      label="Terms of Service"
      lastUpdated="Last updated: August 30, 2026"
      sections={[
        {
          id: "introduction",
          heading: "1. Introduction",
          body: "Welcome to Broad Street Financial Group Plc. These Terms of Service govern your use of our website and services.",
        },
        {
          id: "use-of-services",
          heading: "2. Use of Services",
          body: "By accessing our website, you agree to be bound by these terms. Our services are intended for general informational purposes and professional engagement.",
        },
        {
          id: "intellectual-property",
          heading: "3. Intellectual Property",
          body: "All content, trademarks, and data on this website are the property of Broad Street Financial Group Plc or its licensors.",
        },
        {
          id: "limitation-of-liability",
          heading: "4. Limitation of Liability",
          body: "Broad Street Financial Group Plc shall not be liable for any direct, indirect, incidental, or consequential damages resulting from the use of our services.",
        },
        {
          id: "contact-us",
          heading: "5. Contact Us",
          body: (
            <>
              If you have any questions about these Terms, please contact us at{" "}
              <a href="mailto:legal@broadstreetfinancial.com">
                legal@broadstreetfinancial.com
              </a>
              .
            </>
          ),
        },
      ]}
    />
  );
}
