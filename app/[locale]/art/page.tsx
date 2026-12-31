import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ArtHeroBackground } from "@/components/art/ArtHeroBackground";
import { getArtGalleries } from "@/components/art/ArtGalleries";
import { Brands } from "@/components/art/Brands";
import { ProcessSteps } from "@/components/art/ProcessSteps";
import { VideoGallery } from "@/components/art/VideoGallery";
import { ImageGallery } from "@/components/media/ImageGallery";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { ProjectVideos } from "@/components/projects/ProjectVideos";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ShowreelPlayer } from "@/components/sections/ShowreelPlayer";
import { processSteps } from "@/content/data/profile";
import { brands } from "@/content/data/artGallery";
import { sections, showreel } from "@/content/data/site";
import { showcaseVideos } from "@/content/data/videos";
import { isLocale } from "@/lib/i18n";
import { pickText } from "@/lib/localized";
import { buildMetadata } from "@/lib/seo";
import { withVimeoPosters } from "@/lib/vimeo-poster";

/** Metadata de `/art`. */
export async function generateMetadata({ params }: PageProps<"/[locale]/art">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "seo.art" });
  return buildMetadata({ locale, page: "/art", title: t("title"), description: t("description") });
}

/** `/art`: hero orgánico, showreel, galerías (video, tatuaje, diseño), proceso y marcas. */
export default async function ArtPage({ params }: PageProps<"/[locale]/art">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "art" });
  const { videoItems, tattooItems, designItems, labels } = await getArtGalleries(locale);
  const videos = await withVimeoPosters(showcaseVideos);

  const steps = processSteps.map((step) => ({
    id: step.id,
    title: pickText(locale, step.title),
    text: pickText(locale, step.text),
  }));

  return (
    <>
      <PageHero
        tone="artist"
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        background={<ArtHeroBackground />}
        className="py-20 sm:py-28"
      />

      {sections.art.showreel && (
        <section aria-labelledby="showreel-title" className="py-12">
          <SectionHeading id="showreel-title" tone="artist" title={t("showreel.title")} subtitle={t("showreel.subtitle")} />
          <div className="mx-auto max-w-5xl">
            <ShowreelPlayer src={showreel.src} poster={showreel.poster} title={t("showreel.dialogLabel")} priority autoPlay={showreel.autoplay} />
          </div>
          {t("sampleNote").trim() !== "" && (
            <p className="mt-4 font-mono text-xs text-fg-secondary">{t("sampleNote")}</p>
          )}
        </section>
      )}

      {sections.art.videos && (videos.length > 0 || videoItems.length > 0) && (
        <section aria-labelledby="videos-title" className="py-12">
          <SectionHeading id="videos-title" tone="artist" title={t("videos.title")} subtitle={t("videos.subtitle")} />
          {videos.length > 0 && <ProjectVideos videos={videos} locale={locale} />}
          {videoItems.length > 0 && (
            <div className={videos.length > 0 ? "mt-8" : undefined}>
              <VideoGallery items={videoItems} />
            </div>
          )}
        </section>
      )}

      {sections.art.tattoos && tattooItems.length > 0 && (
  <section aria-labelledby="tattoos-title" className="py-12">
          <SectionHeading id="tattoos-title" tone="artist" title={t("tattoos.title")} subtitle={t("tattoos.subtitle")} />
          <ImageGallery items={tattooItems} labels={labels} showCaptions />
        </section>
      )}

      {sections.art.design && designItems.length > 0 && (
  <section aria-labelledby="design-title" className="py-12">
          <SectionHeading id="design-title" tone="artist" title={t("design.title")} subtitle={t("design.subtitle")} />
          <ImageGallery items={designItems} labels={labels} />
        </section>
      )}

      {sections.art.process && steps.length > 0 && (
  <section aria-labelledby="process-title" className="py-12">
          <SectionHeading id="process-title" tone="artist" title={t("process.title")} subtitle={t("process.subtitle")} />
          <ProcessSteps steps={steps} />
        </section>
      )}

      {sections.art.brands && brands.length > 0 && (
  <section aria-labelledby="brands-title" className="py-12">
          <SectionHeading id="brands-title" tone="artist" title={t("brands.title")} subtitle={t("brands.subtitle")} />
          <Brands label={t("brands.listLabel")} />
        </section>
      )}

      <ContactCTA />
    </>
  );
}
