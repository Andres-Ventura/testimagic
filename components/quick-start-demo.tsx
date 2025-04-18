"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Instagram, Presentation, Loader2, Copy, Download, CheckCircle, Sparkles, Wand2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { motion, AnimatePresence } from "framer-motion"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useToast } from "@/components/ui/use-toast"
import { ConfettiExplosion } from "@/components/confetti-explosion"

export function QuickStartDemo() {
  const [testimonial, setTestimonial] = useState("")
  const [customerName, setCustomerName] = useState("")
  const [companyName, setCompanyName] = useState("")
  const [outputFormat, setOutputFormat] = useState("all")
  const [isGenerating, setIsGenerating] = useState(false)
  const [activeTab, setActiveTab] = useState("social")
  const [generatedContent, setGeneratedContent] = useState<Record<string, string>>({
    social: "",
    case: "",
    deck: "",
  })
  const [copied, setCopied] = useState<Record<string, boolean>>({
    social: false,
    case: false,
    deck: false,
  })
  const [typingEffect, setTypingEffect] = useState(false)
  const [typingText, setTypingText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showConfetti, setShowConfetti] = useState(false)
  const { toast } = useToast()

  // Sample testimonials for quick selection
  const sampleTestimonials = [
    {
      text: "The AI tools provided by this platform have cut our content creation time in half. What used to take days now takes hours, and the quality is consistently excellent.",
      customer: "Alex Johnson",
      company: "Digital Marketers Inc.",
    },
    {
      text: "We've seen a 40% increase in engagement since using these AI-generated formats for our customer stories. The transformation from raw testimonial to polished marketing asset is remarkable.",
      customer: "Maria Rodriguez",
      company: "Growth Solutions",
    },
    {
      text: "As a small business owner, I don't have time to create professional marketing materials. This tool has been a game-changer, allowing me to showcase customer success stories across multiple channels.",
      customer: "David Chen",
      company: "Innovative Startups",
    },
  ]

  const handleSelectSample = (index: number) => {
    setTestimonial(sampleTestimonials[index].text)
    setCustomerName(sampleTestimonials[index].customer)
    setCompanyName(sampleTestimonials[index].company)
  }

  const handleGenerate = () => {
    if (!testimonial.trim()) return

    setIsGenerating(true)
    setGeneratedContent({
      social: "",
      case: "",
      deck: "",
    })

    // Show loading toast
    toast({
      title: "Magic in progress...",
      description: "We're transforming your testimonial into marketing gold!",
      duration: 2000,
    })

    // Simulate AI processing
    setTimeout(() => {
      const socialContent = `"${testimonial.split(".")[0]}." - ${customerName || "Customer"}, ${companyName ? `${companyName}` : "Company"}\n\n#CustomerSuccess #MarketingROI #SocialProof`

      const caseStudyContent = `# ${companyName || "Customer"} Success Story\n\n## Challenge\n${companyName || "The company"} needed to improve their marketing effectiveness and showcase customer success.\n\n## Solution\nImplemented our comprehensive testimonial transformation platform.\n\n## Results\n- Increased marketing efficiency\n- More compelling customer stories\n- Higher engagement across channels\n- ${testimonial}`

      const deckContent = `Slide 1: Customer Success Spotlight\n\n"${testimonial.split(".")[0]}"\n\nKey Outcomes:\n- Improved marketing efficiency\n- Enhanced customer storytelling\n- Increased engagement\n\n${customerName || "Customer"}\n${companyName || "Company"}`

      setGeneratedContent({
        social: socialContent,
        case: caseStudyContent,
        deck: deckContent,
      })

      setIsGenerating(false)
      setTypingEffect(true)
      setTypingText("")
      setCurrentIndex(0)
      setShowConfetti(true)

      // Show success toast
      toast({
        title: "Transformation complete!",
        description: "Your marketing assets are ready to shine!",
        duration: 3000,
      })

      // Hide confetti after 3 seconds
      setTimeout(() => setShowConfetti(false), 3000)
    }, 3000)
  }

  const handleCopy = (type: string) => {
    navigator.clipboard.writeText(generatedContent[type])
    setCopied({ ...copied, [type]: true })
    setTimeout(() => {
      setCopied({ ...copied, [type]: false })
    }, 2000)
  }

  useEffect(() => {
    if (typingEffect && generatedContent[activeTab]) {
      if (currentIndex < generatedContent[activeTab].length) {
        const timeout = setTimeout(() => {
          setTypingText(typingText + generatedContent[activeTab][currentIndex])
          setCurrentIndex(currentIndex + 1)
        }, 10) // Speed of typing
        return () => clearTimeout(timeout)
      } else {
        setTypingEffect(false)
      }
    }
  }, [typingEffect, currentIndex, typingText, generatedContent, activeTab])

  useEffect(() => {
    if (activeTab && generatedContent[activeTab]) {
      setTypingEffect(true)
      setTypingText("")
      setCurrentIndex(0)
    }
  }, [activeTab])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-6"
    >
      {showConfetti && <ConfettiExplosion />}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <Label htmlFor="testimonial" className="text-base font-medium">
              Your Customer Testimonial
            </Label>
            <Textarea
              id="testimonial"
              value={testimonial}
              onChange={(e) => setTestimonial(e.target.value)}
              placeholder="Paste your customer testimonial here..."
              className="min-h-[120px] mt-2 transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="customer-name">Customer Name</Label>
              <Input
                id="customer-name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. John Smith"
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="company-name">Company</Label>
              <Input
                id="company-name"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Innovatech Inc."
                className="mt-2"
              />
            </div>
          </div>

          <div>
            <Label className="text-base font-medium">Output Formats</Label>
            <RadioGroup
              defaultValue="all"
              className="grid grid-cols-2 gap-2 mt-2"
              value={outputFormat}
              onValueChange={setOutputFormat}
            >
              <Label
                htmlFor="all"
                className="flex items-center justify-between rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors [&:has([data-state=checked])]:border-primary"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <div className="font-medium">All Formats</div>
                </div>
                <RadioGroupItem value="all" id="all" className="sr-only" />
              </Label>
              <Label
                htmlFor="social"
                className="flex items-center justify-between rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors [&:has([data-state=checked])]:border-primary"
              >
                <div className="flex items-center gap-2">
                  <Instagram className="h-4 w-4 text-primary" />
                  <div className="font-medium">Social Only</div>
                </div>
                <RadioGroupItem value="social" id="social" className="sr-only" />
              </Label>
              <Label
                htmlFor="case"
                className="flex items-center justify-between rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors [&:has([data-state=checked])]:border-primary"
              >
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-primary" />
                  <div className="font-medium">Case Study</div>
                </div>
                <RadioGroupItem value="case" id="case" className="sr-only" />
              </Label>
              <Label
                htmlFor="deck"
                className="flex items-center justify-between rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground cursor-pointer transition-colors [&:has([data-state=checked])]:border-primary"
              >
                <div className="flex items-center gap-2">
                  <Presentation className="h-4 w-4 text-primary" />
                  <div className="font-medium">Sales Deck</div>
                </div>
                <RadioGroupItem value="deck" id="deck" className="sr-only" />
              </Label>
            </RadioGroup>
          </div>

          <Button
            onClick={handleGenerate}
            disabled={!testimonial.trim() || isGenerating}
            className="w-full gap-2 transition-all hover:scale-105 shadow-sm hover:shadow-md relative overflow-hidden"
            size="lg"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Transforming...
                <AnimatePresence>
                  <motion.div
                    className="absolute inset-0 bg-primary/20"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 3 }}
                  />
                </AnimatePresence>
              </>
            ) : (
              <>
                <Wand2 className="h-5 w-5" />
                Transform Now
              </>
            )}
          </Button>
        </div>

        <div className="space-y-4">
          <h3 className="text-base font-medium">Try with a sample testimonial:</h3>
          <div className="space-y-3">
            {sampleTestimonials.map((sample, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className="rounded-lg border p-3 cursor-pointer hover:border-primary transition-colors"
                onClick={() => handleSelectSample(index)}
              >
                <p className="text-sm line-clamp-2">{sample.text}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {sample.customer}, {sample.company}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {(generatedContent.social || isGenerating) && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Tabs defaultValue="social" className="mt-4" value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-3">
              <TabsTrigger
                value="social"
                className="flex items-center gap-2 transition-all data-[state=active]:scale-105"
              >
                <Instagram className="h-4 w-4" />
                <span className="hidden sm:inline">Social Proof</span>
              </TabsTrigger>
              <TabsTrigger
                value="case"
                className="flex items-center gap-2 transition-all data-[state=active]:scale-105"
              >
                <FileText className="h-4 w-4" />
                <span className="hidden sm:inline">Case Study</span>
              </TabsTrigger>
              <TabsTrigger
                value="deck"
                className="flex items-center gap-2 transition-all data-[state=active]:scale-105"
              >
                <Presentation className="h-4 w-4" />
                <span className="hidden sm:inline">Sales Deck</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="social">
              <Card>
                <CardContent className="p-4 space-y-4">
                  {isGenerating ? (
                    <div className="flex items-center justify-center p-6">
                      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                  ) : (
                    <>
                      <div className="whitespace-pre-line rounded-md border bg-muted p-4 font-mono text-sm min-h-[150px]">
                        {typingEffect ? typingText : generatedContent.social}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCopy("social")}
                          className="gap-2 transition-all hover:bg-primary/10"
                        >
                          {copied.social ? (
                            <>
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" />
                              Copy text
                            </>
                          )}
                        </Button>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="case">
              <Card>
                <CardContent className="p-4 space-y-4">
                  {isGenerating ? (
                    <div className="flex items-center justify-center p-6">
                      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                  ) : (
                    <>
                      <div className="whitespace-pre-line rounded-md border bg-muted p-4 font-mono text-sm min-h-[150px]">
                        {typingEffect ? typingText : generatedContent.case}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCopy("case")}
                          className="gap-2 transition-all hover:bg-primary/10"
                        >
                          {copied.case ? (
                            <>
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" />
                              Copy text
                            </>
                          )}
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2 transition-all hover:bg-primary/10">
                          <Download className="h-4 w-4" />
                          Download PDF
                        </Button>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="deck">
              <Card>
                <CardContent className="p-4 space-y-4">
                  {isGenerating ? (
                    <div className="flex items-center justify-center p-6">
                      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                  ) : (
                    <>
                      <div className="whitespace-pre-line rounded-md border bg-muted p-4 font-mono text-sm min-h-[150px]">
                        {typingEffect ? typingText : generatedContent.deck}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCopy("deck")}
                          className="gap-2 transition-all hover:bg-primary/10"
                        >
                          {copied.deck ? (
                            <>
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" />
                              Copy text
                            </>
                          )}
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2 transition-all hover:bg-primary/10">
                          <Download className="h-4 w-4" />
                          Export to PPT
                        </Button>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      )}
    </motion.div>
  )
}
