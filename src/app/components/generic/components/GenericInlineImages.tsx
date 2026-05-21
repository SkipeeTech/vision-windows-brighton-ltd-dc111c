import React from "react";

export type InlineImageLabel = {
  imageUrl: string;
  label: string;
  description?: string;
  href?: string;
  ctaText?: string;
};

/**
 * Renders 1-N inline content images as a responsive row with optional labels.
 */
export function GenericInlineImages({
  images,
  labels,
  className = "",
  centered = false,
  layout = "default",
  maxItems = 6,
}: {
  images?: string[];
  labels?: InlineImageLabel[];
  className?: string;
  centered?: boolean;
  layout?: "default" | "service-icon-grid" | "feature-icon-tiles";
  maxItems?: number;
}) {
  const items: InlineImageLabel[] =
    labels && labels.length > 0
      ? labels
      : (images ?? []).map((url) => ({ imageUrl: url, label: "" }));

  if (items.length === 0) return null;

  const limit = layout === "service-icon-grid" ? Math.max(maxItems, 8) : maxItems;
  const visible = items.slice(0, limit);

  if (layout === "feature-icon-tiles") {
    const cols =
      visible.length === 3
        ? "grid-cols-1 sm:grid-cols-3"
        : visible.length <= 2
          ? "grid-cols-2"
          : "grid-cols-2 sm:grid-cols-3";

    return (
      <div
        className={`mx-auto grid w-full max-w-5xl justify-items-center gap-8 md:gap-10 ${cols} ${className}`}
        role="list"
      >
        {visible.map((item, i) => {
          const label = item.label?.trim();
          const isExternal = /^https?:\/\//i.test(item.href || "");
          const inner = (
            <>
              <div className="flex min-h-[72px] items-center justify-center px-2">
                <img
                  src={item.imageUrl}
                  alt=""
                  className="h-14 w-14 max-w-full object-contain md:h-16 md:w-16"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              {label ? (
                <h3 className="m-0 mt-3 text-base font-semibold text-[var(--text)] md:text-lg">
                  {label}
                </h3>
              ) : null}
              {item.description && item.description.trim() !== label ? (
                <p className="m-0 mt-2 text-sm leading-relaxed text-[var(--text)] opacity-90 md:text-base">
                  {item.description}
                </p>
              ) : null}
              {item.href ? (
                <a
                  href={item.href}
                  {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="mt-3 inline-flex min-h-[44px] items-center justify-center text-sm font-semibold text-[var(--accent)] underline-offset-2 hover:underline"
                >
                  {item.ctaText || "Learn more"}
                </a>
              ) : null}
            </>
          );

          return (
            <div
              key={`${item.imageUrl}-${label}-${i}`}
              role="listitem"
              className="flex h-full min-w-0 flex-col items-center text-center"
            >
              {inner}
            </div>
          );
        })}
      </div>
    );
  }

  if (layout === "service-icon-grid") {
    const cols =
      visible.length === 3
        ? "grid-cols-1 sm:grid-cols-3"
        : visible.length <= 2
          ? "grid-cols-2"
          : "grid-cols-2 sm:grid-cols-4";

    return (
      <div
        className={`mx-auto grid w-full max-w-5xl justify-items-center gap-8 md:gap-10 ${cols} ${className}`}
        role="list"
      >
        {visible.map((item, i) => {
          const label = item.label?.trim();
          const inner = (
            <>
              <div className="flex min-h-[88px] items-center justify-center px-2">
                <img
                  src={item.imageUrl}
                  alt=""
                  className="h-16 w-16 max-w-full object-contain md:h-20 md:w-20"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              {label ? (
                <span className="mt-3 block text-center font-[family-name:var(--font-family)] text-xs font-bold uppercase tracking-wide text-white md:text-sm">
                  {label}
                </span>
              ) : null}
            </>
          );

          const cardClass =
            "flex h-full flex-col items-center justify-start text-center no-underline text-inherit transition-opacity hover:opacity-90";

          return (
            <div key={`${item.imageUrl}-${label}-${i}`} role="listitem" className="min-w-0">
              {item.href ? (
                <a href={item.href} className={cardClass}>
                  {inner}
                </a>
              ) : (
                <div className={cardClass}>{inner}</div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  const cols =
    visible.length === 1
      ? "grid-cols-1"
      : visible.length === 2
        ? "sm:grid-cols-2"
        : visible.length === 3
          ? "sm:grid-cols-3"
          : "sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div
      className={`grid items-stretch gap-6 ${cols} ${centered ? "mx-auto max-w-6xl justify-items-center" : ""} ${className}`}
      role="list"
    >
      {visible.map((item, i) => (
        <div
          key={`${item.imageUrl}-${item.label}-${i}`}
          role="listitem"
          className={`flex h-full flex-col ${centered ? "items-center text-center" : ""}`}
        >
          <div className="w-full overflow-hidden rounded-lg border border-[var(--accent)]/30 bg-[var(--bg)]">
            <img
              src={item.imageUrl}
              alt=""
              className="block aspect-[4/3] h-auto w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          {item.label ? (
            <h3 className="m-0 mt-3 text-base font-semibold text-[var(--text)] md:text-lg">
              {item.label}
            </h3>
          ) : null}
          {item.description && item.description.trim() !== item.label?.trim() ? (
            <p className="m-0 mt-2 flex-1 text-sm leading-relaxed text-[var(--text)] opacity-90 md:text-base">
              {item.description}
            </p>
          ) : (
            <div className="flex-1" />
          )}
          {item.href && item.ctaText ? (
            <a
              href={item.href}
              className="mt-auto inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[var(--accent)] px-4 py-2.5 pt-4 text-sm font-semibold text-white no-underline transition-opacity hover:opacity-90 sm:w-auto"
            >
              {item.ctaText || "Learn more"}
            </a>
          ) : null}
        </div>
      ))}
    </div>
  );
}
