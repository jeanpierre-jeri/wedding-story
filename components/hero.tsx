import Image from "next/image";
import { imageSource, wedding } from "@/content/wedding";
import { MobileMenu } from "./mobile-menu";
import { Monogram } from "./monogram";
import { Reveal } from "./reveal";

export function SiteHeader() {
  return (
    <header className="site-header" id="top">
      <div className="header-inner">
        <a className="wordmark" href="#top" aria-label="Ever After, home">
          <Monogram />
          <span>Ever After</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {wedding.navigation.map(({ href, label }) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <MobileMenu links={wedding.navigation} />
      </div>
    </header>
  );
}

export function Hero() {
  const { firstName, secondName, date, location, hero } = wedding;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <Image
        className="hero-photo"
        src={imageSource(hero.photo.file)}
        alt={hero.photo.alt}
        fill
        sizes="(max-width: 639px) 950px, (max-width: 1023px) 1100px, 100vw"
        preload
        quality={85}
      />
      <div className="hero-inner">
        <Reveal className="hero-copy" onLoad>
          <p className="eyebrow hero-eyebrow"><span aria-hidden="true" />{hero.eyebrow}</p>
          <h1 id="hero-title">
            <span>{firstName}</span>{" "}
            <span className="hero-second"><i>&amp;</i> {secondName}</span>
          </h1>
          <p className="hero-meta">
            <time dateTime={date.iso}>{date.label}</time>
            <span className="separator" aria-hidden="true" />
            <span>{location}</span>
          </p>
          <p className="hero-line">{hero.line}</p>
        </Reveal>
        <a className="scroll-cue" href="#introduction">
          <span aria-hidden="true" />
          {hero.scroll}
        </a>
      </div>
    </section>
  );
}
