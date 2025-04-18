import { SiteHeader } from "@/components/site-header";
import Link from "next/link";
import { Star } from "lucide-react";

export default function TermsOfService() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <main className="flex-1 py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">Terms of Service</h1>
          <p className="text-muted-foreground mb-6">Last Updated: {new Date().toLocaleDateString()}</p>

          <div className="space-y-6 text-muted-foreground">
            <p>Please read these Terms of Service (&quot;Terms&quot;) carefully before using the TestiMagic website and services (collectively, the &quot;Service&quot;) operated by TestiMagic (&quot;us,&quot; &quot;we,&quot; or &quot;our&quot;).</p>
            <p>Your access to and use of the Service is conditioned upon your acceptance of and compliance with these Terms. These Terms apply to all visitors, users, and others who wish to access or use the Service.</p>
            <p>By accessing or using the Service, you agree to be bound by these Terms. If you disagree with any part of the terms, then you do not have permission to access the Service.</p>

            <h2 className="text-xl font-semibold text-foreground pt-4">1. Service Description</h2>
            <p>TestiMagic provides an AI-powered tool that transforms customer testimonials (&quot;Testimonial Data&quot;) submitted by users into various marketing assets, such as social proof snippets, case study outlines, and sales deck slides (&quot;Generated Content&quot;).</p>

            <h2 className="text-xl font-semibold text-foreground pt-4">2. User Responsibilities and Consent</h2>
            <p>You are solely responsible for the Testimonial Data you submit to the Service. By submitting Testimonial Data, you represent and warrant that:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>You have obtained all necessary rights, licenses, consents, and permissions to submit the Testimonial Data and to allow us to process it as described in these Terms and our Privacy Policy.</li>
              <li>The Testimonial Data does not infringe upon the intellectual property rights, privacy rights, publicity rights, or any other rights of any third party.</li>
              <li>The Testimonial Data is accurate and truthful to the best of your knowledge.</li>
              <li>The Testimonial Data does not contain any unlawful, defamatory, obscene, or otherwise objectionable content.</li>
            </ul>
            <p>You acknowledge that the processing of Testimonial Data involves the use of artificial intelligence, and you consent to such processing.</p>

            <h2 className="text-xl font-semibold text-foreground pt-4">3. Intellectual Property</h2>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li><strong>Your Data:</strong> You retain all ownership rights in the Testimonial Data you submit. You grant us a worldwide, non-exclusive, royalty-free license to use, process, reproduce, modify, and display the Testimonial Data solely for the purpose of providing and improving the Service.</li>
              <li><strong>Generated Content:</strong> Subject to your compliance with these Terms, we grant you a worldwide, non-exclusive, royalty-free license to use the Generated Content created from your Testimonial Data for your own business purposes.</li>
              <li><strong>Our Service:</strong> The Service itself, including its original content (excluding Testimonial Data and Generated Content), features, and functionality, are and will remain the exclusive property of TestiMagic and its licensors.</li>
            </ul>

            <h2 className="text-xl font-semibold text-foreground pt-4">4. Prohibited Uses</h2>
            <p>You agree not to use the Service:</p>
            <ul className="list-disc list-inside space-y-1 ml-4">
              <li>In any way that violates any applicable national or international law or regulation.</li>
              <li>For the purpose of exploiting, harming, or attempting to exploit or harm minors in any way.</li>
              <li>To transmit, or procure the sending of, any advertising or promotional material, including any &quot;junk mail,&quot; &quot;chain letter,&quot; &quot;spam,&quot; or any other similar solicitation.</li>
              <li>To impersonate or attempt to impersonate TestiMagic, a TestiMagic employee, another user, or any other person or entity.</li>
              <li>To submit any data for which you do not have the necessary rights or consents.</li>
              <li>To engage in any other conduct that restricts or inhibits anyone&apos;s use or enjoyment of the Service, or which, as determined by us, may harm TestiMagic or users of the Service or expose them to liability.</li>
              <li>To reverse engineer, decompile, or otherwise attempt to discover the source code or underlying algorithms of the Service.</li>
            </ul>

            <h2 className="text-xl font-semibold text-foreground pt-4">5. Payment Terms (If Applicable)</h2>
            <p>If the Service or certain features are offered under a subscription or require payment, the specific payment terms, subscription plans, and refund policies will be presented to you before you commit to a purchase. All payments are processed through a secure third-party payment processor.</p>

            <h2 className="text-xl font-semibold text-foreground pt-4">6. Disclaimers</h2>
            <p>THE SERVICE IS PROVIDED ON AN &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; BASIS. WE DISCLAIM ALL WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING, BUT NOT LIMITED TO, IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.</p>
            <p>WE DO NOT WARRANT THAT THE GENERATED CONTENT WILL BE ACCURATE, COMPLETE, RELIABLE, OR SUITABLE FOR YOUR SPECIFIC NEEDS. THE USE OF AI MODELS INVOLVES INHERENT UNCERTAINTIES, AND THE OUTPUT MAY CONTAIN ERRORS OR INACCURACIES. YOU ARE SOLELY RESPONSIBLE FOR REVIEWING AND VALIDATING THE GENERATED CONTENT BEFORE USE.</p>
            <p>WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, SECURE, OR ERROR-FREE, THAT DEFECTS WILL BE CORRECTED, OR THAT THE SERVICE OR THE SERVER THAT MAKES IT AVAILABLE ARE FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS.</p>

            <h2 className="text-xl font-semibold text-foreground pt-4">7. Limitation of Liability</h2>
            <p>IN NO EVENT SHALL TESTIMAGIC, NOR ITS DIRECTORS, EMPLOYEES, PARTNERS, AGENTS, SUPPLIERS, OR AFFILIATES, BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING WITHOUT LIMITATION, LOSS OF PROFITS, DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING FROM (I) YOUR ACCESS TO OR USE OF OR INABILITY TO ACCESS OR USE THE SERVICE; (II) ANY CONDUCT OR CONTENT OF ANY THIRD PARTY ON THE SERVICE; (III) ANY CONTENT OBTAINED FROM THE SERVICE (INCLUDING GENERATED CONTENT); AND (IV) UNAUTHORIZED ACCESS, USE, OR ALTERATION OF YOUR TRANSMISSIONS OR CONTENT, WHETHER BASED ON WARRANTY, CONTRACT, TORT (INCLUDING NEGLIGENCE), OR ANY OTHER LEGAL THEORY, WHETHER OR NOT WE HAVE BEEN INFORMED OF THE POSSIBILITY OF SUCH DAMAGE, AND EVEN IF A REMEDY SET FORTH HEREIN IS FOUND TO HAVE FAILED OF ITS ESSENTIAL PURPOSE.</p>

            <h2 className="text-xl font-semibold text-foreground pt-4">8. Indemnification</h2>
            <p>You agree to defend, indemnify, and hold harmless TestiMagic and its licensee and licensors, and their employees, contractors, agents, officers, and directors, from and against any and all claims, damages, obligations, losses, liabilities, costs or debt, and expenses (including but not limited to attorney&apos;s fees), resulting from or arising out of a) your use and access of the Service, by you or any person using your account and password; b) a breach of these Terms, or c) Testimonial Data submitted by you, including any claims of infringement or violation of third-party rights.</p>

            <h2 className="text-xl font-semibold text-foreground pt-4">9. Termination</h2>
            <p>We may terminate or suspend your access to the Service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.</p>
            <p>All provisions of the Terms which by their nature should survive termination shall survive termination, including, without limitation, ownership provisions, warranty disclaimers, indemnity, and limitations of liability.</p>

            <h2 className="text-xl font-semibold text-foreground pt-4">10. Governing Law</h2>
            <p>These Terms shall be governed and construed in accordance with the laws of [Your Jurisdiction, e.g., State of California, USA], without regard to its conflict of law provisions.</p>

            <h2 className="text-xl font-semibold text-foreground pt-4">11. Changes</h2>
            <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days&apos; notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.</p>
            <p>By continuing to access or use our Service after any revisions become effective, you agree to be bound by the revised terms. If you do not agree to the new terms, you are no longer authorized to use the Service.</p>

            <h2 className="text-xl font-semibold text-foreground pt-4">12. Contact Us</h2>
            <p>If you have any questions about these Terms, please contact us at: andres.venturase@gmail.com</p>

            <p className="pt-6 font-semibold text-foreground">Disclaimer: This is a template Terms of Service and does not constitute legal advice. Consult with a legal professional to ensure compliance with applicable laws and tailor these terms to your specific business needs.</p>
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