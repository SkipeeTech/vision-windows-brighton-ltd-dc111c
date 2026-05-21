import { resolveSectionLayout } from "../layout/resolve-section-layout";

const SECTION_IDS = [
  "hero",
  "about",
  "services",
  "guidedFlow",
  "testimonials",
  "accreditations",
  "sliderImages",
  "sliderTestimonials",
  "contact",
  "team",
  "location",
  "generic",
  "projects",
  "footer",
] as const;

/** Horizontal inset comes from SectionContainer inner tokens, not runtime CSS. */
const INNER_CONTAINER_X_SECTIONS = new Set<string>([
  "hero",
  "about",
  "services",
  "contact",
  "guidedFlow",
  "footer",
]);

const DEBUG_SECTION_IDS = new Set(["guidedFlow", "testimonials"]);

/**
 * Descendant selector — sections may sit inside DeferredMount wrappers, not as #PAGE direct children.
 */
function selectorForSectionId(sectionId: string): string {
  return `#PAGE [id="${sectionId}"]`;
}

function collectLayoutSectionIds(siteData: any): string[] {
  const ids = new Set<string>([...SECTION_IDS]);

  for (const section of siteData?.genericSections ?? []) {
    if (section?.id && typeof section.id === "string") {
      ids.add(section.id);
    }
  }

  for (const page of siteData?.pages ?? []) {
    for (const section of page?.genericSections ?? []) {
      if (section?.id && typeof section.id === "string") {
        ids.add(section.id);
      }
    }
  }

  return Array.from(ids);
}

function buildRulesForSection(sectionId: string, siteData: any) {
  const tokens = resolveSectionLayout(sectionId, siteData);
  const outerSelector = selectorForSectionId(sectionId);
  const applyOuterX = !INNER_CONTAINER_X_SECTIONS.has(sectionId);

  const padYBase = Math.round(tokens.sectionPaddingYDesktopPx * 0.75);
  const padYMd = Math.round(tokens.sectionPaddingYDesktopPx);
  const gapYBase = Math.round(tokens.sectionGapYDesktopPx * 0.6);
  const gapYMd = Math.round(tokens.sectionGapYDesktopPx * 0.8);
  const gapYLg = Math.round(tokens.sectionGapYDesktopPx);
  const xBase = Math.round(tokens.containerPaddingXDesktopPx * 0.2);
  const xSm = Math.round(tokens.containerPaddingXDesktopPx * 0.3);
  const xMd = Math.round(tokens.containerPaddingXDesktopPx * 0.5);
  const xLg = Math.round(tokens.containerPaddingXDesktopPx);

  const outerXBase = applyOuterX
    ? `padding-left:${xBase}px !important;padding-right:${xBase}px !important;`
    : "";
  const outerXSm = applyOuterX
    ? `${outerSelector}{padding-left:${xSm}px !important;padding-right:${xSm}px !important;}`
    : "";
  const outerXMd = applyOuterX
    ? `padding-left:${xMd}px !important;padding-right:${xMd}px !important;`
    : "";
  const outerXLg = applyOuterX
    ? `${outerSelector}{padding-left:${xLg}px !important;padding-right:${xLg}px !important;}`
    : "";

  // Footer: accent bar is first child of #footer — pad the inner content below it, not the outer shell.
  if (sectionId === "footer") {
    const footerInner = `${outerSelector} [data-skipee-section-inner="true"]`;
    return {
      base: `${outerSelector}{margin-bottom:${gapYBase}px !important;}${footerInner}{padding-top:${padYBase}px !important;padding-bottom:${padYBase}px !important;}`,
      sm: "",
      md: `${outerSelector}{margin-bottom:${gapYMd}px !important;}${footerInner}{padding-top:${padYMd}px !important;padding-bottom:${padYMd}px !important;}`,
      lg: `${outerSelector}{margin-bottom:${gapYLg}px !important;}`,
    };
  }

  const navHeroGap = "var(--sk-nav-hero-gap, 2rem)";
  const heroPadTopBase =
    sectionId === "hero" ? `calc(${padYBase}px + ${navHeroGap})` : `${padYBase}px`;
  const heroPadTopMd =
    sectionId === "hero" ? `calc(${padYMd}px + ${navHeroGap})` : `${padYMd}px`;

  const rules = {
    base: `${outerSelector}{margin-bottom:${gapYBase}px !important;padding-top:${heroPadTopBase} !important;padding-bottom:${padYBase}px !important;${outerXBase}}`,
    sm: outerXSm,
    md: `${outerSelector}{margin-bottom:${gapYMd}px !important;padding-top:${heroPadTopMd} !important;padding-bottom:${padYMd}px !important;${outerXMd}}`,
    lg: `${outerSelector}{margin-bottom:${gapYLg}px !important;}${outerXLg}`,
  };

  if (
    typeof process !== "undefined" &&
    process.env.NODE_ENV === "development" &&
    DEBUG_SECTION_IDS.has(sectionId)
  ) {
    // eslint-disable-next-line no-console
    console.log("[layout-runtime-styles]", sectionId, {
      selector: outerSelector,
      tokens,
      padYBase,
      padYMd,
      gapYBase,
      gapYMd,
      gapYLg,
      baseRule: rules.base,
    });
  }

  return rules;
}

/**
 * Authoritative outer vertical spacing + gap when siteData.layout is set.
 * Side inset on outer #id for standalone sections; SectionContainer handles inner-X elsewhere.
 */
export function generateLayoutRuntimeStyles(siteData: any): string {
  if (!siteData?.layout) return "";

  let baseRules = "";
  let smRules = "";
  let mdRules = "";
  let lgRules = "";

  for (const sectionId of collectLayoutSectionIds(siteData)) {
    const rules = buildRulesForSection(sectionId, siteData);
    baseRules += rules.base;
    smRules += rules.sm;
    mdRules += rules.md;
    lgRules += rules.lg;
  }

  return `${baseRules}@media (min-width:640px){${smRules}}@media (min-width:768px){${mdRules}}@media (min-width:1024px){${lgRules}}`;
}
