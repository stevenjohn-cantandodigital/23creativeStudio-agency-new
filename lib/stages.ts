// Detail content for the 8 Growth System stages (one page each at /system/<slug>/).
// Built from the 23creativeStudio.io homepage copy: layers, capabilities, process,
// 23creativeManagement, SEO checklist, pricing, FAQs and team ownership.

export type Stage = {
  slug: string;
  n: string;
  name: string;
  title: string;          // display headline (supports one <em> segment via `em`)
  em: string;
  intro: string;          // lead paragraph
  summary: string;        // longer body paragraph
  layers: string[];       // system layer numbers ("01".."10") this stage covers
  deliverables: { title: string; text: string }[];
  outcomes: string[];
  leads: string[];        // team member ids
  signs: { title: string; text: string }; // "you need this when…"
  faqs: number[];         // indexes into faqs
  tags: string[];
  metaDescription: string;
};

export const stages: Stage[] = [
  {
    slug: "strategy", n: "01", name: "Strategy",
    title: "Get clear before", em: "anything is built.",
    intro: "Every engagement starts with strategy — positioning, offer, and the plan that connects every stage of your growth system.",
    summary: "It begins with a conversation. We learn about your business, audit what you already have, and map where your system has gaps. Together we figure out which pillars you need now and which come later — then build a scope, timeline, and price around your actual situation. Success metrics are defined upfront, so every decision that follows ties back to a measurable business outcome.",
    layers: ["01", "02"],
    deliverables: [
      { title: "Discovery call", text: "A mutual-fit conversation to understand your goals and vision — no pressure, no pitch." },
      { title: "Asset audit", text: "A review of your existing brand, content, website, ads, and tracking. If it's working, we build around it." },
      { title: "Clear offer positioning", text: "Sharpen what you sell, who it's for, and why it wins — so every page and campaign says the same thing." },
      { title: "System gap map", text: "A map of where leads, data, and momentum are leaking between your tools today." },
      { title: "Success metrics", text: "Lead volume, cost per lead, conversion rate, ROAS, and CAC targets agreed before anything ships." },
      { title: "Custom scope & pricing", text: "A phased plan with transparent pricing — start with one or two pillars and expand over time." },
    ],
    outcomes: ["A plan every layer of the system plugs into", "Honest recommendations on what to keep and what to replace", "Metrics defined before money is spent", "A scope, timeline, and price built around your situation"],
    leads: ["steven", "john"],
    signs: { title: "The Frankenstein Stack", text: "You've got a logo from a freelancer, a website from an agency, ads from another agency, and a Canva account holding it all together. Nothing matches. Nothing connects." },
    faqs: [0, 1, 6],
    tags: ["Positioning", "Discovery", "Audit", "Roadmap"],
    metaDescription: "Growth strategy from 23creativeStudio: discovery, asset audit, offer positioning, success metrics, and a custom scope for your connected growth system.",
  },
  {
    slug: "build", n: "02", name: "Build",
    title: "Infrastructure that turns", em: "visitors into revenue.",
    intro: "We build the digital infrastructure that turns visitors into revenue — fast websites, landing pages, apps, and integrations that actually perform.",
    summary: "Your website is the central hub of the company online. Whether it's a brand identity, a website, or a full marketing system, you see progress at every stage — you review, give feedback, and approve before we move forward. Every build is designed as part of a larger system, with tracking ready, conversion paths mapped, and brand consistency baked in, so nothing needs to be rebuilt when you add ads or content.",
    layers: ["02", "03"],
    deliverables: [
      { title: "Conversion-focused websites", text: "Fast, mobile-first sites engineered around the actions that matter to your business." },
      { title: "Landing pages", text: "Campaign and offer pages built to match ads, capture leads, and test quickly." },
      { title: "Apps & funnels", text: "Web applications and multi-step funnels that are conversion-focused and built to scale." },
      { title: "Integrations", text: "We connect systems that don't naturally talk to each other — forms, CRM, ads platforms, and data pipelines." },
      { title: "Brand identity systems", text: "Logo, colors, typography, and visual language that stay consistent everywhere." },
      { title: "Performance & technical SEO", text: "Core Web Vitals tuning, next-gen images, crawlable architecture, and schema built in from day one." },
    ],
    outcomes: ["Finished assets you fully own", "Progress updates at every milestone", "Nothing ships without your sign-off", "Built to plug into the full system as you grow"],
    leads: ["steven", "amir"],
    signs: { title: "The Growth Plateau", text: "What got you here won't get you there. You've outgrown your DIY setup and need a professional system that scales." },
    faqs: [2, 1],
    tags: ["Websites", "Landing Pages", "Apps", "Integrations"],
    metaDescription: "Website design and development from 23creativeStudio: conversion-focused websites, landing pages, apps, and integrations built to plug into a connected growth system.",
  },
  {
    slug: "attract", n: "03", name: "Attract",
    title: "Get found by the people", em: "who need you.",
    intro: "We put you in front of buyers who are already looking for what you sell — through search, paid ads, and local channels that drive qualified traffic.",
    summary: "SEO is built into the system, not bolted on. We build search visibility into the foundation of every site — structure, speed, and content that ranks — and pair it with paid campaigns on the channels that make sense for your business and audience. Google Ads (Search, Display, YouTube), Meta Ads (Facebook, Instagram), LinkedIn Ads for B2B, and local search all feed the same tracking, so you can see which traffic actually becomes revenue.",
    layers: ["05"],
    deliverables: [
      { title: "SEO foundations", text: "Search Console, Bing Webmaster Tools, GA4 key events, XML sitemap, and robots.txt configured correctly." },
      { title: "Keyword strategy", text: "Primary keywords per page, search intent mapping, competitive SERP analysis, and opportunity scoring." },
      { title: "On-page SEO", text: "Short URLs, titles and meta descriptions engineered to click, intentional internal links, and schema markup." },
      { title: "Paid search & social", text: "Google, Meta, and LinkedIn campaigns built around qualified demand — not vanity reach." },
      { title: "Local visibility", text: "Google Business Profile alignment and NAP consistency across directories." },
      { title: "Authority & off-page", text: "Reclaimed links, competitor link-gap analysis, earned mentions, and selective placements." },
    ],
    outcomes: ["Qualified traffic from search, ads, and local", "Every channel tracked to leads and revenue", "A free visibility + performance audit to start", "Budget focused on channels that perform"],
    leads: ["john", "steven"],
    signs: { title: "The Invisible Business", text: "Your business is great but nobody can find you. No SEO presence, no ad campaigns, no content engine. You need the full system built from scratch." },
    faqs: [8, 9],
    tags: ["SEO", "Google Ads", "Meta Ads", "Local Search"],
    metaDescription: "SEO and paid advertising from 23creativeStudio: search visibility, Google, Meta, and LinkedIn ads, and local channels that drive qualified traffic.",
  },
  {
    slug: "engage", n: "04", name: "Engage",
    title: "Content that earns trust and", em: "stays top-of-mind.",
    intro: "We create content and communication systems that earn trust and keep your brand top-of-mind until prospects are ready to become customers.",
    summary: "We turn real-world business activity into marketing fuel. Our team handles video production, short-form content, campaign creative, and visual storytelling — assets designed to perform, not just post. Content doesn't exist in a vacuum: it supports the larger marketing system, stays consistent with your brand voice, and is tied directly to campaign objectives.",
    layers: ["02", "04"],
    deliverables: [
      { title: "Video production", text: "Brand films, product and service videos, and campaign spots produced in-house." },
      { title: "Short-form content", text: "Reels, Shorts, and TikToks built for the platforms your buyers actually scroll." },
      { title: "Campaign creative", text: "Ad creative and visual assets aligned to each campaign's objective and audience." },
      { title: "Photography", text: "Real photos of your team, work, and products — not stock that looks like everyone else." },
      { title: "Brand storytelling", text: "Messaging and visual direction that make you recognizable and understandable." },
      { title: "Content that converts", text: "Articles and pages that solve the reader's problem first, with clear headings and strong CTAs." },
    ],
    outcomes: ["A steady engine of on-brand content", "Creative built to perform, not just post", "One voice across every channel", "Assets that feed ads, site, and social"],
    leads: ["mike", "amir", "mejire"],
    signs: { title: "The Frankenstein Stack", text: "Nothing matches. Nothing connects. Your brand looks different on every channel because a different vendor made each piece." },
    faqs: [6, 1],
    tags: ["Video", "Short-Form", "Campaign Creative", "Storytelling"],
    metaDescription: "Content and creative production from 23creativeStudio: video, short-form content, campaign creative, and brand storytelling that earns trust.",
  },
  {
    slug: "convert", n: "05", name: "Convert",
    title: "Turn traffic into", em: "real opportunity.",
    intro: "Getting traffic is only half the job. We build the conversion paths, lead capture, and offers that turn visitors into qualified leads.",
    summary: "Something between your ads and your website is usually broken. We fix the leaks: landing pages that match the ad, offers positioned clearly, forms and calls-to-action placed intentionally, and advanced conversion tracking so we know exactly which page, campaign, and message produced each lead. Then we keep testing — a better landing page improves ad performance, and better ads drive more qualified traffic.",
    layers: ["06"],
    deliverables: [
      { title: "Conversion paths", text: "Clear journeys from first click to inquiry, mapped for every key audience and offer." },
      { title: "Lead capture", text: "Forms, calls, chat, and booking flows that capture every opportunity and route it instantly." },
      { title: "Landing page optimization", text: "Message-match with ads, scannable layouts, and strong CTAs." },
      { title: "A/B testing", text: "Structured experiments on headlines, offers, and layouts — decisions made on data." },
      { title: "Advanced conversion tracking", text: "Every form fill, call, and booking attributed to its source and campaign." },
      { title: "Offer positioning", text: "Sharpen what you're asking visitors to do and why it's worth doing now." },
    ],
    outcomes: ["More leads from the traffic you already have", "Lower cost per lead", "Every conversion tied to its source", "Continuous testing, not one-and-done"],
    leads: ["steven", "john"],
    signs: { title: "The Leaky Funnel", text: "You're getting traffic but not converting. Visitors land, browse, and leave. Something between your ads and your website is broken." },
    faqs: [3, 5],
    tags: ["Lead Capture", "CRO", "Landing Pages", "A/B Testing"],
    metaDescription: "Conversion rate optimization from 23creativeStudio: conversion paths, lead capture, landing pages, A/B testing, and advanced tracking.",
  },
  {
    slug: "automate", n: "06", name: "Automate",
    title: "No lead falls", em: "through the cracks.",
    intro: "We set up systems that follow up, nurture, and close deals automatically — so no lead falls through the cracks and your sales process runs 24/7.",
    summary: "When a lead enters the system, 23creativeManagement instantly routes, notifies, tracks, and manages the opportunity through the sales pipeline. Instead of relying on inboxes, spreadsheets, or manual follow-ups, your team operates with a centralized system that captures every opportunity and keeps everyone aligned. Lead generation alone is not enough — growth requires the infrastructure that captures, manages, and converts every opportunity.",
    layers: ["07", "08"],
    deliverables: [
      { title: "Instant SMS lead notifications", text: "The right person knows about a new lead in seconds, not hours." },
      { title: "Lead routing & team assignment", text: "Leads go to the right person automatically based on service, location, or source." },
      { title: "Automated follow-ups", text: "Email and text sequences that nurture leads until they're ready to buy." },
      { title: "Pipeline tracking", text: "Every opportunity moves through clear stages — qualified, proposal sent, closed won." },
      { title: "Lead source attribution", text: "Know which campaign, page, and channel produced every deal." },
      { title: "Owner dashboards", text: "Revenue visibility for owners without logging into five different tools." },
    ],
    outcomes: ["Faster lead response", "Consistent follow-up on every opportunity", "A pipeline the whole team can see", "Sales process that runs 24/7"],
    leads: ["john", "steven"],
    signs: { title: "The Frankenstein Stack", text: "Leads land in an inbox, get copied to a spreadsheet, and live on sticky notes. Follow-up depends on who remembers." },
    faqs: [10, 6],
    tags: ["23creativeManagement", "CRM", "Lead Routing", "Follow-Up"],
    metaDescription: "CRM and marketing automation from 23creativeStudio: 23creativeManagement lead routing, instant notifications, automated follow-ups, and pipeline tracking.",
  },
  {
    slug: "measure", n: "07", name: "Measure",
    title: "End guesswork with", em: "real data.",
    intro: "If we can't track it, we question why we're doing it. We build the tracking, attribution, and dashboards that show exactly what's working.",
    summary: "You see the complete picture in one place — not five different reports from five different logins that you piece together yourself. Analytics and tracking are confirmed at launch so results are measurable from day one, and you get clear reports in plain English: what happened, why it matters, and what's next. Monthly deep-dives connect effort to outcome, with ROI tied to specific deliverables.",
    layers: ["09"],
    deliverables: [
      { title: "Tracking implementation", text: "GA4, key events, conversion tracking, and call tracking set up and validated." },
      { title: "Attribution", text: "Lead and revenue attribution across search, ads, social, and direct." },
      { title: "Analytics & reporting dashboard", text: "One dashboard with the numbers that matter — no jargon." },
      { title: "Monthly performance summaries", text: "Impressions, clicks, CTR, conversions, cost per acquisition, ROAS, and what we're testing next." },
      { title: "Performance baseline", text: "A day-one baseline so every improvement is measurable." },
      { title: "Recommendations", text: "Data-driven refinements and next-month action plans tied to your goals." },
    ],
    outcomes: ["One dashboard, full visibility", "Reports in plain English", "ROI tied to specific deliverables", "Spend moved to what works"],
    leads: ["john"],
    signs: { title: "The Data Desert", text: "You're spending money but can't prove it's working. No attribution, no conversion tracking, no dashboard. You don't need more marketing — you need a system that measures." },
    faqs: [3, 4, 5],
    tags: ["Analytics", "Attribution", "Dashboards", "Reporting"],
    metaDescription: "Marketing analytics from 23creativeStudio: tracking, attribution, dashboards, and plain-English reporting that tie marketing to revenue.",
  },
  {
    slug: "scale", n: "08", name: "Scale",
    title: "Make growth sustainable", em: "and compounding.",
    intro: "As your business grows, your brand, website, and marketing grow with it. We expand what's working and keep every layer aligned.",
    summary: "The goal is not one campaign — the goal is a system that keeps compounding. Improvements in one area lift everything else, and better tracking tells you where to invest next. Scale is a long-term partnership: quarterly strategy check-ins, new opportunities identified, retention and reputation programs, and the ongoing digital infrastructure — hosting, security, maintenance, and backups — managed behind the scenes.",
    layers: ["10"],
    deliverables: [
      { title: "Quarterly strategy check-ins", text: "Adapt strategy as the business changes and identify new opportunities." },
      { title: "Performance ads management", text: "Ongoing optimization across every channel that's earning its budget." },
      { title: "Retention & reputation", text: "Review generation, reputation management, and programs that bring customers back." },
      { title: "Ongoing digital infrastructure", text: "Domains, hosting, maintenance, security, uptime monitoring, and daily backups." },
      { title: "Monthly strategy & optimization", text: "Systematic improvement across all channels, every month." },
      { title: "Priority support", text: "Direct access to the builders — no account managers, no telephone game." },
    ],
    outcomes: ["Compounding returns across the system", "Scaling what's already working", "Infrastructure that's secure, fast, and up to date", "Long-term partnership, not a one-off project"],
    leads: ["mejire", "john", "steven"],
    signs: { title: "The Growth Plateau", text: "What got you here won't get you there. You've outgrown your DIY setup and need a professional system that scales." },
    faqs: [7, 10],
    tags: ["Scale Tier", "Retention", "Reputation", "Infrastructure"],
    metaDescription: "Scale with 23creativeStudio: long-term growth partnership with ongoing optimization, retention, reputation, and managed digital infrastructure.",
  },
];
