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
    slug: "brand", n: "01", name: "Brand",
    title: "Become recognizable", em: "and understandable.",
    intro: "We define who you are and how you show up — positioning, messaging, and a brand identity people recognize and remember.",
    summary: "Every engagement starts by getting clear before anything is built. We learn your business, audit what you already have, and sharpen your positioning and offer. Then we build the identity system around it: logo, color, typography, visual language, and the voice that ties it all together. Every brand we touch is designed to feel intentional, elevated, and aligned with its business goals — and to stay consistent across every website, campaign, and piece of content that follows.",
    layers: ["01", "02"],
    deliverables: [
      { title: "Discovery & brand audit", text: "A mutual-fit conversation and a review of your existing brand, content, website, and competitors." },
      { title: "Positioning & offer", text: "Sharpen what you sell, who it's for, and why it wins — so every page and campaign says the same thing." },
      { title: "Brand identity system", text: "Logo suite, color, typography, and visual language built to scale across digital and physical touchpoints." },
      { title: "Messaging & voice", text: "Taglines, messaging pillars, and a voice guide so everyone describes the business the same way." },
      { title: "Brand guidelines", text: "A living brand book your team, vendors, and partners can actually use." },
      { title: "Physical brand assets", text: "Business cards, signage, apparel, and merchandise systems — from design through production and fulfillment." },
    ],
    outcomes: ["A brand that's clear, consistent, and memorable", "Positioning every page and campaign plugs into", "Guidelines that keep everyone on-brand", "A foundation built to scale as you grow"],
    leads: ["amir", "mejire", "steven"],
    signs: { title: "The Frankenstein Stack", text: "You've got a logo from a freelancer, a website from an agency, ads from another agency, and a Canva account holding it all together. Nothing matches. Nothing connects." },
    faqs: [0, 1, 6],
    tags: ["Positioning", "Identity", "Messaging", "Guidelines"],
    metaDescription: "Branding from 23creativeStudio: discovery, positioning, brand identity systems, messaging, and guidelines built to scale.",
  },
  {
    slug: "create", n: "02", name: "Create",
    title: "Creative that earns", em: "attention.",
    intro: "We produce the content that earns attention — photo, video, short-form, and campaign creative designed to perform, not just post.",
    summary: "We turn real-world business activity into marketing fuel. Our in-house team handles photography, video production, short-form content, campaign creative, and design — bringing brands to life through motion, storytelling, and performance-driven visuals. Content never exists in a vacuum: every asset is on-brand, tied to a campaign objective, and built to feed your website, ads, and social channels.",
    layers: ["04"],
    deliverables: [
      { title: "Video production", text: "Brand films, product and service videos, and campaign spots produced in-house." },
      { title: "Photography", text: "Real photos of your team, space, work, and products — not stock that looks like everyone else." },
      { title: "Short-form content", text: "Reels, Shorts, and TikToks built for the platforms your buyers actually scroll." },
      { title: "Campaign creative", text: "Ad creative, launch assets, and visual concepts aligned to each campaign's objective and audience." },
      { title: "Social content systems", text: "Monthly content planning and production so your channels never go quiet." },
      { title: "Design & art direction", text: "Graphics, layouts, packaging, and print — directed to stay consistent with your brand." },
    ],
    outcomes: ["A steady engine of on-brand content", "Creative built to perform, not just post", "One look and voice across every channel", "Assets that feed your site, ads, and social"],
    leads: ["mike", "amir", "mejire"],
    signs: { title: "The Invisible Business", text: "Your business is great but nobody can see it. No content engine, no recent photos or video, and channels that go quiet for weeks at a time." },
    faqs: [6, 1],
    tags: ["Video", "Photography", "Short-Form", "Campaign Creative"],
    metaDescription: "Creative and content production from 23creativeStudio: video, photography, short-form content, campaign creative, and design.",
  },
  {
    slug: "launch", n: "03", name: "Launch",
    title: "A digital presence that turns", em: "visitors into revenue.",
    intro: "We design and build the digital presence that turns attention into revenue — fast websites, landing pages, apps, and integrations that actually perform.",
    summary: "Your website is the central hub of the company online. We design and develop it as part of a larger system — tracking ready, conversion paths mapped, and brand consistency baked in — so nothing needs to be rebuilt when you add ads or content. You see progress at every stage and approve before we move forward, and everything launches with analytics confirmed so results are measurable from day one.",
    layers: ["03"],
    deliverables: [
      { title: "Website design & development", text: "Fast, mobile-first, conversion-focused sites designed around the actions that matter to your business." },
      { title: "Landing pages", text: "Campaign and offer pages built to match ads, capture leads, and test quickly." },
      { title: "Apps & funnels", text: "Web applications and multi-step funnels that are conversion-focused and built to scale." },
      { title: "Integrations", text: "We connect systems that don't naturally talk to each other — forms, booking, CRM, ads platforms, and data." },
      { title: "Technical SEO & performance", text: "Core Web Vitals tuning, next-gen images, crawlable architecture, and schema built in from day one." },
      { title: "Launch & QA", text: "Quality assurance across every device, tracking confirmed, and your first performance baseline." },
    ],
    outcomes: ["Finished assets you fully own", "Progress updates at every milestone", "Nothing ships without your sign-off", "Measurable from day one"],
    leads: ["steven", "john"],
    signs: { title: "The Growth Plateau", text: "What got you here won't get you there. Your website was built for the business you used to be, and you've outgrown your DIY setup." },
    faqs: [2, 1],
    tags: ["Websites", "Landing Pages", "Apps", "Integrations"],
    metaDescription: "Website design and development from 23creativeStudio: conversion-focused websites, landing pages, apps, and integrations that launch measurable.",
  },
  {
    slug: "attract", n: "04", name: "Attract",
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
