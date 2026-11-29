/**
 * Deterministic planning framework preview generator (Source: NEYKO Business Portfolio 2026).
 * Strictly an illustrative blueprint preview aligned to NEYKO's Four Capabilities and Five-Stage Method.
 * Generates zero fabricated reach numbers, spend amounts, or performance promises.
 */
export async function submitStrategyRequest(formData) {
  const { business, focus, context } = formData;

  await new Promise((resolve) => setTimeout(resolve, 650));

  const cleanCategory = (business || "Consumer Brand").trim();
  const cleanFocus = (focus || "Growth & Performance").trim();
  const cleanContext = (context || "Multi-Channel Growth").trim();

  const capabilityBlueprints = {
    "Growth & Performance": {
      capabilityName: "01 // Growth & Performance",
      summary: "Structured paid media built around audience architecture, offer economics and ongoing creative iteration.",
      channels: "Meta, Google and LinkedIn campaigns paired with account & funnel audits and budget pacing.",
      contentMix: "Creative test matrix aligned to discovery hooks, offer clarity and landing-page relevance.",
      measurementFocus: "Meta Pixel, Google Tag Manager, lead quality tracking and next-iteration priorities."
    },
    "Brand & Social": {
      capabilityName: "02 // Brand & Social",
      summary: "Consistent platform-native storytelling connecting positioning, editorial calendars and social presence.",
      channels: "Platform-specific role mapping designed across Attract, Connect and Convert stages.",
      contentMix: "Balanced rhythm of reels, statics, carousels and campaign brand assets.",
      measurementFocus: "Reach, audience resonance, consistency across touchpoints and next-sprint themes."
    },
    "Content Production": {
      capabilityName: "03 // Content Production",
      summary: "Campaign films, photography and social-first reels where the underlying idea drives every deliverable.",
      channels: "Paid and organic placements fed by modular cutdowns, still photography and art direction.",
      contentMix: "Product visuals, structured shot plans, short-form reels and campaign storytelling.",
      measurementFocus: "Thumb-stop attention signals, creative endurance and asset alignment to commercial goals."
    },
    "Digital & Data": {
      capabilityName: "04 // Digital & Data",
      summary: "Connected web/Shopify destinations backed by conversion rate optimisation and verified instrumentation.",
      channels: "Websites, Shopify stores, focused campaign landing pages and GTM/Pixel integrations.",
      contentMix: "Product-first storefront UX paired with clearer conversion paths and testing notes.",
      measurementFocus: "The Right Signals, The Right Cadence and The Right Context in unified reporting."
    }
  };

  const template = capabilityBlueprints[cleanFocus] || capabilityBlueprints["Growth & Performance"];

  return {
    success: true,
    data: {
      planTitle: `${cleanCategory} — ${template.capabilityName}`,
      contextLabel: cleanContext,
      capabilitySummary: template.summary,
      channelArchitecture: template.channels,
      contentApproach: template.contentMix,
      methodSequence: [
        "01 Discover: Brand audit, competitor mapping & audience insights",
        "02 Design: Position the creative direction & offer structure",
        "03 Build: Produce campaign assets, landing journeys & GTM/Pixel tracking",
        "04 Launch: Activate campaigns with verified conversion events",
        "05 Improve: Review signals with context and plan the next iteration"
      ],
      measurementFocus: template.measurementFocus,
      isIllustrativePreview: true
    }
  };
}
