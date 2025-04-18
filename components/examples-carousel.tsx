"use client";

import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card"; // Using Card for consistent framing
import { Button } from "@/components/ui/button";
import { FileText, Instagram, Presentation, Building2, CheckCircle, ThumbsUp, MessageSquare, Send } from "lucide-react";

// --- Re-use Types (Ideally import from a shared types file later) ---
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
  logoUrl?: string;
}

interface SalesDeckData {
  quote: string;
  metrics: string[];
  author: string;
  title: string;
  company: string;
  imageUrl?: string;
}

// --- Example Data (Hardcoded for this component) ---
const examples = [
  // Social Proof Example 1 (LinkedIn Style) - Testimonial FOR NextGen Solutions
  {
    type: 'social',
    designId: 0, // Corresponds to case 1 in SocialDesignRenderer
    data: {
      quote: `"NextGen Solutions' platform drastically improved our team's productivity. We saw a 45% increase in project completion rates!"`,
      author: "Alex Chen",
      title: "Project Manager",
      company: "Alpha Corp", // Customer of NextGen
      hashtags: ["#Productivity", "#ResultsDriven", "#NextGen"],
      avatarUrl: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80`
    } as SocialProofData,
  },
  // Case Study Example 1 (Clean & Minimal) - Testimonial FOR Synergy Corp
  {
    type: 'case',
    designId: 1, // Corresponds to case 2 in CaseStudyDesignRenderer
    data: {
      title: `How Beta Industries Doubled Lead Conversion with Synergy Corp`,
      challenge: `Beta Industries struggled with low lead conversion rates from their existing marketing funnels.`,
      solution: `Partnered with Synergy Corp to implement their advanced analytics and targeted campaign strategies.`,
      results: [
        `2x increase in qualified lead conversion`,
        `30% reduction in cost-per-acquisition`,
        `Improved marketing ROI visibility`
      ],
      quote: `"Working with Synergy Corp was a game-changer. Their insights helped us double our conversion rate in just one quarter."`,
      author: `Maria Garcia, VP Marketing @ Beta Industries`, // Customer of Synergy
      logoUrl: `https://logo.clearbit.com/betaindustries.com` // Customer Logo (Fictional)
    } as CaseStudyData,
  },
  // Sales Deck Example 1 (Dark Mode Minimal) - Testimonial FOR Innovate Hub
  {
    type: 'deck',
    designId: 2, // Corresponds to case 3 in SalesDeckDesignRenderer
    data: {
        quote: `"Innovate Hub's consulting provided immediate ROI. Their strategic guidance was key to closing a major enterprise deal."`,
        metrics: [
          `25% Increase in Deal Size`,
          `Faster Sales Cycle`,
          `Strategic Market Positioning`
        ],
        author: "David Lee",
        title: "CEO",
        company: "Gamma Tech", // Customer of Innovate Hub
        imageUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.0.3&q=80&w=1080"
    } as SalesDeckData,
  },
   // Social Proof Example 2 (Simple Quote Card - Dark) - Testimonial FOR ScaleFast Inc.
  {
    type: 'social',
    designId: 2, // Corresponds to case 3
    data: {
      quote: `"ScaleFast Inc.'s platform is a must-have. It streamlined our processes and the support has been phenomenal!"`,
      author: "Emily White",
      title: "Operations Director",
      company: "Delta Dynamics", // Customer of ScaleFast
      hashtags: ["#SaaS", "#Efficiency", "#CustomerSupport"],
      avatarUrl: `https://images.unsplash.com/photo-1588516903720-8ceb67f9ef84?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d29tZW58ZW58MHx8MHx8fDA%3D`
    } as SocialProofData,
  },
   // Case Study Example 2 (Sidebar Quote Style) - Testimonial FOR Alpha Solutions
  {
    type: 'case',
    designId: 2, // Corresponds to case 3
    data: {
      title: `Epsilon Group Cuts Onboarding Time with Alpha Solutions`,
      challenge: `Epsilon Group's customer onboarding was lengthy and inconsistent.`,
      solution: `Implemented Alpha Solutions' dedicated onboarding module and training program.`,
      results: [
        `Reduced new customer onboarding time by 25%`,
        `Improved user activation rates significantly`,
        `Standardized success metrics reporting`
      ],
      quote: `"Alpha Solutions helped us articulate value clearly and get our customers to success faster."`,
      author: `Sam Patel, Head of Customer Success @ Epsilon Group`, // Customer of Alpha
      logoUrl: `#` // Customer Logo (Fictional)
    } as CaseStudyData,
  },
  // Sales Deck Example 2 (Image Focus Style) - Testimonial FOR Momentum Tech
  {
    type: 'deck',
    designId: 4, // Corresponds to case 5
    data: {
        quote: `"Our sales presentations are far more impactful using Momentum Tech's data visualization tools."`,
        metrics: [
          `15% Increase in Demo Conversion`,
          `Clearer Value Proposition`,
          `Enhanced Client Engagement`
        ],
        author: "Jessica Miller",
        title: "Sales Manager",
        company: "Zeta Global", // Customer of Momentum
        imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.0.3&q=80&w=1080"
    } as SalesDeckData,
  },
];

