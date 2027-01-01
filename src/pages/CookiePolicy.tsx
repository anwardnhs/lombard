import LegalPage from "@/components/LegalPage";

/* Legal wording kept exactly as it was. Structure only changed. */
export default function CookiePolicy() {
  return (
    <LegalPage
      title="Cookie Policy"
      label="Cookie Policy"
      lastUpdated="Last updated: August 30, 2026"
      sections={[
        {
          id: "what-are-cookies",
          heading: "1. What Are Cookies?",
          body: "Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and provide information to the owners of the site.",
        },
        {
          id: "how-we-use-cookies",
          heading: "2. How We Use Cookies",
          body: "We use cookies to understand how you use our site, personalize content, and improve your experience. This includes essential cookies, analytics cookies, and marketing cookies.",
        },
        {
          id: "managing-cookies",
          heading: "3. Managing Cookies",
          body: "You can control and/or delete cookies as you wish. You can delete all cookies that are already on your computer and you can set most browsers to prevent them from being placed.",
        },
      ]}
    />
  );
}
