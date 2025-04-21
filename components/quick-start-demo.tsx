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

// Import types and render functions from examples-carousel
import {
  SocialProofData,
  CaseStudyData,
  SalesDeckData,
  renderSocialProof,
  renderCaseStudy,
  renderSalesDeck
} from './examples-carousel';

// --- Types for Generated Output ---
// Type to hold the structured data AND the design ID for rendering
type GeneratedOutput = {
  data: SocialProofData | CaseStudyData | SalesDeckData;
  designId: number;
} | null;

// Available design IDs for each format (assuming 5 designs exist in examples-carousel for each)
// Note: examples-carousel currently has specific design IDs hardcoded (0, 2 for social; 1, 2 for case; 2, 4 for deck).
// We'll use these specific available IDs for now for consistency.
const AVAILABLE_DESIGN_IDS = {
    social: [0, 2],
    case: [1, 2],
    deck: [2, 4],
};
const getRandomDesignId = (type: 'social' | 'case' | 'deck'): number => {
    const ids = AVAILABLE_DESIGN_IDS[type];
    return ids[Math.floor(Math.random() * ids.length)];
}


// --- Pre-generated Outputs for Sample Testimonials (Structured Data + Design ID) ---
// Each entry is an array of possible output variations (data + designId)
const preGeneratedOutputs: {
  social: { data: SocialProofData; designId: number }[];
  case: { data: CaseStudyData; designId: number }[];
  deck: { data: SalesDeckData; designId: number }[];
}[] = [
  // --- Sample 1: Alex Johnson, Digital Marketers Inc. ---
  {
    social: [
      { designId: 0, data: { quote: "The AI tools provided by this platform have cut our content creation time in half. What used to take days now takes hours...", author: "Alex Johnson", title: "Manager", company: "Digital Marketers Inc.", hashtags: ["#AI", "#Productivity", "#MarTech"], avatarUrl: `https://avatar.iran.liara.run/public/1` } },
      { designId: 2, data: { quote: "Seriously impressed! Cut our content creation time by 50% and the quality is consistently excellent.", author: "Alex Johnson", title: "Manager", company: "Digital Marketers Inc.", hashtags: ["#Efficiency", "#GameChanger"], avatarUrl: `https://avatar.iran.liara.run/public/1` } },
    ],
    case: [
      { designId: 1, data: { title: `Digital Marketers Inc. Halves Content Creation Time`, challenge: "Needed to accelerate testimonial repurposing.", solution: "Implemented TestiMagic AI for automated asset generation.", results: ["50% less time on content", "Consistently excellent quality", "Faster campaign launches"], quote: "What used to take days now takes hours...", author: `Alex Johnson, Manager @ Digital Marketers Inc.`, logoUrl: `https://logo.clearbit.com/digitalmarketersinc.com` } },
      { designId: 2, data: { title: `Productivity Boost for Digital Marketers Inc.`, challenge: "Manual content creation was a bottleneck.", solution: "Leveraged TestiMagic to turn testimonials into marketing assets.", results: ["Content time cut in half", "Excellent quality maintained", "Team resources freed up"], quote: "The AI tools provided by this platform have cut our content creation time in half.", author: `Alex Johnson, Digital Marketers Inc.`, logoUrl: `https://logo.clearbit.com/digitalmarketersinc.com` } },
    ],
    deck: [
      { designId: 2, data: { quote: "\"The AI tools have cut our content creation time in half... quality is consistently excellent.\"", metrics: ["50% Time Saved", "High Quality Output"], author: "Alex Johnson", title: "Manager", company: "Digital Marketers Inc.", imageUrl: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" } },
      { designId: 4, data: { quote: "\"What used to take days now takes hours...\"", metrics: ["Drastic Speed Increase", "Consistent Quality"], author: "Alex Johnson", title: "Manager", company: "Digital Marketers Inc.", imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" } },
    ],
  },
  // --- Sample 2: Maria Rodriguez, Growth Solutions ---
  {
    social: [
      { designId: 0, data: { quote: "We've seen a 40% increase in engagement since using these AI-generated formats!", author: "Maria Rodriguez", title: "Director", company: "Growth Solutions", hashtags: ["#Engagement", "#Results", "#MarketingAI"], avatarUrl: `https://avatar.iran.liara.run/public/2` } },
      { designId: 2, data: { quote: "The transformation from raw testimonial to polished marketing asset is remarkable. Engagement is up 40%!", author: "Maria Rodriguez", title: "Director", company: "Growth Solutions", hashtags: ["#SocialProof", "#CustomerSuccess"], avatarUrl: `https://avatar.iran.liara.run/public/2` } },
    ],
    case: [
      { designId: 1, data: { title: `Growth Solutions Boosts Engagement by 40%`, challenge: "Needed to better leverage testimonials for engagement.", solution: "Used TestiMagic to reformat quotes into compelling assets.", results: ["40% engagement increase", "Streamlined asset creation", "Enhanced brand credibility"], quote: "The transformation... is remarkable.", author: `Maria Rodriguez, Director @ Growth Solutions`, logoUrl: `https://logo.clearbit.com/growthsolutions.com` } },
      { designId: 2, data: { title: `Remarkable Results for Growth Solutions`, challenge: "Low engagement on customer stories.", solution: "Implemented TestiMagic for automated, polished asset creation.", results: ["+40% Engagement", "\"Remarkable\" transformation", "Consistent brand assets"], quote: "We've seen a 40% increase in engagement...", author: `Maria Rodriguez, Growth Solutions`, logoUrl: `https://logo.clearbit.com/growthsolutions.com` } },
    ],
    deck: [
      { designId: 2, data: { quote: "\"40% increase in engagement... The transformation is remarkable.\"", metrics: ["+40% Engagement", "Polished Assets", "Remarkable Transformation"], author: "Maria Rodriguez", title: "Director", company: "Growth Solutions", imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" } },
      { designId: 4, data: { quote: "\"The transformation from raw testimonial to polished marketing asset is remarkable.\"", metrics: ["40% Engagement Lift", "Brand Enhancement"], author: "Maria Rodriguez", title: "Director", company: "Growth Solutions", imageUrl: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" } },
    ],
  },
  // --- Sample 3: David Chen, Innovative Startups ---
  {
    social: [
       { designId: 0, data: { quote: "As a small business owner, I don't have time... This tool has been a game-changer!", author: "David Chen", title: "Owner", company: "Innovative Startups", hashtags: ["#SmallBiz", "#GameChanger", "#MarketingTools"], avatarUrl: `https://avatar.iran.liara.run/public/3` } },
       { designId: 2, data: { quote: "A true game-changer for busy small business owners needing professional marketing materials.", author: "David Chen", title: "Owner", company: "Innovative Startups", hashtags: ["#SMB", "#Efficiency", "#Testimonials"], avatarUrl: `https://avatar.iran.liara.run/public/3` } },
    ],
    case: [
      { designId: 1, data: { title: `Innovative Startups Saves Time with TestiMagic`, challenge: "Lacked time/resources for marketing material creation.", solution: "Used TestiMagic to instantly transform feedback into assets.", results: ["Significant time savings", "Professional asset quality", "Multi-channel showcasing"], quote: "This tool has been a game-changer...", author: `David Chen, Owner @ Innovative Startups`, logoUrl: `https://logo.clearbit.com/innovativestartups.com` } },
      { designId: 2, data: { title: `Marketing Power for Innovative Startups`, challenge: "Needed professional marketing without the time investment.", solution: "TestiMagic provided fast, easy generation of social, case, and deck content.", results: ["\"Game-changer\" tool", "Showcased success easily", "Reduced marketing time"], quote: "...allowing me to showcase customer success stories across multiple channels.", author: `David Chen, Innovative Startups`, logoUrl: `https://logo.clearbit.com/innovativestartups.com` } },
    ],
    deck: [
      { designId: 2, data: { quote: "\"As a small business owner... This tool has been a game-changer.\"", metrics: ["Time Saver", "Pro Materials", "Multi-Channel Ready"], author: "David Chen", title: "Owner", company: "Innovative Startups", imageUrl: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" } },
      { designId: 4, data: { quote: "\"Allows me to showcase customer success stories across multiple channels.\"", metrics: ["Small Biz Friendly", "Game-Changer", "Easy Marketing"], author: "David Chen", title: "Owner", company: "Innovative Startups", imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" } },
    ],
  },
];

// Helper function to get a random VARIATION OBJECT (data + designId)
const getRandomOutputVariation = (variations: { data: any; designId: number }[]): GeneratedOutput => {
  if (!variations || variations.length === 0) return null;
  // Returns the entire object { data: ..., designId: ... }
  return variations[Math.floor(Math.random() * variations.length)];
}

// Helper function to get plain text for copy
const getPlainTextForCopy = (output: GeneratedOutput): string => {
  if (!output || !output.data) return "";
  // Basic extraction - just return the quote for simplicity
  return (output.data as SocialProofData | CaseStudyData | SalesDeckData).quote || "";
};


export function QuickStartDemo() {
  const [testimonial, setTestimonial] = useState("")
  const [customerName, setCustomerName] = useState("")
  const [companyName, setCompanyName] = useState("")
  const [outputFormat, setOutputFormat] = useState("all") // Keep this for potential future filtering
  const [isGenerating, setIsGenerating] = useState(false)
  const [activeTab, setActiveTab] = useState<"social" | "case" | "deck">("social")

  // Updated state to store GeneratedOutput objects
  const [generatedContent, setGeneratedContent] = useState<Record<string, GeneratedOutput>>({
    social: null,
    case: null,
    deck: null,
  })

  const [copied, setCopied] = useState<Record<string, boolean>>({
    social: false,
    case: false,
    deck: false,
  })
  // Removed typing state: typingEffect, typingText, currentIndex
  const [showConfetti, setShowConfetti] = useState(false)
  const [generationDelay, setGenerationDelay] = useState(2500); // Add state for delay
  const { toast } = useToast()

  // Sample testimonials for quick selection
  const sampleTestimonials = [
    {
      id: 0, // Add ID for easier lookup
      text: "The AI tools provided by this platform have cut our content creation time in half. What used to take days now takes hours, and the quality is consistently excellent.",
      customer: "Alex Johnson",
      company: "Digital Marketers Inc.",
    },
    {
      id: 1,
      text: "We've seen a 40% increase in engagement since using these AI-generated formats for our customer stories. The transformation from raw testimonial to polished marketing asset is remarkable.",
      customer: "Maria Rodriguez",
      company: "Growth Solutions",
    },
    {
      id: 2,
      text: "As a small business owner, I don't have time to create professional marketing materials. This tool has been a game-changer, allowing me to showcase customer success stories across multiple channels.",
      customer: "David Chen",
      company: "Innovative Startups",
    },
  ]

  const handleSelectSample = (index: number) => {
    setTestimonial(sampleTestimonials[index].text)
    setCustomerName(sampleTestimonials[index].customer)
    setCompanyName(sampleTestimonials[index].company)
    // Clear previous generated content when selecting a new sample
    setGeneratedContent({ social: null, case: null, deck: null })
  }

  const handleGenerate = () => {
    if (!testimonial.trim()) return

    setIsGenerating(true)
    setGeneratedContent({ social: null, case: null, deck: null }) // Clear previous

    toast({
      title: "Magic in progress...",
      description: "We're transforming your testimonial into marketing gold!",
      duration: 2000,
    })

    // Check if the current input matches a sample testimonial
    const sampleIndex = sampleTestimonials.findIndex(sample =>
      sample.text === testimonial &&
      sample.customer === customerName &&
      sample.company === companyName
    );

    const delay = sampleIndex !== -1 ? 1500 : 2500; // Use delay
    setGenerationDelay(delay); // Update state BEFORE setTimeout

    setTimeout(() => {
      let finalOutputs: Record<string, GeneratedOutput> = { social: null, case: null, deck: null };

      if (sampleIndex !== -1) {
        // --- Use Pre-generated Content for Samples ---
        const selectedSampleOutputs = preGeneratedOutputs[sampleIndex];
        finalOutputs = {
          social: getRandomOutputVariation(selectedSampleOutputs.social),
          case: getRandomOutputVariation(selectedSampleOutputs.case),
          deck: getRandomOutputVariation(selectedSampleOutputs.deck),
        };

      } else {
        // --- Create Structured Data for Custom Input ---
        const author = customerName || "Valued Customer";
        const company = companyName || "Their Company";
        const title = "Customer"; // Default title

        // Basic data creation - can be expanded
        const socialData: SocialProofData = {
          quote: `"${testimonial}"`,
          author: author,
          title: title,
          company: company,
          hashtags: ["#CustomerFeedback", "#Testimonial"],
          avatarUrl: `https://avatar.iran.liara.run/public/` // Generic avatar
        };
        const caseData: CaseStudyData = {
          title: `Success Story from ${company}`,
          challenge: `${company} was looking for solutions.`,
          solution: `They provided positive feedback about their experience.`,
          results: ["Positive experience reported"],
          quote: testimonial,
          author: `${author}, ${company}`,
          logoUrl: `` // No logo for custom
        };
        const deckData: SalesDeckData = {
          quote: `"${testimonial}"`,
          metrics: ["Positive Feedback"],
          author: author,
          title: title,
          company: company,
          imageUrl: "" // No image for custom
        };

        // Assign random design IDs
        finalOutputs = {
          social: { data: socialData, designId: getRandomDesignId('social') },
          case: { data: caseData, designId: getRandomDesignId('case') },
          deck: { data: deckData, designId: getRandomDesignId('deck') },
        };
      }

      // --- Update State After Delay ---
      setGeneratedContent(finalOutputs)
      setIsGenerating(false)
      // Removed typing effect state updates
      setShowConfetti(true)

      toast({
        title: "Transformation complete!",
        description: "Your marketing assets are ready to shine!",
        duration: 3000,
      })

      setTimeout(() => setShowConfetti(false), 3000)

    }, delay);
  }

  // Updated copy function
  const handleCopy = (type: "social" | "case" | "deck") => {
    const outputToCopy = generatedContent[type];
    if (!outputToCopy) return;

    const text = getPlainTextForCopy(outputToCopy); // Use helper
    navigator.clipboard.writeText(text)
    setCopied({ social: false, case: false, deck: false, [type]: true }) // Reset others, set current
    setTimeout(() => {
      setCopied((prev) => ({ ...prev, [type]: false }))
    }, 2000)
  }

  // Removed useEffect hooks for typing effect

  // Update active tab effect - no longer needed for typing reset
   useEffect(() => {
     // Potentially add logic here if needed when tab changes,
     // but resetting typing is no longer necessary.
   }, [activeTab]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-6"
    >
      {showConfetti && <ConfettiExplosion />}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Input Section (remains mostly the same) */}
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

          {/* Output Formats RadioGroup (remains the same) */}
          <div>
            <Label className="text-base font-medium">Output Formats</Label>
            <RadioGroup
              defaultValue="all"
              className="grid grid-cols-2 gap-2 mt-2"
              value={outputFormat}
              onValueChange={setOutputFormat}
            >
                {/* Radio buttons remain the same */}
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
                    transition={{ duration: generationDelay / 1000 }} // Use state variable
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

        {/* Sample Testimonials Section (remains the same) */}
        <div className="space-y-4">
          <h3 className="text-base font-medium">Try with a sample testimonial:</h3>
          <div className="space-y-3">
            {sampleTestimonials.map((sample, index) => (
              <motion.div
                key={sample.id} // Use sample.id
                whileHover={{ scale: 1.02 }}
                className="rounded-lg border p-3 cursor-pointer hover:border-primary transition-colors"
                onClick={() => handleSelectSample(index)} // Pass index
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

      {/* Output Section - Updated */}
      {(generatedContent.social || generatedContent.case || generatedContent.deck || isGenerating) && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Tabs defaultValue="social" className="mt-4" value={activeTab} onValueChange={(value) => setActiveTab(value as "social" | "case" | "deck")}>
            <TabsList className="grid grid-cols-3">
              {/* Tab Triggers remain the same */}
              <TabsTrigger
                value="social"
                className="flex items-center gap-2 transition-all data-[state=active]:scale-105"
                style={{marginLeft: "7px"}}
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

            {/* Updated TabsContent for Social */}
            <TabsContent value="social" className="mt-4">
              <Card>
                <CardContent className="p-4 pt-6 space-y-4 flex items-center justify-center">
                  {isGenerating ? (
                    <div className="flex items-center justify-center p-6 min-h-[250px]">
                      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                  ) : generatedContent.social ? (
                     <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
                         {renderSocialProof(generatedContent.social.data as SocialProofData, generatedContent.social.designId)}
                     </motion.div>
                  ) : (
                    <div className="text-muted-foreground p-6 min-h-[250px]">Generate content to see preview.</div>
                  )}
                </CardContent>
                {/* Keep Footer for Copy Button */}
                {!isGenerating && generatedContent.social && (
                    <CardContent className="p-4 pt-0 flex justify-start">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCopy("social")}
                          className="gap-2 transition-all hover:bg-primary/10"
                        >
                          {copied.social ? (
                            <>
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Copied Quote!
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" />
                              Copy Quote
                            </>
                          )}
                        </Button>
                   </CardContent>
                )}
              </Card>
            </TabsContent>

            {/* Updated TabsContent for Case Study */}
            <TabsContent value="case" className="mt-4">
             <Card>
                <CardContent className="p-4 pt-6 space-y-4 flex items-center justify-center">
                   {isGenerating ? (
                     <div className="flex items-center justify-center p-6 min-h-[250px]">
                       <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                     </div>
                   ) : generatedContent.case ? (
                      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
                          {renderCaseStudy(generatedContent.case.data as CaseStudyData, generatedContent.case.designId)}
                      </motion.div>
                   ) : (
                    <div className="text-muted-foreground p-6 min-h-[250px]">Generate content to see preview.</div>
                   )}
                </CardContent>
                 {!isGenerating && generatedContent.case && (
                    <CardContent className="p-4 pt-0 flex justify-start gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCopy("case")}
                          className="gap-2 transition-all hover:bg-primary/10"
                        >
                          {copied.case ? (
                            <>
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Copied Quote!
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" />
                              Copy Quote
                            </>
                          )}
                        </Button>
                        {/* Optional Download Button */}
                        {/* <Button variant="outline" size="sm" className="gap-2 transition-all hover:bg-primary/10">
                          <Download className="h-4 w-4" />
                          Download PDF
                        </Button> */}
                    </CardContent>
                )}
              </Card>
            </TabsContent>

            {/* Updated TabsContent for Sales Deck */}
            <TabsContent value="deck" className="mt-4">
              <Card>
                 <CardContent className="p-4 pt-6 space-y-4 flex items-center justify-center">
                   {isGenerating ? (
                     <div className="flex items-center justify-center p-6 min-h-[250px]">
                       <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                     </div>
                   ) : generatedContent.deck ? (
                     <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
                         {renderSalesDeck(generatedContent.deck.data as SalesDeckData, generatedContent.deck.designId)}
                     </motion.div>
                   ) : (
                     <div className="text-muted-foreground p-6 min-h-[250px]">Generate content to see preview.</div>
                   )}
                 </CardContent>
                  {!isGenerating && generatedContent.deck && (
                    <CardContent className="p-4 pt-0 flex justify-start gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleCopy("deck")}
                          className="gap-2 transition-all hover:bg-primary/10"
                        >
                          {copied.deck ? (
                            <>
                              <CheckCircle className="h-4 w-4 text-green-500" />
                              Copied Quote!
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" />
                              Copy Quote
                            </>
                          )}
                        </Button>
                         {/* Optional Download Button */}
                        {/* <Button variant="outline" size="sm" className="gap-2 transition-all hover:bg-primary/10">
                          <Download className="h-4 w-4" />
                          Export to PPT
                        </Button> */}
                     </CardContent>
                  )}
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      )}
    </motion.div>
  )
}
