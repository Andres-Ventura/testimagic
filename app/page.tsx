import Link from "next/link"
import { ArrowRight, FileText, Instagram, Presentation, Star, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import TestimonialToFormatDemo from "@/components/testimonial-to-format-demo"
import AnimatedFeatureCard from "@/components/animated-feature-card"
import { QuickStartDemo } from "@/components/quick-start-demo"
import { MagicWand } from "@/components/magic-wand"
import { SiteHeader } from "@/components/site-header"
import { ExamplesCarousel } from "@/components/examples-carousel"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white overflow-hidden relative flex items-center justify-center">
          <div className="absolute inset-0 bg-grid-slate-200 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="flex flex-col gap-4 animate-fade-in-up">
                <div className="inline-flex items-center rounded-full border bg-background px-3 py-1 text-sm shadow-sm mb-2 w-fit">
                  <Sparkles className="h-4 w-4 mr-2 text-yellow-500" />
                  <span className="text-primary">New: AI-powered testimonial transformation</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-bold tracking-tighter">
                  Transform Customer Testimonials Into Powerful Marketing Assets
                </h1>
                <p className="text-muted-foreground md:text-xl">
                  Our AI agent automatically converts customer testimonials into ready-to-use social proof, compelling
                  case studies, and professional sales deck slides.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 mt-4">
                  <Button
                    size="lg"
                    className="gap-2 group transition-all hover:scale-105 shadow-sm hover:shadow-md"
                    asChild
                  >
                    <Link href="#try-it-now">
                      Try for free
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" className="transition-all hover:scale-105" asChild>
                    <Link href="#examples">See examples</Link>
                  </Button>
                </div>
                <div className="flex items-center gap-2 mt-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <img
                        key={i}
                        src={`https://avatar.iran.liara.run/public/${i}`}
                        alt={`Avatar ${i}`}
                        className="h-8 w-8 rounded-full border-2 border-white object-cover"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">Trusted by 100+ marketing teams</p>
                </div>
              </div>
              <div className="rounded-lg border bg-background p-6 shadow-sm animate-fade-in-right relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 h-16 w-16 rotate-45 bg-yellow-400" />
                <MagicWand className="absolute top-2 right-2 text-yellow-600" />
                <TestimonialToFormatDemo />
              </div>
            </div>
          </div>
        </section>

        {/* New Examples Section */}
        <section id="examples" className="py-16 md:py-24 bg-white flex flex-col items-center justify-center">
           <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center gap-4 text-center mb-12 animate-fade-in-up">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">See Examples In Action</h2>
              <p className="max-w-[700px] text-muted-foreground md:text-xl">
                Watch how real testimonials transform into ready-to-use marketing assets.
              </p>
            </div>
             <ExamplesCarousel />
          </div>
        </section>

        {/* Try It Now Section */}
        <section id="try-it-now" className="py-16 md:py-24 bg-slate-50 relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-grid-slate-200 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center gap-4 text-center mb-12 animate-fade-in-up">
              <div className="inline-flex items-center rounded-full border bg-background px-3 py-1 text-sm shadow-sm mb-2">
                <Sparkles className="h-4 w-4 mr-2 text-yellow-500" />
                <span className="text-primary">No signup required</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">Try TestiMagic Right Now</h2>
              <p className="max-w-[700px] text-muted-foreground md:text-xl">
                See the magic in action. Transform your testimonials instantly with our AI-powered platform.
              </p>
            </div>
            <div className="rounded-lg border bg-background p-6 shadow-md max-w-4xl mx-auto animate-fade-in-up relative">
              <div className="absolute top-0 left-0 -mt-4 -ml-4 h-16 w-16 rotate-45 bg-yellow-400" />
              <MagicWand className="absolute top-2 left-2 text-yellow-600" />
              <QuickStartDemo />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 md:py-24 flex items-center justify-center">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center gap-4 text-center mb-12 animate-fade-in-up">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">One Testimonial, Multiple Formats</h2>
              <p className="max-w-[700px] text-muted-foreground md:text-xl">
                Save hours of work by automatically transforming customer feedback into various marketing assets.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
              <AnimatedFeatureCard
                icon={<Instagram className="h-6 w-6 text-primary" />}
                title="Social Proof"
                description="Convert testimonials into engaging social media posts optimized for each platform."
                delay={0}
              />
              <AnimatedFeatureCard
                icon={<FileText className="h-6 w-6 text-primary" />}
                title="Case Studies"
                description="Expand testimonials into detailed case studies with problem-solution-result structure."
                delay={0.1}
              />
              <AnimatedFeatureCard
                icon={<Presentation className="h-6 w-6 text-primary" />}
                title="Sales Decks"
                description="Generate professional slides featuring customer quotes and success metrics."
                delay={0.2}
              />
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-16 md:py-24 bg-slate-50 flex items-center justify-center">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center gap-4 text-center mb-12 animate-fade-in-up">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">How TestiMagic Works</h2>
              <p className="max-w-[700px] text-muted-foreground md:text-xl">
                Our AI-powered platform makes it easy to transform testimonials in just a few clicks.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
              {[
                {
                  step: "1",
                  title: "Upload Testimonials",
                  description: "Paste in customer testimonials or upload them in bulk from your CRM.",
                },
                {
                  step: "2",
                  title: "Select Output Formats",
                  description: "Choose which formats you need - social posts, case studies, or sales slides.",
                },
                {
                  step: "3",
                  title: "Download & Use",
                  description: "Get professionally formatted content ready to use in your marketing campaigns.",
                },
              ].map((item, index) => (
                <div
                  key={item.step}
                  className="flex flex-col items-center gap-2 text-center animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-xl font-bold transition-transform hover:scale-110">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-16 md:py-24 flex items-center justify-center">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center gap-4 text-center mb-12 animate-fade-in-up">
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">Simple, Transparent Pricing</h2>
              <p className="max-w-[700px] text-muted-foreground md:text-xl">
                Choose the plan that works best for your marketing team.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
              {[
                {
                  name: "Starter",
                  price: "$29",
                  description: "Perfect for small marketing teams",
                  features: [
                    "50 testimonial transformations/month",
                    "Social media formats",
                    "Basic case study templates",
                    "Email support",
                  ],
                },
                {
                  name: "Professional",
                  price: "$79",
                  description: "Ideal for growing businesses",
                  features: [
                    "200 testimonial transformations/month",
                    "All output formats",
                    "Advanced customization",
                    "Priority support",
                    "Team collaboration",
                  ],
                  popular: true,
                },
                {
                  name: "Enterprise",
                  price: "Contact Us",
                  description: "For large marketing departments",
                  features: [
                    "Unlimited transformations",
                    "Custom output templates",
                    "API access",
                    "Dedicated account manager",
                    "CRM integrations",
                  ],
                },
              ].map((plan, index) => (
                <div
                  key={plan.name}
                  className={`flex flex-col rounded-lg border bg-background p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:translate-y-[-4px] animate-fade-in-up ${plan.popular ? "border-primary ring-1 ring-primary" : ""}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {plan.popular && (
                    <div className="inline-block rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground mb-4 self-start">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <div className="mt-4 flex items-baseline">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    <span className="ml-1 text-muted-foreground">{plan.name == 'Enterprise' ? '' : '/month'}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center">
                        <svg
                          className="mr-2 h-4 w-4 text-primary"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className="mt-6 transition-all hover:scale-105"
                    variant={plan.popular ? "default" : "outline"}
                  >
                    {plan.name === "Enterprise" ? "Contact" : "Start your 7-day free trial"}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-grid-white/10 -z-10" />
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center gap-4 text-center animate-fade-in-up">
              <Sparkles className="h-12 w-12 text-yellow-300 animate-pulse" />
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">Ready to Transform Your Testimonials?</h2>
              <p className="max-w-[700px] md:text-xl">
                Join thousands of marketing teams saving hours every week with TestiMagic.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mt-4">
                <Button
                  size="lg"
                  variant="secondary"
                  className="gap-2 group transition-all hover:scale-105 shadow-sm hover:shadow-md"
                >
                  Start your free trial
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 transition-all hover:scale-105"
                >
                  <a href="https://calendly.com/andres-venturase/schedule-a-demo-testimagic" target="_blank">Schedule a demo</a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-6 md:py-8">
        <div className="container flex flex-col gap-4 md:flex-row md:items-center md:justify-between mx-auto px-4 md:px-6">
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            <span className="text-lg font-bold">TestiMagic</span>
          </div>
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} TestiMagic. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Privacy
            </Link>
            <Link href="/terms-of-service" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