// --- Re-use Design Renderers (Simplified versions inline for now) ---
// In a real app, import these from the original component or a shared location

const renderExample = (example: typeof examples[0], index: number) => {
  const { type, designId, data } = example;

  // Common Card wrapper for consistent sizing and spacing in the carousel
  return (
    <Card key={`${type}-${designId}-${index}`} className="inline-block mx-3 snap-start flex-shrink-0 w-[350px] md:w-[450px] h-full overflow-hidden shadow-md bg-white">
      {/* Render specific design based on type and designId */}
      {type === 'social' && renderSocialProof(data as SocialProofData, designId)}
      {type === 'case' && renderCaseStudy(data as CaseStudyData, designId)}
      {type === 'deck' && renderSalesDeck(data as SalesDeckData, designId)}
    </Card>
  );
};

// --- Simplified Renderers (Adapted from testimonial-to-format-demo.tsx) ---

const renderSocialProof = (data: SocialProofData, designId: number) => {
  switch (designId) {
    case 0: // LinkedIn Style Card
      return (
        <div className="p-4 font-sans text-sm h-full flex flex-col justify-between">
           <div>
                <div className="flex items-start space-x-3 mb-3">
                    <Avatar className="mt-1 h-10 w-10 flex-shrink-0"><AvatarImage src={data.avatarUrl} alt={data.author} /><AvatarFallback>{data.author.charAt(0)}</AvatarFallback></Avatar>
                    <div>
                        <p className="font-semibold text-gray-900">{data.author}</p>
                        <p className="text-xs text-gray-500">{data.title} • {data.company}</p>
                        <p className="text-xs text-gray-400">2h • <Building2 className="inline h-3 w-3 mr-0.5"/> Public</p>
                    </div>
                </div>
                <p className="mb-3 text-gray-800 leading-relaxed text-base">"{data.quote}"</p>
                <div className="flex space-x-2 flex-wrap mb-3">
                    {data.hashtags.map(tag => <span key={tag} className="text-xs text-primary hover:underline cursor-pointer font-medium">{tag}</span>)}
                </div>
           </div>
            <div className="flex justify-around text-gray-500 pt-2 border-t mt-auto">
                <Button variant="ghost" size="sm" className="text-xs font-medium hover:bg-gray-100"><ThumbsUp className="h-4 w-4 mr-1" />Like</Button>
                <Button variant="ghost" size="sm" className="text-xs font-medium hover:bg-gray-100"><MessageSquare className="h-4 w-4 mr-1" />Comment</Button>
                <Button variant="ghost" size="sm" className="text-xs font-medium hover:bg-gray-100"><Send className="h-4 w-4 mr-1" />Share</Button>
            </div>
        </div>
      );
    case 2: // Simple Quote Card (Dark)
      return (
        <div className="p-6 bg-gradient-to-br from-gray-800 to-gray-900 text-white shadow-lg h-full font-sans relative overflow-hidden flex flex-col justify-center">
            <div className="absolute -top-8 -left-8 h-24 w-24 rounded-full bg-primary/20 opacity-50"></div>
            <blockquote className="text-lg italic text-gray-100 z-10 relative mb-4">
                <span className="absolute -left-5 -top-2 text-6xl text-primary/30 font-bold opacity-50">"</span>
                "{data.quote}"
            </blockquote>
            <div className="flex items-center space-x-3 z-10 relative mt-auto">
                <Avatar className="border-2 border-primary/50 flex-shrink-0"><AvatarImage src={data.avatarUrl} alt={data.author} /><AvatarFallback className="bg-gray-700 text-gray-300">{data.author.charAt(0)}</AvatarFallback></Avatar>
                <div>
                    <p className="font-semibold text-sm text-gray-100">{data.author}</p>
                    <p className="text-xs text-gray-400">{data.title}, {data.company}</p>
                </div>
            </div>
        </div>
      );
    default: return <div>Social Example {designId + 1}</div>;
  }
};

