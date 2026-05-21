/**
 * VARIANT 0: Hero-style with Background Image OR text + labeled tile row
 */

import React from "react";
import type { GenericVariantProps } from "../types";
import { GenericDescription } from "../components/GenericDescription";
import { GenericInlineImages } from "../components/GenericInlineImages";
import { SectionContainer } from "../../layouts/SectionContainer";
import { ResponsiveCmsImage } from "../../utils/ResponsiveCmsImage";
import { hasSiteLayout } from "../../../layout/resolve-section-layout";
import { CONTENT_PADDING_X } from "../../layouts/constants";
import { SECTION_MAIN_TITLE_CLASS } from "../../../utils/sectionHeadingTypography";
import { isExternalGenericCtaLink } from "../utils/cta-link";
import { GenericVideoEmbed } from "../components/GenericVideoEmbed";

export function GenericVariant0({
  section,
  anchorId,
  onCtaClick,
  onFallbackCtaClick,
}: GenericVariantProps) {
  const labeledTiles =
    Array.isArray(section.inlineImageLabels) && section.inlineImageLabels.length > 0
      ? section.inlineImageLabels
      : undefined;
  const hasTileRow = Boolean(labeledTiles?.length) || (section.inlineImages?.length ?? 0) > 0;
  const isServiceIconGrid = section.tileLayout === "service-icon-grid";
  const isCenteredGalleryLinks =
    section.layout === "centered-gallery-links" ||
    anchorId === "generic-home-gallery-links";
  const isCenteredFeatureTiles =
    section.layout === "centered-feature-tiles" ||
    anchorId === "generic-home-services";
  const bgUrl = (section.backgroundImageUrl || "").trim();
  const useTextTileLayout = hasTileRow && !bgUrl;
  const useCompactTextLayout = !bgUrl && !hasTileRow;
  const showTitle = Boolean(section.title?.trim());

  const ctaLinkTrim = (section.ctaLink || "").trim();
  const isExternalCta = isExternalGenericCtaLink(ctaLinkTrim);
  const useHashFallback =
    ctaLinkTrim.startsWith("#") && typeof onFallbackCtaClick === "function";
  const showCta = !section.hideCta;

  const ctaNode = showCta ? (
    section.ctaType && typeof onCtaClick === "function" ? (
      <button
        type="button"
        onClick={() => onCtaClick(section)}
        className="inline-block cursor-pointer rounded-md border-0 bg-[var(--accent)] px-8 py-3 text-lg font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-10 md:py-4"
      >
        {section.ctaText}
      </button>
    ) : useHashFallback ? (
      <button
        type="button"
        onClick={() => onFallbackCtaClick?.(section)}
        className="inline-block cursor-pointer rounded-md border-0 bg-[var(--accent)] px-8 py-3 text-lg font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-10 md:py-4"
      >
        {section.ctaText}
      </button>
    ) : (
      <a
        href={section.ctaLink || "#"}
        {...(isExternalCta ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="inline-block rounded-md bg-[var(--accent)] px-8 py-3 text-lg font-semibold text-white no-underline transition-colors hover:opacity-90 md:px-10 md:py-4"
      >
        {section.ctaText}
      </a>
    )
  ) : null;

  if (isServiceIconGrid && useTextTileLayout) {
    return (
      <section
        id={anchorId}
        className={`mb-12 w-full bg-[var(--accent)] py-12 md:mb-16 md:py-14 ${CONTENT_PADDING_X}`}
      >
        <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center">
          {showTitle ? (
            <h2 className={`${SECTION_MAIN_TITLE_CLASS} mb-8 text-center text-white`}>
              {section.title}
            </h2>
          ) : null}
          <GenericInlineImages
            labels={labeledTiles}
            images={section.inlineImages}
            layout="service-icon-grid"
            maxItems={8}
            className="w-full"
          />
        </div>
      </section>
    );
  }

  if (useTextTileLayout || useCompactTextLayout) {
    const hasSideVideo =
      Boolean(section.mediaEmbedUrl?.trim()) &&
      Boolean(section.description?.trim()) &&
      useCompactTextLayout;
    const galleryLinkTiles =
      isCenteredGalleryLinks ||
      (labeledTiles &&
        labeledTiles.length >= 2 &&
        labeledTiles.some((t) => /broken handles|locks repaired|mist/i.test(t.label || "")));
    const centeredTiles = isCenteredGalleryLinks || isCenteredFeatureTiles || galleryLinkTiles;

    return (
      <section
        id={anchorId}
        className={`mb-12 w-full bg-[var(--bg)] py-12 md:mb-16 md:py-16 ${CONTENT_PADDING_X}`}
      >
        <div
          className={`mx-auto w-full max-w-[1280px] ${
            hasSideVideo
              ? "grid gap-8 md:grid-cols-2 md:items-start md:gap-10"
              : "flex flex-col items-center text-center"
          }`}
        >
          <div className={hasSideVideo ? "min-w-0 text-left" : "w-full"}>
            {showTitle ? (
              <h2
                className={`${SECTION_MAIN_TITLE_CLASS} mb-6 ${
                  hasSideVideo ? "text-left" : "mx-auto max-w-4xl text-center"
                }`}
              >
                {section.title}
              </h2>
            ) : null}
            <GenericDescription
              description={section.description}
              className={`max-w-3xl text-base leading-relaxed text-[var(--text)] opacity-90 sm:text-lg ${
                hasSideVideo ? "text-left" : "mx-auto"
              }`}
            />
            {section.mediaEmbedUrl && !hasSideVideo ? (
              <GenericVideoEmbed embedUrl={section.mediaEmbedUrl} className="mx-auto mt-8 max-w-3xl" />
            ) : null}
            {useTextTileLayout ? (
              <GenericInlineImages
                labels={labeledTiles}
                images={section.inlineImages}
                centered
                className={
                  centeredTiles
                    ? "mx-auto mt-8 w-full max-w-4xl justify-items-center"
                    : "mt-8"
                }
                layout={isCenteredFeatureTiles ? "feature-icon-tiles" : "default"}
                maxItems={galleryLinkTiles ? 6 : undefined}
              />
            ) : null}
            {ctaNode && !hasSideVideo ? (
              <div className="mt-8 flex w-full shrink-0 justify-center">{ctaNode}</div>
            ) : null}
          </div>
          {hasSideVideo && section.mediaEmbedUrl ? (
            <GenericVideoEmbed
              embedUrl={section.mediaEmbedUrl}
              className="mx-auto mt-0 w-full max-w-none"
            />
          ) : null}
          {ctaNode && hasSideVideo ? (
            <div className="mt-2 flex w-full shrink-0 justify-center md:col-span-2">{ctaNode}</div>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section
      id={anchorId}
      className="relative mt-8 w-full overflow-hidden md:mt-0 min-h-[min(70svh,560px)] py-14 md:min-h-[min(65svh,600px)] md:py-16 xl:min-h-0 xl:py-20"
    >
      {bgUrl ? (
        <div className="absolute inset-0 z-0">
          <ResponsiveCmsImage
            src={bgUrl}
            alt=""
            className="h-full w-full object-cover"
            sizes="100vw"
            disableFadeIn
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-[var(--bg)]/50" />
        </div>
      ) : null}

      <SectionContainer
        siteData={{}}
        marginBottom={false}
        paddingClass="flex w-full flex-col items-center justify-center py-0"
      >
        <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center gap-8 text-center md:max-w-4xl">
          <h2 className={SECTION_MAIN_TITLE_CLASS}>{section.title}</h2>
          <GenericDescription
            description={section.description}
            className="mx-auto w-full max-w-3xl text-base leading-relaxed text-[var(--text)] opacity-90 sm:text-lg"
          />
          {section.mediaEmbedUrl ? (
            <GenericVideoEmbed embedUrl={section.mediaEmbedUrl} className="mx-auto mt-8 max-w-3xl" />
          ) : null}
          {ctaNode ? (
            <div className="mt-2 flex w-full shrink-0 justify-center">{ctaNode}</div>
          ) : null}
        </div>
      </SectionContainer>
    </section>
  );
}
