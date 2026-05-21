/**
 * DynamicPage Component
 * Renders a page based on PageConfig, dynamically rendering sections in order
 */

import React from "react";
import { PageLayout } from "@/app/components/layouts/PageLayout";
import { SectionRenderer } from "@/app/components/SectionRenderer";
import { Button } from "@/app/components/Button";
import { prepareAppData } from "@/app/utils/app-data";
import { ensureImportSectionsInPage } from "@/app/utils/page-utils";
import type { PageConfig } from "@/app/types/variant-config";

interface DynamicPageProps {
  pageConfig: PageConfig;
}

export function DynamicPage({ pageConfig }: DynamicPageProps) {
  const { siteData, styleVars } = prepareAppData();
  const page = ensureImportSectionsInPage(pageConfig, siteData);

  const sectionsToRender = page.sections.filter(
    (sectionId) =>
      sectionId !== "sliderTestimonials" ||
      siteData?.sliderTestimonialsEnabled !== false
  );

  const navSectionIndex = sectionsToRender.indexOf("nav");

  return (
    <PageLayout siteData={siteData} styleVars={styleVars}>
      {sectionsToRender.map((sectionId, index) => {
        const isFirstContentSection =
          navSectionIndex >= 0 &&
          index === navSectionIndex + 1 &&
          (sectionId === "about" || sectionId === "contact");
        return (
          <SectionRenderer
            key={`${sectionId}-${index}`}
            sectionId={sectionId}
            siteData={siteData}
            Button={Button}
            isFirstContentSection={isFirstContentSection}
          />
        );
      })}
    </PageLayout>
  );
}
