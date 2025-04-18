import { SiteHeader } from "@/components/site-header";
import Link from "next/link";
import { Star } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <main className="flex-1 py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Privacy Policy</h1>
          <p className="text-muted-foreground mb-6">Last Updated: {new Date().toLocaleDateString()}</p>

          <div className="space-y-6 text-muted-foreground">
            <p>Welcome to TestiMagic (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and services (collectively, the &quot;Service&quot;).</p>

            <h2 className="text-xl font-semibold text-foreground pt-4">1. Information We Collect</h2>
            <p>We may collect the following types of information:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li><strong>Testimonial Data:</strong> Content you submit, upload, or paste into our Service, including customer testimonials and related information (&quot;Testimonial Data&quot;).</li>
              <li><strong>Usage Data:</strong> Information automatically collected when you access and use the Service, such as your IP address, browser type, operating system, pages viewed, time spent on pages, and usage patterns.</li>
              <li><strong>Account Information (if applicable):</strong> If we introduce user accounts, we may collect information like your name, email address, and company details when you register.</li>
              <li><strong>Payment Information (if applicable):</strong> If you subscribe to paid plans, we (or our third-party payment processor) will collect payment details necessary to process transactions.</li>
              <li><strong>Cookies and Tracking Technologies:</strong> We may use cookies and similar technologies to collect Usage Data and enhance your experience.</li>
            </ul>

            <h2 className="text-xl font-semibold text-foreground pt-4">2. How We Use Your Information</h2>
            <p>We use the information we collect for various purposes, including:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>To provide, operate, and maintain our Service.</li>
              <li>To process Testimonial Data using our AI models to generate marketing assets (social proof, case studies, sales slides) as requested by you.</li>
              <li>To improve, personalize, and expand our Service.</li>
              <li>To understand and analyze how you use our Service.</li>
              <li>To develop new products, services, features, and functionality.</li>
              <li>To communicate with you, either directly or through one of our partners, including for customer service, to provide you with updates and other information relating to the Service, and for marketing and promotional purposes (with your consent, where required).</li>
              <li>To process your transactions (if applicable).</li>
              <li>To find and prevent fraud.</li>
              <li>For compliance purposes, including enforcing our Terms of Service, or other legal rights.</li>
            </ul>

            <h2 className="text-xl font-semibold text-foreground pt-4">3. AI Processing</h2>
            <p>Our Service utilizes artificial intelligence (AI) models to transform Testimonial Data into different formats. By submitting Testimonial Data, you acknowledge and agree that this data will be processed by these AI models. We take steps to ensure the confidentiality and security of your data during this process. We may use third-party AI service providers, and your data may be subject to their privacy policies as well.</p>

            <h2 className="text-xl font-semibold text-foreground pt-4">4. Information Sharing</h2>
            <p>We do not sell your personal information. We may share information we collect in the following circumstances:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li><strong>With Service Providers:</strong> We may share information with third-party vendors and service providers that perform services for us or on our behalf (e.g., AI processing, hosting, data analytics, payment processing, customer service).</li>
              <li><strong>For Legal Reasons:</strong> We may disclose information if required by law, subpoena, or other legal process, or if we believe in good faith that disclosure is necessary to protect our rights, protect your safety or the safety of others, investigate fraud, or respond to a government request.</li>
              <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of all or a portion of our assets, your information may be transferred as part of that transaction.</li>
              <li><strong>With Your Consent:</strong> We may share information with your consent or at your direction.</li>
            </ul>

            <h2 className="text-xl font-semibold text-foreground pt-4">5. Data Security</h2>
            <p>We implement reasonable administrative, technical, and physical security measures designed to protect your information from unauthorized access, use, alteration, and disclosure. However, no internet transmission or electronic storage is 100% secure, and we cannot guarantee absolute security.</p>

            <h2 className="text-xl font-semibold text-foreground pt-4">6. Your Data Rights</h2>
            <p>Depending on your location, you may have certain rights regarding your personal information, such as the right to access, correct, update, or delete your information. Please contact us using the information below to exercise these rights.</p>

            <h2 className="text-xl font-semibold text-foreground pt-4">7. Children&apos;s Privacy</h2>
            <p>Our Service is not intended for children under the age of 13 (or a higher age threshold where applicable). We do not knowingly collect personal information from children. If you become aware that a child has provided us with personal information, please contact us.</p>

            <h2 className="text-xl font-semibold text-foreground pt-4">8. Changes to This Privacy Policy</h2>
            <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;Last Updated&quot; date. You are advised to review this Privacy Policy periodically for any changes.</p>

            <h2 className="text-xl font-semibold text-foreground pt-4">9. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us at: andres.venturase@gmail.com</p>

            <p className="pt-6 font-semibold text-foreground">Disclaimer: This is a template Privacy Policy and does not constitute legal advice. Consult with a legal professional to ensure compliance with applicable laws.</p>
          </div>
        </div>
      </main>
      {/* Footer (Consider adding a shared footer component later) */}
      <footer className="border-t py-6 md:py-8">
        <div className="container flex flex-col gap-4 md:flex-row md:items-center md:justify-between mx-auto px-4 md:px-6">
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            <span className="text-lg font-bold">TestiMagic</span>
          </div>
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} TestiMagic. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy</Link>
            <Link href="/terms-of-service" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
} 