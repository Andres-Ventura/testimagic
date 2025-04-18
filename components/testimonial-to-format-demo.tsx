"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Instagram, Presentation, Loader2, Copy, Download, CheckCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"

export default function TestimonialToFormatDemo() {
  const [testimonial, setTestimonial] = useState(
    "Working with Acme Inc. has completely transformed our marketing operations. Their platform helped us increase conversion rates by 37% in just two months, and the customer support team has been incredibly responsive. I can't imagine running our campaigns without them now!",
  )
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

  const handleGenerate = () => {
    setIsGenerating(true)
    setGeneratedContent({
      social: "",
      case: "",
      deck: "",
    })

    // Simulate AI processing
    setTimeout(() => {
      const socialContent = `"${testimonial.split(".")[0]}." - Sarah J., Marketing Director at XYZ Corp\n\n#CustomerSuccess #MarketingROI`

      const caseStudyContent = `# XYZ Corp Success Story\n\n## Challenge\nXYZ Corp needed to improve their marketing conversion rates and streamline operations.\n\n## Solution\nImplemented Acme Inc.'s comprehensive marketing platform.\n\n## Results\n- 37% increase in conversion rates\n- Significant time savings in campaign management\n- Enhanced customer support experience`

      const deckContent = `Slide 1: Customer Success\n\n"${testimonial.split(".")[0]}"\n\n- 37% conversion rate increase\n- 2 month implementation\n\nSarah J., Marketing Director\nXYZ Corporation`

      setGeneratedContent({
        social: socialContent,
        case: caseStudyContent,
        deck: deckContent,
      })

      setIsGenerating(false)
      setTypingEffect(true)
      setTypingText("")
      setCurrentIndex(0)
    }, 1500)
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
    if (activeTab) {
      setTypingEffect(true)
      setTypingText("")
      setCurrentIndex(0)
    }
  }, [activeTab])

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-lg font-medium mb-2">Enter a customer testimonial</h3>
        <Textarea
          value={testimonial}
          onChange={(e) => setTestimonial(e.target.value)}
          placeholder="Paste your customer testimonial here..."
          className="min-h-[100px] transition-all focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          onClick={handleGenerate}
          disabled={!testimonial.trim() || isGenerating}
          className="gap-2 transition-all hover:scale-105 shadow-sm hover:shadow-md"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>Transform Testimonial</>
          )}
        </Button>
      </div>

      {(generatedContent.social || isGenerating) && (
        <Tabs defaultValue="social" className="mt-4" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-3">
            <TabsTrigger
              value="social"
              className="flex items-center gap-2 transition-all data-[state=active]:scale-105"
            >
              <Instagram className="h-4 w-4" />
              <span className="hidden sm:inline">Social Proof</span>
            </TabsTrigger>
            <TabsTrigger value="case" className="flex items-center gap-2 transition-all data-[state=active]:scale-105">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Case Study</span>
            </TabsTrigger>
            <TabsTrigger value="deck" className="flex items-center gap-2 transition-all data-[state=active]:scale-105">
              <Presentation className="h-4 w-4" />
              <span className="hidden sm:inline">Sales Deck</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="social">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <Card>
                <CardHeader>
                  <CardTitle>Social Media Post</CardTitle>
                  <CardDescription>Ready to share on LinkedIn, Twitter, or Instagram</CardDescription>
                </CardHeader>
                <CardContent>
                  {isGenerating ? (
                    <div className="flex items-center justify-center p-6">
                      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                  ) : (
                    <div className="whitespace-pre-line rounded-md border bg-muted p-4 font-mono text-sm">
                      {typingEffect ? typingText : generatedContent.social}
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={isGenerating}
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
                </CardFooter>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="case">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <Card>
                <CardHeader>
                  <CardTitle>Case Study</CardTitle>
                  <CardDescription>Structured case study with challenge, solution, results</CardDescription>
                </CardHeader>
                <CardContent>
                  {isGenerating ? (
                    <div className="flex items-center justify-center p-6">
                      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                  ) : (
                    <div className="whitespace-pre-line rounded-md border bg-muted p-4 font-mono text-sm">
                      {typingEffect ? typingText : generatedContent.case}
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={isGenerating}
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
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={isGenerating}
                    className="gap-2 transition-all hover:bg-primary/10"
                  >
                    <Download className="h-4 w-4" />
                    Download PDF
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="deck">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <Card>
                <CardHeader>
                  <CardTitle>Sales Deck Slides</CardTitle>
                  <CardDescription>Content for presentation slides</CardDescription>
                </CardHeader>
                <CardContent>
                  {isGenerating ? (
                    <div className="flex items-center justify-center p-6">
                      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                  ) : (
                    <div className="whitespace-pre-line rounded-md border bg-muted p-4 font-mono text-sm">
                      {typingEffect ? typingText : generatedContent.deck}
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={isGenerating}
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
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={isGenerating}
                    className="gap-2 transition-all hover:bg-primary/10"
                  >
                    <Download className="h-4 w-4" />
                    Export to PPT
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
