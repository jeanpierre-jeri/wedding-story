import { Closing, Footer } from "@/components/closing";
import { Introduction, Journey, Story, WeddingDay } from "@/components/editorial";
import { Gallery } from "@/components/gallery";
import { Hero, SiteHeader } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { wedding } from "@/content/wedding";

export default function Home() {
  const { gallery } = wedding;

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Introduction />
        <Story />
        <Journey />
        <section className="memories section-space" id="memories" aria-labelledby="memories-title" tabIndex={-1}>
          <div className="page-width">
            <Reveal className="memories-heading">
              <div>
                <p className="eyebrow section-kicker">{gallery.eyebrow}</p>
                <h2 className="editorial-heading" id="memories-title">
                  {gallery.heading[0]} <em>{gallery.heading[1]}</em>
                </h2>
              </div>
              <p className="body-copy">{gallery.introduction}</p>
            </Reveal>
            <Gallery />
          </div>
        </section>
        <WeddingDay />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
