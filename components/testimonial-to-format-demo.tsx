"use client"

import { useState, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Instagram, Presentation, Loader2, Copy, CheckCircle, ThumbsUp, MessageSquare, Send, Building2, ChevronLeft, ChevronRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { motion } from "framer-motion"

// Define interfaces for structured content
interface SocialProofData {
  quote: string;
  author: string;
  title: string;
  company: string;
  hashtags: string[];
  avatarUrl: string;
}

interface CaseStudyData {
  title: string;
  challenge: string;
  solution: string;
  results: string[];
  quote: string;
  author: string;
  logoUrl?: string; // Optional company logo
}

interface SalesDeckData {
  quote: string;
  metrics: string[];
  author: string;
  title: string;
  company: string;
  imageUrl?: string; // Optional background or illustration
}

// Updated type: Removed designId from here
type GeneratedData = SocialProofData | CaseStudyData | SalesDeckData | null;

// Update getPlainText to accept GeneratedData directly
const getPlainText = (data: GeneratedData, type: string): string => {
  if (!data) return "";
  // Switch logic remains the same
   switch (type) {
    case 'social':
      const social = data as SocialProofData;
      return `"${social.quote}"\n\n- ${social.author}, ${social.title} at ${social.company}\n\n${social.hashtags.join(' ')}`;
    case 'case':
      const caseStudy = data as CaseStudyData;
      return `# ${caseStudy.title}\n\n## Challenge\n${caseStudy.challenge}\n\n## Solution\n${caseStudy.solution}\n\n## Results\n${caseStudy.results.map(r => `- ${r}`).join('\\n')}\n\n"${caseStudy.quote}" - ${caseStudy.author}`;
    case 'deck':
      const deck = data as SalesDeckData;
      return `"${deck.quote}"\n\nKey Results:\n${deck.metrics.map(m => `- ${m}`).join('\\n')}\n\n${deck.author}, ${deck.title}, ${deck.company}`;
    default:
      return "";
  }
};

const TOTAL_DESIGNS = 5;

export default function TestimonialToFormatDemo() {
  const [testimonial, setTestimonial] = useState(
    "Working with Innovatech Inc. has completely transformed our marketing operations. Their platform helped us increase conversion rates by 37% in just two months, and the customer support team has been incredibly responsive. I can't imagine running our campaigns without them now!",
  )
  const [isGenerating, setIsGenerating] = useState(false)
  const [activeTab, setActiveTab] = useState<"social" | "case" | "deck">("social") // Explicit type
  
  // Updated state: Store only the data
  const [generatedContent, setGeneratedContent] = useState<Record<string, GeneratedData>>({
    social: null,
    case: null,
    deck: null,
  })

  // New state for selected design indices
  const [selectedDesignIndices, setSelectedDesignIndices] = useState<Record<string, number>>({
    social: 0,
    case: 0,
    deck: 0,
  })

  const [copied, setCopied] = useState<Record<string, boolean>>({
    social: false,
    case: false,
    deck: false,
  })

  const handleGenerate = () => {
    setIsGenerating(true)
    setGeneratedContent({ social: null, case: null, deck: null })
    setSelectedDesignIndices({ social: 0, case: 0, deck: 0 }) // Reset indices on generate

    setTimeout(() => {
      // ... (Content generation logic remains the same - generates socialData, caseData, deckData) ...
        const companyName = "Innovatech Solutions"; // Fictional Company Name
      const fictionalDomain = "innovatech.solutions"; // Fictional Domain
      const authorName = "Sarah J.";
      const authorTitle = "Marketing Director";
      const conversionMetric = testimonial.match(/(\d+%) increase in conversion rates/)?.[0] || "Improved conversion rates";
      const timeline = testimonial.match(/in just (\d+ months?)/)?.[1] || "quickly";
      const positiveSentiment = "Completely transformed our marketing operations.";
      const supportSentiment = "Customer support team has been incredibly responsive.";
      const socialData: SocialProofData = {
        quote: `"${positiveSentiment} ${conversionMetric} in just ${timeline} thanks to ${companyName}! Their platform is a game-changer."`, 
        author: authorName,
        title: authorTitle,
        company: companyName,
        hashtags: ["#MarketingTransformation", "#ResultsDriven", `#${companyName.replace(/\s+/g, '')}`], 
        avatarUrl: `https://avatar.iran.liara.run/public/girl?username=${authorName.split(' ')[0].toLowerCase()}`
      };
      const caseData: CaseStudyData = {
        title: `${companyName} Sees ${conversionMetric.split(' ')[0]} Conversion Uplift with TestiMagic`, 
        challenge: `${companyName} sought to overcome stagnant conversion rates and lengthy campaign cycles.`, 
        solution: `Implemented TestiMagic's AI platform to automate testimonial transformation and leverage social proof effectively. ${supportSentiment}`, 
        results: [
          `${conversionMetric}`,
          `Achieved results within ${timeline}`,
          `Streamlined marketing workflow`, 
          `Enhanced brand credibility through automated social proof`
        ],
        quote: testimonial, 
        author: `${authorName}, ${authorTitle}`,
        logoUrl: `https://logo.clearbit.com/${fictionalDomain}` 
      };
       const deckData: SalesDeckData = {
        quote: `"${positiveSentiment} ... ${supportSentiment}"`, 
        metrics: [
          `${conversionMetric.split(' ')[0]} Conversion Lift`,
          `${timeline} Time-to-Value`,
          `Responsive Support` 
        ],
        author: authorName,
        title: authorTitle,
        company: companyName,
        imageUrl: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80" 
      };

      // Removed random ID generation
      setGeneratedContent({
        social: socialData,
        case: caseData,
        deck: deckData,
      })
      setIsGenerating(false)
    }, 1500)
  }

  // Updated handleCopy
  const handleCopy = (type: string) => {
    const data = generatedContent[type]; // Get the data directly
    const textToCopy = getPlainText(data, type);
    navigator.clipboard.writeText(textToCopy)
    setCopied({ social: false, case: false, deck: false, [type]: true })
    setTimeout(() => {
      setCopied((prev) => ({ ...prev, [type]: false }))
    }, 2000)
  }

  // --- Navigation Handlers ---
  const handleDesignChange = (format: string, direction: 'next' | 'prev') => {
      setSelectedDesignIndices(prev => {
          const current = prev[format];
          let next;
          if (direction === 'next') {
              next = (current + 1) % TOTAL_DESIGNS;
          } else {
              next = (current - 1 + TOTAL_DESIGNS) % TOTAL_DESIGNS;
          }
          return { ...prev, [format]: next };
      });
  };
  // --- End Navigation Handlers ---

  // --- Helper components (No innerRef prop) ---

  const SocialDesignRenderer = ({ data, designId }: { data: SocialProofData, designId: number }) => {
    // designId is 0-4, switch uses 1-5
    switch (designId + 1) {
        case 1: // LinkedIn Style Card
            return (
                // No ref here
                <div className="border rounded-lg p-4 bg-white shadow max-w-md mx-auto font-sans text-sm">
                   {/* ... content ... */}
                    <div className="flex items-start space-x-3 mb-3">
                        <Avatar className="mt-1 h-10 w-10"><AvatarImage src={data.avatarUrl} alt={data.author} /><AvatarFallback>{data.author.charAt(0)}</AvatarFallback></Avatar>
                        <div>
                            <p className="font-semibold text-gray-900">{data.author}</p>
                            <p className="text-xs text-gray-500">{data.title} • {data.company}</p>
                            <p className="text-xs text-gray-400">1d • <Building2 className="inline h-3 w-3 mr-0.5"/> Public</p>
                        </div>
                    </div>
                    <p className="mb-3 text-gray-800 leading-relaxed">"{data.quote}"</p>
                    <div className="flex space-x-2 flex-wrap mb-3">
                        {data.hashtags.map(tag => <span key={tag} className="text-xs text-primary hover:underline cursor-pointer font-medium">{tag}</span>)}
                    </div>
                    <div className="flex justify-around text-gray-500 pt-2 border-t mt-3">
                        <Button variant="ghost" size="sm" className="text-xs font-medium hover:bg-gray-100"><ThumbsUp className="h-4 w-4 mr-1" />Like</Button>
                        <Button variant="ghost" size="sm" className="text-xs font-medium hover:bg-gray-100"><MessageSquare className="h-4 w-4 mr-1" />Comment</Button>
                        <Button variant="ghost" size="sm" className="text-xs font-medium hover:bg-gray-100"><Send className="h-4 w-4 mr-1" />Share</Button>
                    </div>
                </div>
            );
        case 2: // Twitter Style Card
            return (
                 // No ref here
                <div className="border border-gray-200 rounded-xl p-4 bg-white shadow-sm max-w-md mx-auto font-sans">
                    {/* ... content ... */}
                     <div className="flex items-center space-x-2 mb-2">
                        <Avatar className="h-10 w-10"><AvatarImage src={data.avatarUrl} alt={data.author} /><AvatarFallback>{data.author.charAt(0)}</AvatarFallback></Avatar>
                        <div>
                            <span className="font-bold text-sm text-gray-900">{data.author}</span>
                            <span className="text-gray-500 text-sm block">@{data.author.split(' ')[0].toLowerCase()}_{data.company.split(' ')[0].toLowerCase()}</span>
                        </div>
                    </div>
                    <p className="text-gray-800 text-[15px] mb-2 leading-normal">"{data.quote}"</p>
                    <div className="flex space-x-3 flex-wrap text-primary text-sm mb-2">
                        {data.hashtags.map(tag => <span key={tag} className="hover:underline cursor-pointer">{tag}</span>)}
                    </div>
                    <p className="text-xs text-gray-500 border-t border-gray-100 pt-2 mt-2">{new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })} · {new Date().toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                </div>
            );
         case 3: // Simple Quote Card (Dark)
            return (
                 // No ref here
                <div className="rounded-lg p-6 bg-gradient-to-br from-gray-800 to-gray-900 text-white shadow-lg max-w-md mx-auto font-sans relative overflow-hidden">
                    {/* ... content ... */}
                    <div className="absolute -top-8 -left-8 h-24 w-24 rounded-full bg-primary/20 opacity-50"></div>
                    <blockquote className="text-xl italic text-gray-100 z-10 relative mb-4">
                        <span className="absolute -left-5 -top-2 text-6xl text-primary/30 font-bold opacity-50">"</span>
                        "{data.quote}"
                    </blockquote>
                    <div className="flex items-center space-x-3 z-10 relative">
                        <Avatar className="border-2 border-primary/50"><AvatarImage src={data.avatarUrl} alt={data.author} /><AvatarFallback className="bg-gray-700 text-gray-300">{data.author.charAt(0)}</AvatarFallback></Avatar>
                        <div>
                            <p className="font-semibold text-sm text-gray-100">{data.author}</p>
                            <p className="text-xs text-gray-400">{data.title}, {data.company}</p>
                        </div>
                    </div>
                </div>
            );
        case 4: // Minimal Graphic Quote
            return (
                 // No ref here
                <div className="p-6 max-w-md mx-auto font-sans text-center bg-primary/5 rounded-lg border border-primary/20">
                    {/* ... content ... */}
                     <Building2 className="h-8 w-8 text-primary/50 mx-auto mb-3" />
                    <p className="text-lg italic mb-4 text-gray-800">"{data.quote}"</p>
                    <p className="text-sm font-semibold text-gray-900">{data.author}</p>
                    <p className="text-xs text-gray-600">{data.title}, {data.company}</p>
                </div>
            );
        case 5: // Image Background Style
            return (
                 // No ref here
                <div className="border rounded-lg shadow-md max-w-md mx-auto aspect-[4/3] relative overflow-hidden flex flex-col justify-end text-left p-5 bg-gray-700">
                    {/* ... content ... */}
                     <div className="absolute inset-0 bg-gradient-to-tr from-purple-600 to-indigo-600 opacity-80 z-0"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent z-10"></div>
                    <div className="relative z-20 text-white">
                        <Avatar className="mb-2 border-2 border-white/70 h-12 w-12"><AvatarImage src={data.avatarUrl} alt={data.author} /><AvatarFallback>{data.author.charAt(0)}</AvatarFallback></Avatar>
                        <p className="text-lg font-medium italic mb-2 leading-tight">"{data.quote}"</p>
                        <p className="text-sm font-semibold">{data.author}</p>
                        <p className="text-xs opacity-80">{data.title} at {data.company}</p>
                    </div>
                </div>
            );
        default:
            // No ref here
            return <div>Invalid Design ID</div>;
    }
};

const CaseStudyDesignRenderer = ({ data, designId }: { data: CaseStudyData, designId: number }) => {
     switch (designId + 1) {
         case 1: // Original Style (Slightly Refined)
            return (
                // No ref here
                <div className="border rounded-lg p-6 bg-white shadow-sm max-w-lg mx-auto text-sm font-sans">
                  {/* ... content ... */}
                   {data.logoUrl ? <img src={data.logoUrl} alt="Logo" className="h-8 mb-5 grayscale opacity-75" onError={(e) => (e.currentTarget.style.display = 'none')} /> : <Building2 className="h-8 w-8 mb-5 text-muted-foreground opacity-70"/>}
                    <h3 className="text-xl font-semibold mb-4 text-gray-900 leading-tight">{data.title}</h3>
                    <div className="space-y-4">
                        <div><h4 className="font-semibold text-primary mb-1">Challenge</h4><p className="text-gray-600 leading-relaxed">{data.challenge}</p></div>
                        <div><h4 className="font-semibold text-primary mb-1">Solution</h4><p className="text-gray-600 leading-relaxed">{data.solution}</p></div>
                        <div className="p-4 bg-primary/5 rounded-md border border-primary/20">
                            <h4 className="font-semibold mb-2 text-primary">Key Results</h4>
                            <ul className="list-disc list-inside space-y-1.5 text-primary/90 font-medium">
                                {data.results.map((result, i) => <li key={i}>{result}</li>)}
                            </ul>
                        </div>
                        <blockquote className="border-l-4 border-primary pl-4 italic text-gray-700 mt-5">"{data.quote}"<footer className="mt-1 not-italic text-xs font-medium block">— {data.author}</footer></blockquote>
                    </div>
                </div>
            );
        case 2: // Clean & Minimal with Grid
            return (
                // No ref here
                <div className="border border-gray-200 rounded-lg p-6 bg-white shadow max-w-lg mx-auto text-sm font-sans">
                    {/* ... content ... */}
                    <h3 className="text-xl font-semibold mb-2 text-gray-800">{data.title}</h3>
                    <p className="text-xs text-gray-500 mb-4">Customer Success Story</p>
                    <hr className="my-4 border-gray-100"/>
                    <div className="grid md:grid-cols-3 gap-5 mb-5">
                        <div><h4 className="font-medium text-gray-500 text-xs uppercase tracking-wider mb-1.5">Challenge</h4><p className="text-gray-700 leading-relaxed">{data.challenge}</p></div>
                        <div><h4 className="font-medium text-gray-500 text-xs uppercase tracking-wider mb-1.5">Solution</h4><p className="text-gray-700 leading-relaxed">{data.solution}</p></div>
                        <div>
                            <h4 className="font-medium text-gray-500 text-xs uppercase tracking-wider mb-1.5">Results</h4>
                            <ul className="list-none space-y-1 text-gray-700">
                                {data.results.map((result, i) => <li key={i} className="flex items-start"><CheckCircle className="h-3.5 w-3.5 text-green-600 mr-1.5 mt-0.5 flex-shrink-0"/><span>{result}</span></li>)}
                            </ul>
                        </div>
                    </div>
                    <blockquote className="bg-slate-50 border border-slate-200 p-4 rounded-md text-center italic text-gray-700 text-base mt-4">"{data.quote}"<footer className="mt-2 not-italic text-xs block font-medium">— {data.author}</footer></blockquote>
                </div>
            );
        case 3: // Sidebar Quote Style
            return (
                 // No ref here
                <div className="border border-gray-200 rounded-lg overflow-hidden shadow-sm max-w-lg mx-auto font-sans bg-white">
                   {/* ... content ... */}
                     <div className="p-6 md:p-8">
                        <div className="grid md:grid-cols-[1fr_200px] gap-8">
                            <div className="space-y-5">
                                <h3 className="text-xl font-semibold text-gray-800 leading-tight">{data.title}</h3>
                                <div><h4 className="font-semibold mb-1.5 text-primary">Challenge</h4><p className="text-sm text-gray-600 leading-relaxed">{data.challenge}</p></div>
                                <div><h4 className="font-semibold mb-1.5 text-primary">Solution</h4><p className="text-sm text-gray-600 leading-relaxed">{data.solution}</p></div>
                                <div>
                                    <h4 className="font-semibold mb-2 text-primary">Results</h4>
                                    <ul className="list-disc list-inside space-y-1.5 text-sm text-primary/90 font-medium">{data.results.map((result, i) => <li key={i}>{result}</li>)}</ul>
                                </div>
                            </div>
                            <aside className="border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-6">
                                {data.logoUrl && <img src={data.logoUrl} alt="Logo" className="h-7 mb-5 grayscale opacity-70" onError={(e) => (e.currentTarget.style.display = 'none')} />}
                                <blockquote className="italic text-gray-700 text-base relative pl-3"><span className="absolute left-0 top-0 text-2xl text-primary/30 font-bold">"</span>"{data.quote}"<footer className="mt-2 not-italic text-xs block font-medium">— {data.author}</footer></blockquote>
                            </aside>
                        </div>
                    </div>
                </div>
            );
        case 4: // Metrics Focus with Icons
            return (
                 // No ref here
                <div className="border border-gray-200 rounded-lg p-6 bg-white shadow-sm max-w-lg mx-auto text-sm font-sans">
                   {/* ... content ... */}
                    <h3 className="text-xl font-semibold mb-5 text-center text-primary">Key Outcomes Achieved by {data.title.split(' ')[0]}</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 text-center">
                        {data.results.slice(0, 4).map((result, i) => {
                            let Icon = CheckCircle;
                            if (result.includes('%')) Icon = Presentation;
                            else if (result.toLowerCase().includes('time') || result.toLowerCase().includes('month')) Icon = FileText;
                            return (
                                <div key={i} className="p-3 bg-primary/5 rounded-lg border border-primary/10">
                                    <Icon className="h-6 w-6 text-primary mx-auto mb-1 opacity-70"/>
                                    <p className="text-xs text-primary/80 mt-0.5">{result.replace(/\d+%? (increase in|savings in)?/i, '').trim()}</p>
                                </div>
                            )
                        })}
                    </div>
                    <blockquote className="border-l-4 border-primary bg-primary/5 p-4 rounded-r-md italic text-gray-700 my-5">"{data.quote}"<footer className="mt-1.5 not-italic text-xs font-medium">— {data.author}</footer></blockquote>
                    <details className="text-sm group bg-gray-50 rounded-md border border-gray-200 p-2">
                        <summary className="cursor-pointer text-gray-600 font-medium hover:text-primary list-none flex justify-between items-center"><span>Full Story Details</span><span className="text-primary opacity-70 group-hover:opacity-100 transition-transform duration-200 group-open:rotate-180">▼</span></summary>
                        <div className="mt-3 space-y-3 border-t border-gray-200 pt-3 px-1 pb-1">
                            <div><strong className="text-gray-800 font-medium">Challenge:</strong> <span className="text-gray-600">{data.challenge}</span></div>
                            <div><strong className="text-gray-800 font-medium">Solution:</strong> <span className="text-gray-600">{data.solution}</span></div>
                        </div>
                    </details>
                </div>
            );
        case 5: // Professional Report Snippet (Dark)
            return (
                 // No ref here
                <div className="border border-gray-700 rounded-lg p-6 bg-gray-800 text-gray-300 shadow-lg max-w-lg mx-auto text-sm font-sans">
                   {/* ... content ... */}
                    <p className="text-xs uppercase tracking-wider text-primary mb-2 font-semibold">Customer Success: {data.title.split(' ')[0]}</p>
                    <h3 className="text-xl font-semibold mb-4 text-white leading-tight">{data.title}</h3>
                    <div className="grid md:grid-cols-2 gap-5 mb-5">
                        <div><h4 className="font-semibold mb-1.5 text-primary/80">Challenge Faced</h4><p className="text-white leading-relaxed">{data.challenge}</p></div>
                        <div><h4 className="font-semibold mb-1.5 text-primary/80">Solution Implemented</h4><p className="text-white leading-relaxed">{data.solution}</p></div>
                    </div>
                    <div className="mb-5 p-4 bg-gray-700/50 rounded-md border border-gray-600">
                        <h4 className="font-semibold mb-2 text-primary">Measurable Results</h4>
                        <ul className="list-disc list-outside ml-5 space-y-1.5 text-primary/90 font-medium">{data.results.map((result, i) => <li key={i}>{result}</li>)}</ul>
                    </div>
                    <blockquote className="border-l-4 border-primary pl-4 italic text-white">"{data.quote}"<footer className="mt-1.5 not-italic text-xs font-medium">— {data.author}</footer></blockquote>
                </div>
            );
        default:
             // No ref here
            return <div>Invalid Design ID</div>;
    }
};

const SalesDeckDesignRenderer = ({ data, designId }: { data: SalesDeckData, designId: number }) => {
    switch (designId + 1) {
        case 1: // Gradient Background
            return (
                 // No ref here
                <div className="aspect-video border rounded-lg bg-gradient-to-br from-blue-100 via-purple-100 to-indigo-200 shadow-lg max-w-xl mx-auto overflow-hidden relative p-6 flex flex-col justify-center items-center text-center font-sans">
                   {/* ... content ... */}
                    {data.imageUrl && <img src={data.imageUrl} alt="Background" className="absolute inset-0 w-full h-full object-cover opacity-10 z-0"/>}
                    <div className="relative z-10 text-indigo-900">
                        <blockquote className="text-lg lg:text-xl font-medium italic mb-4 leading-tight">"{data.quote}"</blockquote>
                        <p className="text-md font-semibold mb-1">{data.author}</p>
                        <p className="text-sm text-indigo-700/80 mb-5">{data.title}, {data.company}</p>
                        <div className="flex justify-center gap-3 text-sm flex-wrap">
                            {data.metrics.map((metric, i) => <span key={i} className="bg-white/60 px-3 py-1 rounded-full text-indigo-800 font-semibold shadow-sm border border-white/50">{metric}</span>)}
                        </div>
                    </div>
                </div>
            );
        case 2: // Clean White Slide with Accent
            return (
                 // No ref here
                <div className="aspect-video border border-gray-200 rounded-lg bg-white shadow-md max-w-xl mx-auto p-10 flex flex-col justify-between text-left font-sans">
                    {/* ... content ... */}
                     <blockquote className="text-3xl font-medium text-gray-800 relative pl-6 leading-snug"><span className="absolute left-0 top-0 text-7xl text-primary/30 font-bold">"</span>{data.quote}</blockquote>
                    <div className="border-t border-gray-100 pt-5 mt-5">
                        <p className="text-md font-semibold text-gray-700">{data.author}</p>
                        <p className="text-sm text-gray-500 mb-2">{data.title}, {data.company}</p>
                        <div className="flex gap-3 text-xs flex-wrap">
                            {data.metrics.map((metric, i) => <span key={i} className="border border-primary/30 px-2 py-1 rounded text-primary font-medium bg-primary/5">{metric}</span>)}
                        </div>
                    </div>
                </div>
            );
        case 3: // Dark Mode Minimal
            return (
                 // No ref here
                <div className="aspect-video border border-gray-700 rounded-lg bg-gray-900 text-white shadow-xl max-w-xl mx-auto p-10 flex flex-col justify-center items-center text-center font-sans">
                    {/* ... content ... */}
                    <blockquote className="text-3xl font-light italic mb-8 leading-normal">"{data.quote}"</blockquote>
                    <div className="flex gap-4 text-sm mb-6 flex-wrap justify-center">
                        {data.metrics.map((metric, i) => <span key={i} className="border border-primary/60 px-4 py-1.5 rounded-full text-primary font-semibold bg-primary/10">{metric}</span>)}
                    </div>
                    <p className="text-md font-semibold text-gray-200">{data.author}</p>
                    <p className="text-sm text-gray-500">{data.title}, {data.company}</p>
                </div>
            );
        case 4: // Bold Graphic Style
            return (
                 // No ref here
                <div className="aspect-video border border-primary/80 rounded-lg bg-primary text-white shadow-lg max-w-xl mx-auto overflow-hidden relative p-8 flex flex-col justify-center font-sans">
                    {/* ... content ... */}
                     <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-white/10"></div>
                    <div className="absolute -top-5 -left-5 h-20 w-20 rounded-lg bg-white/10 transform rotate-12"></div>
                    <blockquote className="text-2xl font-bold my-5 leading-tight relative z-10" style={{marginBottom: '20px'}}>"{data.quote.substring(0, 100)}{data.quote.length > 100 ? '...' : ''}"</blockquote>
                    <div className="relative z-10">
                        <p className="text-lg font-semibold">{data.author}</p>
                        <p className="text-md opacity-80 mb-4">{data.title}, {data.company}</p>
                        <div className="flex gap-3 text-sm flex-wrap">
                            {data.metrics.map((metric, i) => <span key={i} className="bg-black/40 text-white px-3 py-1 rounded font-semibold backdrop-blur-sm shadow-md border border-white/20">{metric}</span>)}
                        </div>
                    </div>
                </div>
            );
        case 5: // Image Focus Style
            return (
                 // No ref here
                <div className="aspect-video border border-gray-300 rounded-lg shadow-lg max-w-xl mx-auto overflow-hidden relative font-sans flex flex-col justify-end p-8 bg-gray-400">
                    {/* ... content ... */}
                     {data.imageUrl ? <img src={data.imageUrl} alt="Background" className="absolute inset-0 w-full h-full object-cover z-0"/> : <div className="absolute inset-0 bg-gradient-to-br from-gray-500 to-gray-700 z-0"></div>}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/50 to-transparent z-10"></div>
                    <div className="relative z-20 text-white w-full">
                        <blockquote className="text-xl font-medium italic mb-3 leading-tight">"{data.quote}"</blockquote>
                        <p className="text-md font-semibold">{data.author}</p>
                        <p className="text-sm opacity-80 mb-3">{data.title}, {data.company}</p>
                        <div className="flex gap-3 text-xs flex-wrap">
                            {data.metrics.map((metric, i) => <span key={i} className="bg-black/40 text-white px-3 py-1 rounded font-semibold backdrop-blur-sm shadow-md border border-white/20">{metric}</span>)}
                        </div>
                    </div>
                </div>
            );
        default:
            // No ref here
            return <div>Invalid Design ID</div>;
    }
};
// --- End Helper components ---

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-lg font-medium mb-2">Customer testimonial</h3>
        <Textarea
          value={testimonial}
          disabled={true}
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


      {(isGenerating || generatedContent.social) && (
        <Tabs defaultValue="social" className="mt-4" value={activeTab} onValueChange={(value) => setActiveTab(value as "social" | "case" | "deck")}>
          <TabsList className="grid grid-cols-3"style={{marginBottom: '8px'}}>
            <TabsTrigger
              value="social"
              className="flex items-center gap-2 transition-all data-[state=active]:scale-105"
              style={{marginLeft: '4px'}}
            >
              <Instagram className="h-4 w-4" />
              <span className="hidden sm:inline">Social Proof</span>
            </TabsTrigger>
            <TabsTrigger value="case" className="flex items-center gap-2 transition-all data-[state=active]:scale-105">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Case Study</span>
            </TabsTrigger>
            <TabsTrigger value="deck" className="flex items-center gap-2 transition-all data-[state=active]:scale-105" style={{marginRight: '4px'}}>
              <Presentation className="h-4 w-4" />
              <span className="hidden sm:inline">Sales Deck</span>
            </TabsTrigger>
          </TabsList>

          {/* Updated TabsContent structure */} 
          {[ { type: "social", Renderer: SocialDesignRenderer },
             { type: "case", Renderer: CaseStudyDesignRenderer },
             { type: "deck", Renderer: SalesDeckDesignRenderer }
          ].map(({ type, Renderer }) => (
             <TabsContent key={type} value={type} className="mt-0">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1}} transition={{ duration: 0.3 }}>
                <Card>
                    <CardHeader>
                    <CardTitle>{type.charAt(0).toUpperCase() + type.slice(1)} Preview</CardTitle>
                    <CardDescription>Use the arrows to explore different visual styles.</CardDescription>
                    </CardHeader>
                    <CardContent className="relative">
                    {isGenerating ? (
                        <div className="flex items-center justify-center p-10 text-muted-foreground min-h-[250px]">
                        <Loader2 className="h-8 w-8 animate-spin mr-2" /> Generating...
                        </div>
                    ) : (generatedContent[type] &&
                        <div className="relative min-h-[250px]"> 
                            <div className="outline-none"> 
                               <Renderer 
                                 // @ts-ignore // Ignore TS error for dynamic component prop typing
                                 data={generatedContent[type]} 
                                 designId={selectedDesignIndices[type]} 
                                />
                            </div>
                            <div className="flex items-center justify-center gap-4 mt-4">
                                <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    className="h-6 w-6 rounded-full" 
                                    onClick={() => handleDesignChange(type, 'prev')}
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </Button>
                                <span className="text-xs font-medium text-gray-600 tabular-nums">
                                    Style {selectedDesignIndices[type] + 1} / {TOTAL_DESIGNS}
                                </span>
                                <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    className="h-6 w-6 rounded-full" 
                                    onClick={() => handleDesignChange(type, 'next')}
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    )}
                    </CardContent>
                    <CardFooter className="flex gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={isGenerating || !generatedContent[type]}
                            onClick={() => handleCopy(type)}
                            className="gap-2 transition-all hover:bg-primary/10"
                        >
                            {copied[type] ? <CheckCircle className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                            {copied[type] ? "Copied!" : "Copy Text"}
                        </Button>
                    </CardFooter>
                </Card>
                </motion.div>
            </TabsContent>
          ))}
          
        </Tabs>
      )}
    </div>
  )
}