const renderCaseStudy = (data: CaseStudyData, designId: number) => {
  switch (designId) {
    case 1: // Clean & Minimal with Grid
      return (
        <div className="p-6 text-sm font-sans h-full flex flex-col">
            <h3 className="text-lg font-semibold mb-1 text-gray-800">{data.title}</h3>
            <p className="text-xs text-gray-500 mb-3">Customer Success Story</p>
            <hr className="my-2 border-gray-100"/>
            <div className="space-y-3 mb-3 flex-grow">
                <div><h4 className="font-medium text-gray-500 text-xs uppercase tracking-wider mb-1">Challenge</h4><p className="text-gray-700 leading-relaxed text-xs">{data.challenge}</p></div>
                <div><h4 className="font-medium text-gray-500 text-xs uppercase tracking-wider mb-1">Solution</h4><p className="text-gray-700 leading-relaxed text-xs">{data.solution}</p></div>
                <div>
                    <h4 className="font-medium text-gray-500 text-xs uppercase tracking-wider mb-1">Results</h4>
                    <ul className="list-none space-y-1 text-gray-700 text-xs">
                        {data.results.map((result, i) => <li key={i} className="flex items-start"><CheckCircle className="h-3.5 w-3.5 text-green-600 mr-1.5 mt-0.5 flex-shrink-0"/><span>{result}</span></li>)}
                    </ul>
                </div>
            </div>
            <blockquote className="bg-slate-50 border border-slate-200 p-3 rounded-md text-center italic text-gray-700 text-sm mt-auto">"{data.quote}"<footer className="mt-1 not-italic text-xs block font-medium">— {data.author}</footer></blockquote>
        </div>
      );
     case 2: // Sidebar Quote Style
      return (
        <div className="h-full font-sans bg-white flex flex-col">
            <div className="p-6 flex-grow">
                <div className="grid grid-cols-[1fr_auto] gap-4 h-full">
                    <div className="space-y-3 flex flex-col">
                        <h3 className="text-lg font-semibold text-gray-800 leading-tight">{data.title}</h3>
                        <div><h4 className="font-semibold mb-1 text-primary text-xs uppercase">Challenge</h4><p className="text-xs text-gray-600 leading-relaxed">{data.challenge}</p></div>
                        <div><h4 className="font-semibold mb-1 text-primary text-xs uppercase">Solution</h4><p className="text-xs text-gray-600 leading-relaxed">{data.solution}</p></div>
                        <div className="mt-auto">
                            <h4 className="font-semibold mb-1 text-primary text-xs uppercase">Results</h4>
                            <ul className="list-disc list-inside space-y-1 text-xs text-primary/90 font-medium">{data.results.map((result, i) => <li key={i}>{result}</li>)}</ul>
                        </div>
                    </div>
                    <aside className="border-l border-gray-100 pl-4 flex flex-col justify-center w-[150px]">
                        {data.logoUrl && <img src={data.logoUrl} alt="Logo" className="h-5 mb-3 grayscale opacity-70" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />}
                        <blockquote className="italic text-gray-700 text-sm relative pl-3 mt-auto"><span className="absolute left-0 top-0 text-2xl text-primary/30 font-bold">"</span>"{data.quote}"<footer className="mt-1 not-italic text-xs block font-medium">— {data.author}</footer></blockquote>
                    </aside>
                </div>
            </div>
        </div>
      );
    default: return <div>Case Study Example {designId + 1}</div>;
  }
};

const renderSalesDeck = (data: SalesDeckData, designId: number) => {
  switch (designId) {
    case 2: // Dark Mode Minimal
      return (
        <div className="aspect-video border border-gray-700 rounded-lg bg-gray-900 text-white shadow-xl h-full p-6 flex flex-col justify-center items-center text-center font-sans">
            <blockquote className="text-xl font-light italic mb-4 leading-normal">"{data.quote}"</blockquote>
            <div className="flex gap-2 text-xs mb-4 flex-wrap justify-center">
                {data.metrics.map((metric, i) => <span key={i} className="border border-primary/60 px-2 py-1 rounded-full text-primary font-semibold bg-primary/10">{metric}</span>)}
            </div>
            <p className="text-sm font-semibold text-gray-200 mt-auto">{data.author}</p>
            <p className="text-xs text-gray-500">{data.title}, {data.company}</p>
        </div>
      );
     case 4: // Image Focus Style
      return (
        <div className="aspect-video border border-gray-300 rounded-lg shadow-lg h-full overflow-hidden relative font-sans flex flex-col justify-end p-6 bg-gray-400">
             {data.imageUrl ? <img src={data.imageUrl} alt="Background" className="absolute inset-0 w-full h-full object-cover z-0"/> : <div className="absolute inset-0 bg-gradient-to-br from-gray-500 to-gray-700 z-0"></div>}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/50 to-transparent z-10"></div>
            <div className="relative z-20 text-white w-full">
                <blockquote className="text-lg font-medium italic mb-2 leading-tight">"{data.quote}"</blockquote>
                <p className="text-sm font-semibold">{data.author}</p>
                <p className="text-xs opacity-80 mb-2">{data.title}, {data.company}</p>
                <div className="flex gap-2 text-xs flex-wrap">
                    {data.metrics.map((metric, i) => <span key={i} className="bg-black/40 text-white px-2 py-1 rounded font-semibold backdrop-blur-sm shadow border border-white/20">{metric}</span>)}
                </div>
            </div>
        </div>
      );
    default: return <div>Sales Deck Example {designId + 1}</div>;
  }
};


// --- Carousel Component ---

export const ExamplesCarousel = () => {
  // Duplicate examples for seamless looping
  const duplicatedExamples = [...examples, ...examples];

  return (
    <div
      className="w-full overflow-hidden relative group"
      style={{
        maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
      }}
    >
      <div
        className="flex animate-infinite-scroll group-hover:pause py-4"
        style={{ width: `${examples.length * 2 * (450 + 24)}px` }} // Estimate width (card + margin) * count * 2
      >
        {duplicatedExamples.map(renderExample)}
      </div>
    </div>
  );
}; 