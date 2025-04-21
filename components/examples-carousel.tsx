"use client";

import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card"; // Using Card for consistent framing
import { Button } from "@/components/ui/button";
import { FileText, Instagram, Presentation, Building2, CheckCircle, ThumbsUp, MessageSquare, Send } from "lucide-react";

// --- Re-use Types (Ideally import from a shared types file later) ---
// Exporting types
export interface SocialProofData {
  quote: string;
  author: string;
  title: string;
  company: string;
  hashtags: string[];
  avatarUrl: string;
}

// Exporting types
export interface CaseStudyData {
  title: string;
  challenge: string;
  solution: string;
  results: string[];
  quote: string;
  author: string;
  logoUrl?: string;
}

// Exporting types
export interface SalesDeckData {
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

// Exporting render function
export const renderExample = (example: typeof examples[0], index: number) => {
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

// Exporting render function
export const renderSocialProof = (data: SocialProofData, designId: number) => {
  switch (designId) {
    case 0: // Modern LinkedIn Style Card
      return (
        <div className="p-5 font-sans text-sm h-full flex flex-col justify-between bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Avatar className="h-11 w-11 flex-shrink-0 border-2 border-white ring-1 ring-gray-300">
                <AvatarImage src={data.avatarUrl} alt={data.author} />
                <AvatarFallback>{data.author.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-gray-800 text-base">{data.author}</p>
                <p className="text-xs text-gray-500">{data.title} at {data.company}</p>
              </div>
            </div>
            <p className="mb-4 text-gray-700 leading-relaxed text-[15px]">"{data.quote}"</p>
            <div className="flex space-x-2 flex-wrap">
              {data.hashtags.map(tag =>
                <span key={tag} className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full font-medium cursor-pointer hover:bg-blue-100">
                  {tag}
                </span>
              )}
            </div>
          </div>
          {/* Optional: Simplified footer or omit for cleaner look */}
          {/* <div className="flex justify-start text-gray-500 pt-3 border-t border-gray-100 mt-4 space-x-4">
            <Button variant="ghost" size="sm" className="text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md"><ThumbsUp className="h-4 w-4 mr-1.5" />Like</Button>
            <Button variant="ghost" size="sm" className="text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md"><MessageSquare className="h-4 w-4 mr-1.5" />Comment</Button>
          </div> */}
        </div>
      );
    case 2: // Modern Gradient Quote Card
      return (
        <div className="p-6 bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-600 text-white rounded-lg shadow-lg h-full font-sans relative overflow-hidden flex flex-col justify-center items-center text-center">
            <blockquote className="text-xl font-medium text-gray-50 z-10 relative mb-5 leading-snug">
                "{data.quote}"
            </blockquote>
            <div className="flex flex-col items-center space-y-1 z-10 relative mt-auto">
                <Avatar className="h-12 w-12 border-2 border-white/50 flex-shrink-0 mb-2 shadow-md"><AvatarImage src={data.avatarUrl} alt={data.author} /><AvatarFallback className="bg-white/20 text-white font-semibold">{data.author.charAt(0)}</AvatarFallback></Avatar>
                <p className="font-semibold text-base text-gray-100">{data.author}</p>
                <p className="text-xs text-gray-300">{data.title}, {data.company}</p>
            </div>
        </div>
      );
    default: return <div>Social Example {designId + 1}</div>;
  }
};

// Exporting render function
export const renderCaseStudy = (data: CaseStudyData, designId: number) => {
  switch (designId) {
    case 1: // Modern Minimal Case Study
      return (
        <div className="p-6 text-sm font-sans h-full flex flex-col bg-gray-50 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
            <h3 className="text-lg font-bold mb-1.5 text-gray-800">{data.title}</h3>
            <p className="text-xs text-indigo-600 font-semibold uppercase tracking-wide mb-4">Customer Success Story</p>
            <div className="space-y-4 mb-5 flex-grow">
                <div><h4 className="font-semibold text-gray-500 text-xs uppercase tracking-wider mb-1">Challenge</h4><p className="text-gray-700 leading-relaxed text-[13px]">{data.challenge}</p></div>
                <div><h4 className="font-semibold text-gray-500 text-xs uppercase tracking-wider mb-1">Solution</h4><p className="text-gray-700 leading-relaxed text-[13px]">{data.solution}</p></div>
                <div>
                    <h4 className="font-semibold text-gray-500 text-xs uppercase tracking-wider mb-1.5">Key Results</h4>
                    <ul className="list-none space-y-1.5 text-gray-800 text-[13px]">
                        {data.results.map((result, i) => <li key={i} className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0"/><span>{result}</span></li>)}
                    </ul>
                </div>
            </div>
            <blockquote className="bg-white border border-gray-200 p-4 rounded-md text-center italic text-gray-700 text-sm mt-auto shadow-inner">
              "{data.quote}"
              <footer className="mt-1.5 not-italic text-xs block font-semibold text-gray-600">— {data.author}</footer>
            </blockquote>
        </div>
      );
     case 2: // Modern Sidebar Case Study
      return (
        <div className="h-full font-sans bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden flex flex-col">
            <div className="p-6 flex-grow grid grid-cols-3 gap-6">
                {/* Main Content Area */}
                <div className="col-span-2 space-y-4 flex flex-col">
                    <h3 className="text-xl font-bold text-gray-800 leading-tight">{data.title}</h3>
                    <div>
                      <h4 className="font-semibold mb-1 text-purple-600 text-xs uppercase tracking-wide">Challenge</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{data.challenge}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1 text-purple-600 text-xs uppercase tracking-wide">Solution</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{data.solution}</p>
                    </div>
                    <div className="mt-auto pt-4">
                        <h4 className="font-semibold mb-1.5 text-purple-600 text-xs uppercase tracking-wide">Results</h4>
                        <ul className="list-none space-y-1 text-sm text-gray-700 font-medium">
                          {data.results.map((result, i) =>
                            <li key={i} className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />{result}</li>
                          )}
                        </ul>
                    </div>
                </div>
                {/* Sidebar Area */}
                <aside className="col-span-1 border-l border-gray-100 pl-6 flex flex-col justify-between bg-gray-50/50 py-6 -my-6">
                    {data.logoUrl && data.logoUrl !== '#' && (
                      <img
                        src={data.logoUrl}
                        alt={`${data.author.split('@')[1]?.trim() || 'Company'} Logo`}
                        className="max-h-8 w-auto mb-6 object-contain self-start grayscale opacity-80"
                        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                      />
                    )}
                     {!data.logoUrl || data.logoUrl === '#' && <div className="h-8 mb-6"></div>} {/* Placeholder */}
                    <blockquote className="italic text-gray-700 text-base leading-relaxed relative mt-auto">
                      <span className="absolute -left-4 -top-2 text-4xl text-purple-200 font-bold opacity-70">"</span>
                      "{data.quote}"
                      <footer className="mt-2 not-italic text-sm block font-semibold text-gray-800">— {data.author.split(',')[0]}</footer>
                      <span className="text-xs text-gray-500">{data.author.split(',')[1]}</span>
                    </blockquote>
                </aside>
            </div>
        </div>
      );
    default: return <div>Case Study Example {designId + 1}</div>;
  }
};

// Exporting render function
export const renderSalesDeck = (data: SalesDeckData, designId: number) => {
  switch (designId) {
    case 2: // Modern Dark Mode Slide
      return (
        <div className="aspect-[16/10] border border-gray-700/50 rounded-lg bg-gradient-to-br from-gray-800 via-gray-900 to-black text-white shadow-xl h-full p-6 flex flex-col justify-between items-center text-center font-sans">
            <div className="flex-grow flex flex-col justify-center">
              <blockquote className="text-xl lg:text-2xl font-light italic mb-5 leading-normal text-gray-100 px-4">
                "{data.quote}"
              </blockquote>
              <div className="flex gap-2 text-xs mb-6 flex-wrap justify-center px-4">
                  {data.metrics.map((metric, i) =>
                    <span key={i} className="border border-purple-400/50 px-2.5 py-1 rounded-full text-purple-300 font-medium bg-purple-900/30 backdrop-blur-sm whitespace-nowrap">
                      {metric}
                    </span>
                  )}
              </div>
            </div>
            <div className="text-center w-full pt-4 border-t border-gray-700/60">
              <p className="text-base font-semibold text-gray-200">{data.author}</p>
              <p className="text-xs text-gray-400">{data.title}, {data.company}</p>
            </div>
        </div>
      );
     case 4: // Modern Image Focus Slide
      return (
        <div className="aspect-[16/10] border border-gray-300 rounded-lg shadow-lg h-full overflow-hidden relative font-sans flex flex-col justify-end p-6 group bg-gray-200">
             {data.imageUrl ?
                <img src={data.imageUrl} alt="Background" className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-300 ease-in-out group-hover:scale-105"/>
              : <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-indigo-200 z-0"></div>}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent z-10"></div> {/* Darker gradient for better text contrast */}
            <div className="relative z-20 text-white w-full">
                <blockquote className="text-lg lg:text-xl font-medium italic mb-2.5 leading-tight drop-shadow-sm">
                  "{data.quote}"
                </blockquote>
                <p className="text-base font-semibold drop-shadow-sm">{data.author}</p>
                <p className="text-xs opacity-90 mb-3 drop-shadow-sm">{data.title}, {data.company}</p>
                <div className="flex gap-2 text-xs flex-wrap">
                    {data.metrics.map((metric, i) =>
                      <span key={i} className="bg-white/20 text-white px-2.5 py-1 rounded font-semibold backdrop-blur-sm shadow border border-white/30 whitespace-nowrap">
                        {metric}
                      </span>
                    )}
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