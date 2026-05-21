/**
 * VARIANT 1: Split Layout (Variant 2 from sections_variants)
 * White background, 2-column grid with image left, content right
 */

import React from "react";
import type { GenericVariantProps } from "../types";
import { GenericDescription } from "../components/GenericDescription";
import { GenericInlineImages } from "../components/GenericInlineImages";
import { GenericVideoEmbed } from "../components/GenericVideoEmbed";
import { FacebookWatchVideoTile } from "../components/FacebookWatchVideoTile";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import { isExternalGenericCtaLink } from "../utils/cta-link";

export function GenericVariant1({ section, anchorId, onCtaClick, onFallbackCtaClick }: GenericVariantProps) {
  const ctaLinkTrim = (section.ctaLink || "").trim();
  const isExternalCta = isExternalGenericCtaLink(ctaLinkTrim);
  const useHashFallback =
    ctaLinkTrim.startsWith("#") && typeof onFallbackCtaClick === "function";
  const bgUrl = (section.backgroundImageUrl || "").trim();
  const watchUrl = section.mediaWatchUrl?.trim();
  const embedUrl = section.mediaEmbedUrl?.trim();
  const hasSplitMedia = Boolean(bgUrl || watchUrl || embedUrl);
  const showCta = !section.hideCta;

  const mediaColumn = watchUrl ? (
    <div className="order-1 overflow-hidden rounded-none border-2 border-[var(--accent)] shadow-xl">
      <FacebookWatchVideoTile watchUrl={watchUrl} posterUrl={bgUrl || undefined} />
    </div>
  ) : embedUrl ? (
    <div className="order-1">
      <div className="aspect-[4/3] overflow-hidden rounded-none border-2 border-[var(--accent)] shadow-xl">
        <GenericVideoEmbed embedUrl={embedUrl} fillContainer />
      </div>
    </div>
  ) : bgUrl ? (
    <div className="order-1">
      <div className="aspect-[4/3] overflow-hidden rounded-none border-2 border-[var(--accent)] shadow-xl">
        <img
          src={bgUrl}
          alt=""
          className="block h-full w-full min-w-0 object-cover object-center"
          loading="eager"
          decoding="async"
        />
      </div>
    </div>
  ) : null;

  return (
    <section
      id={anchorId}
      className="w-full py-8 md:py-10 mb-24 md:mb-32 lg:mb-40"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div
        className={`mx-auto w-full max-w-[1280px] lg:max-w-none ${CONTENT_PADDING_X}`}
      >
        <div className={`grid items-center gap-8 md:gap-10 ${hasSplitMedia ? "lg:grid-cols-2" : ""}`}>
          {mediaColumn}
          <div className={hasSplitMedia ? "order-2" : ""}>
            <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-6`}>
              {section.title}
            </h2>
            <GenericDescription
              description={section.description}
              className="text-lg text-[var(--text)] mb-8 leading-relaxed opacity-90"
            />
            {Array.isArray(section.inlineImages) && section.inlineImages.length > 0 ? (
              <GenericInlineImages images={section.inlineImages} className="mb-8" />
            ) : null}
            {showCta && section.ctaType && typeof onCtaClick === "function" ? (
              <button
                type="button"
                onClick={() => onCtaClick(section)}
                className="inline-block cursor-pointer rounded-md px-6 py-3 font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-8 md:py-4 border-0"
                style={{ backgroundColor: "var(--accent)" }}
              >
                {section.ctaText}
              </button>
            ) : showCta && useHashFallback ? (
              <button
                type="button"
                onClick={() => onFallbackCtaClick?.(section)}
                className="inline-block cursor-pointer rounded-md px-6 py-3 font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-8 md:py-4 border-0"
                style={{ backgroundColor: "var(--accent)" }}
              >
                {section.ctaText}
              </button>
            ) : showCta ? (
              <a
                href={section.ctaLink || "#"}
                {...(isExternalCta
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="inline-block cursor-pointer rounded-md px-6 py-3 font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-8 md:py-4"
                style={{ backgroundColor: "var(--accent)" }}
              >
                {section.ctaText}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
