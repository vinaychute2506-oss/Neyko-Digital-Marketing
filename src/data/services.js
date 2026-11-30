/**
 * Official NEYKO Capability Architecture (Source: NEYKO Business Portfolio 2026, pp. 4–12, 25–32).
 * Structure: Four Primary Client-Facing Capabilities + Six Complementary Disciplines + Five-Stage Method.
 */

export const services = [
  {
    id: "growth-performance",
    num: "01",
    title: "Growth & Performance",
    headline: "Make every media dollar work harder.",
    shortDesc: "Paid media strategy, campaign management, lead generation and e-commerce acquisition — supported by conversion tracking and optimisation around clear business goals.",
    description: "We build paid media programmes around the business objective — not around a platform checklist. From account architecture and offer strategy to creative testing and conversion optimisation, every decision has a job to do.",
    subServices: [
      "Meta Ads (Ad Manager, Business Suite, CRO & creative execution)",
      "Google Ads (Search, Shopping, Performance Max, Display, Video & Demand Gen)",
      "LinkedIn campaigns & B2B lead generation",
      "Account, tracking & funnel readiness audits",
      "Audience, keyword & competitor positioning strategy",
      "Offers, unit economics, media planning & budget forecasting",
      "Creative briefs, ad copy, asset & search-term optimization",
      "Daily / weekly / monthly performance monitoring & planned vs. achieved reporting"
    ],
    frameworkTitle: "The Performance Loop",
    frameworkSubtitle: "One continuous loop: find the friction, focus the spend and learn from the signal.",
    frameworkSteps: [
      { step: "01", label: "Diagnose", desc: "Account audits, competitor mapping and funnel friction analysis before spending budget." },
      { step: "02", label: "Plan", desc: "Audience architecture, creative angles, offers & commercial economics." },
      { step: "03", label: "Activate", desc: "Structured campaign builds across Meta, Google & LinkedIn with QA and tracking." },
      { step: "04", label: "Optimise", desc: "Read creative signals, shift resources and refine what improves the outcome." }
    ],
    connectedDisciplines: ["Digital Marketing", "Automation"],
    channels: [
      {
        id: "meta-ads",
        tag: "META ADS // 01–03",
        title: "Meta Ads",
        headline: "Full-funnel Meta advertising from setup to reporting.",
        summary: "Structured five-step execution across Ad Manager, Business Suite, conversion tracking, brand and competitor research, creative SOPs, budget forecasting and planned vs. achieved reporting.",
        fiveStepProcess: [
          { step: "01", label: "Initial setup & access" },
          { step: "02", label: "Strategy development" },
          { step: "03", label: "Campaign launch" },
          { step: "04", label: "Performance monitoring" },
          { step: "05", label: "Optimization & reporting" }
        ],
        stages: [
          {
            id: "meta-setup",
            num: "01",
            title: "Setup & Workflow",
            cards: [
              {
                num: "01",
                title: "Access requirements",
                items: [
                  { heading: "Meta", detail: "Ad Manager and Business Suite" },
                  { heading: "Website", detail: "Content management and analytics integration" },
                  { heading: "Third-party apps", detail: "Tool setup and data sharing" }
                ]
              },
              {
                num: "02",
                title: "Website conversion rate optimization",
                items: [
                  { heading: "Identify technical requirements", detail: "Determine tracking needs." },
                  { heading: "Ensure technical aspects", detail: "Verify technical components." },
                  { heading: "Measure marketing effectiveness", detail: "Assess marketing impact." },
                  { heading: "Gain conversion insights", detail: "Analyze conversion rates." },
                  { heading: "Improve decision-making", detail: "Use insights for business decisions." },
                  { heading: "Enhance marketing strategies", detail: "Refine strategies using data." }
                ]
              }
            ]
          },
          {
            id: "meta-strategy",
            num: "02",
            title: "Research & Strategy",
            cards: [
              {
                num: "01",
                title: "Brand & market research",
                items: [
                  { heading: "Brand research", detail: "Past strategies, brand perception and brand value" },
                  { heading: "Competitor research", detail: "Hero products, pricing, strengths and weaknesses" }
                ]
              },
              {
                num: "02",
                title: "Competitor positioning",
                items: [
                  { heading: "High market impact", detail: "Affordable bestsellers (low price) / premium flagships (high price)" },
                  { heading: "Low market impact", detail: "Budget options (low price) / overpriced niche (high price)" }
                ]
              },
              {
                num: "03",
                title: "Audience strategy",
                items: [
                  { heading: "Segmentation", detail: "Demographics, psychographics, behavior and preferences" },
                  { heading: "Targeting decisions", detail: "Audience inclusions, exclusions and cohort sheet" }
                ]
              },
              {
                num: "04",
                title: "Offers & unit economics",
                items: [
                  { heading: "Profitability", detail: "Profit margins, cost and discount analysis" },
                  { heading: "Offer development", detail: "Discounts, bundles (AOV), subscriptions and limited-time promotions" }
                ]
              }
            ]
          },
          {
            id: "meta-execution",
            num: "03",
            title: "Execution & Reporting",
            cards: [
              {
                num: "01",
                title: "Creative brief",
                items: [
                  { heading: "Creative analysis & SOP", detail: "Understand past brand strategies and identify hero products." },
                  { heading: "Ad copy development", detail: "Craft compelling, persuasive messages." },
                  { heading: "Photoshoot execution", detail: "Capture high-quality, appealing visuals." },
                  { heading: "Quality score improvement", detail: "Optimize content for platform standards." }
                ]
              },
              {
                num: "02",
                title: "Budget & forecasting",
                items: [
                  { heading: "Strategy development", detail: "Translate strategy into campaign and media priorities." },
                  { heading: "Media planning", detail: "Create the media plan after strategy is set." },
                  { heading: "Budget division", detail: "Allocate budgets across platforms." },
                  { heading: "Budget forecasting", detail: "Plan spend and anticipated outcomes." }
                ]
              },
              {
                num: "03",
                title: "Reporting & tracking",
                items: [
                  { heading: "Daily / weekly / monthly", detail: "Monitor daily metrics, weekly trends and monthly performance." },
                  { heading: "Product reports", detail: "Insights by product category." },
                  { heading: "Campaign reports", detail: "Detailed campaign performance." },
                  { heading: "Planned vs. achieved", detail: "Compare targets with actual results." }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "google-ads",
        tag: "GOOGLE ADS // 04–06",
        title: "Google Ads",
        headline: "High-intent Google Ads built around search demand and tracking.",
        summary: "Five-step delivery covering Google Ads, GA4 / GTM and Merchant Center setup, Keyword Planner and intent research, Search, Shopping and Performance Max execution, ongoing optimization and KPI reporting.",
        fiveStepProcess: [
          { step: "01", label: "Account & tracking" },
          { step: "02", label: "Research & strategy" },
          { step: "03", label: "Campaign build & launch" },
          { step: "04", label: "Performance monitoring" },
          { step: "05", label: "Optimization & reporting" }
        ],
        stages: [
          {
            id: "google-setup",
            num: "01",
            title: "Setup & Workflow",
            cards: [
              {
                num: "01",
                title: "Account access",
                items: [
                  { heading: "Google Ads", detail: "Account access, billing and permissions." },
                  { heading: "Analytics & website", detail: "GA4, Google tag / GTM and landing pages." },
                  { heading: "Merchant Center", detail: "Product feed and access, where applicable." }
                ]
              },
              {
                num: "02",
                title: "Conversion tracking",
                items: [
                  { heading: "Business objectives", detail: "Define sales, leads, calls or other goals." },
                  { heading: "Measurement setup", detail: "Configure conversion actions and values." },
                  { heading: "Validation", detail: "Test tracking before launch." }
                ]
              },
              {
                num: "03",
                title: "Website readiness",
                items: [
                  { heading: "Landing pages", detail: "Match ad intent, offer and call to action." },
                  { heading: "User experience", detail: "Check mobile experience and page speed." },
                  { heading: "Conversion paths", detail: "Verify forms, checkout and enquiry flows." }
                ]
              }
            ]
          },
          {
            id: "google-strategy",
            num: "02",
            title: "Research & Strategy",
            cards: [
              {
                num: "01",
                title: "Keyword & demand research",
                items: [
                  { heading: "Keyword Planner", detail: "Estimate search demand, costs and relevant search terms." },
                  { heading: "Search intent", detail: "Group keywords by intent; plan match types and negative keywords." }
                ]
              },
              {
                num: "02",
                title: "Competitor & audience research",
                items: [
                  { heading: "Competitor analysis", detail: "Review search visibility, offers, positioning and landing pages." },
                  { heading: "Targeting strategy", detail: "Define locations, audience segments and relevant signals." }
                ]
              },
              {
                num: "03",
                title: "Campaign mix",
                items: [
                  { heading: "Search & Shopping", detail: "Capture active demand through text ads and product listings." },
                  { heading: "Performance Max / Display / Video / Demand Gen", detail: "Select formats and channels according to business objectives." }
                ]
              },
              {
                num: "04",
                title: "Offers & media planning",
                items: [
                  { heading: "Offer and economics", detail: "Assess pricing, margin, AOV and target acquisition costs." },
                  { heading: "Budget and bidding", detail: "Set allocation and conversion goals; forecast using assumptions." }
                ]
              }
            ]
          },
          {
            id: "google-execution",
            num: "03",
            title: "Execution & Reporting",
            cards: [
              {
                num: "01",
                title: "Campaign execution",
                items: [
                  { heading: "Campaign structure", detail: "Organize campaigns, ad groups or asset groups." },
                  { heading: "Ad creative & assets", detail: "Develop headlines, descriptions, visuals and relevant assets." },
                  { heading: "Product feed", detail: "Validate Merchant Center data for Shopping / retail campaigns." },
                  { heading: "Launch checks", detail: "Review goals, tracking, targeting, budgets and policy status." }
                ]
              },
              {
                num: "02",
                title: "Ongoing optimization",
                items: [
                  { heading: "Search term review", detail: "Refine keywords and exclude irrelevant searches." },
                  { heading: "Bid & budget management", detail: "Adjust spend and bidding against conversion goals." },
                  { heading: "Creative testing", detail: "Review ad and asset performance; test landing pages." },
                  { heading: "Performance refinement", detail: "Shift spend toward stronger results when supported by data." }
                ]
              },
              {
                num: "03",
                title: "Reporting & tracking",
                items: [
                  { heading: "Daily / weekly / monthly", detail: "Track delivery, trends and monthly outcomes." },
                  { heading: "Core performance metrics", detail: "Clicks, CTR, CPC, conversions, CPA and ROAS as applicable." },
                  { heading: "Campaign & product reports", detail: "Review results by campaign, query or product where available." },
                  { heading: "Planned vs. achieved", detail: "Compare actual outcomes against budget and KPI targets." }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "brand-social",
    num: "02",
    title: "Brand & Social",
    headline: "Turn brand priorities into content that works.",
    shortDesc: "Positioning & messaging, social media management, editorial calendars and platform presence built for consistency.",
    description: "Not just more posts. A recognisable voice, structured editorial calendars and cohesive creative formats that strengthen organic engagement and support paid campaigns.",
    subServices: [
      "Positioning & messaging strategy",
      "Social media management & publishing",
      "Editorial calendars & brand consistency",
      "Platform presence across core channels",
      "Content pillars, audience & channel roles",
      "Reels, statics, carousels and campaign assets"
    ],
    frameworkTitle: "Brand & Social Architecture",
    frameworkSubtitle: "Consistent content & campaign operations designed to attract, connect and convert.",
    frameworkSteps: [
      { step: "01", label: "Strategy", desc: "Content pillars, positioning, audience nuance and clear channel roles." },
      { step: "02", label: "Management", desc: "Editorial calendars, steady publishing and unmistakable brand consistency." },
      { step: "03", label: "Creative", desc: "Platform-native reels, statics, carousels and cohesive campaign assets." }
    ],
    connectedDisciplines: ["Social Growth", "Content Creation"]
  },
  {
    id: "content-production",
    num: "03",
    title: "Content Production",
    headline: "Make something worth watching.",
    shortDesc: "Photography, short-form video, campaign films, product visuals and creative development built for the customer journey.",
    description: "Content needs more than polish. It needs an idea, a reason to care and a natural place in the customer journey. When the idea becomes the asset, creative output supports both storytelling and conversion.",
    subServices: [
      "Photography & product visuals",
      "Art direction & visual design",
      "Short-form video & social-first reels",
      "Campaign films (ideas, shot plans & edit direction)",
      "Creative development & concepting",
      "Multi-format campaign assets"
    ],
    frameworkTitle: "The Creative Engine",
    frameworkSubtitle: "The idea becomes the asset—built for attention, recall and campaign utility.",
    frameworkSteps: [
      { step: "01", label: "Campaign Films", desc: "Strong creative ideas, structured shot plans and disciplined edit direction." },
      { step: "02", label: "Product Visuals", desc: "Intentional photography, editorial art direction and clean product framing." },
      { step: "03", label: "Social-First Reels", desc: "Stories paced natively for modern feeds, attention and brand recall." }
    ],
    connectedDisciplines: ["Content Creation", "AI Development"]
  },
  {
    id: "digital-data",
    num: "04",
    title: "Digital & Data",
    headline: "Make the experience measurable.",
    shortDesc: "Website development, Shopify support, conversion-focused landing pages, Meta Pixel, Google Tag Manager and reporting — turning user behaviour into better business decisions.",
    description: "A site is not just a destination—it is part of the pitch, product experience and path to purchase. We pair clean web & Shopify execution with reliable tracking so every decision works from one clear view of user behaviour.",
    subServices: [
      "Website development & ongoing support",
      "Shopify storefront support & customisation",
      "Conversion-focused landing pages",
      "UX & conversion rate optimisation (CRO)",
      "Meta Pixel & Google Tag Manager setup",
      "Analytics integrations & tracking QA",
      "Event, funnel & campaign dashboards",
      "Testing, insights & next-step priorities"
    ],
    frameworkTitle: "Experience, Instrumentation & Intelligence",
    frameworkSubtitle: "One clearer view of what users do, where they drop off and what to improve next.",
    frameworkSteps: [
      { step: "01", label: "Experience", desc: "Website & Shopify support, dedicated landing pages and UX & CRO improvements." },
      { step: "02", label: "Instrumentation", desc: "Meta Pixel, Google Tag Manager and verified analytics integrations." },
      { step: "03", label: "Intelligence", desc: "Event & funnel reporting, campaign dashboards, testing and contextual insights." }
    ],
    connectedDisciplines: ["Tech Development", "AI Development", "Automation"]
  }
];

export const disciplines = [
  {
    num: "01",
    title: "AI Development",
    desc: "Practical assistants, AI-powered ideation tools and creative workflows.",
    supportsCapability: "Digital & Data / Content Production",
    href: "/ai-solutions"
  },
  {
    num: "02",
    title: "Tech Development",
    desc: "Websites, Shopify stores, landing pages and custom digital experiences.",
    supportsCapability: "Digital & Data",
    href: "/services/digital-data"
  },
  {
    num: "03",
    title: "Digital Marketing",
    desc: "Paid media strategy, campaign execution and conversion systems.",
    supportsCapability: "Growth & Performance",
    href: "/services/growth-performance"
  },
  {
    num: "04",
    title: "Content Creation",
    desc: "Campaign visuals, short-form film, photography and storytelling.",
    supportsCapability: "Content Production",
    href: "/services/content-production"
  },
  {
    num: "05",
    title: "Social Growth",
    desc: "Editorial strategy, consistent presence and community connection.",
    supportsCapability: "Brand & Social",
    href: "/services/brand-social"
  },
  {
    num: "06",
    title: "Automation",
    desc: "Repeatable workflows, tool integrations and fewer manual handoffs.",
    supportsCapability: "Digital & Data / Growth",
    href: "/ai-solutions"
  }
];

export const neykoMethod = [
  {
    num: "01",
    phase: "DISCOVER",
    title: "Brand, Customer & Opportunity",
    desc: "Understand the brand, customer and opportunity through brand audits, competitor mapping, audience insights and offers."
  },
  {
    num: "02",
    phase: "DESIGN",
    title: "Tangible Direction",
    desc: "Make the strategy and creative direction tangible across positioning, visual style, campaign structure and experience UX."
  },
  {
    num: "03",
    phase: "BUILD",
    title: "Assets & Foundations",
    desc: "Produce campaign visuals, reels, landing pages, websites, storefront journeys and reliable tracking instrumentation."
  },
  {
    num: "04",
    phase: "LAUNCH",
    title: "Live With Tracking",
    desc: "Get the work live across paid and organic channels with Meta Pixel, Google Tag Manager and conversion events verified."
  },
  {
    num: "05",
    phase: "IMPROVE",
    title: "Signals & Next Moves",
    desc: "Learn from real signals—reach, engagement, leads, conversion and efficiency—to refine the next iteration."
  }
];
