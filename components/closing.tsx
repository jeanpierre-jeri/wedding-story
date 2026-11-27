import Image from "next/image";
import { imageSource, wedding } from "@/content/wedding";
import { Monogram } from "./monogram";
import { Reveal } from "./reveal";

export function Closing() {
  const { closing } = wedding;

  return (
    <section className="closing" aria-labelledby="closing-title">
      <Image
        src={imageSource(closing.photo.file)}
        alt={closing.photo.alt}
        fill
        sizes="(max-width: 639px) 850px, 100vw"
        style={{ objectPosition: closing.photo.position }}
      />
      <Reveal className="closing-copy">
        <h2 className="editorial-heading" id="closing-title">
          {closing.heading[0]} <em>{closing.heading[1]}</em>
        </h2>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const { footer, firstName, secondName } = wedding;

  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <a className="footer-brand" href="#top" aria-label="Amelia and Oliver, back to top">
          <Monogram />
          <span>{firstName} &amp; {secondName}</span>
        </a>
        <div className="footer-credit">
          <p>{footer.credit}</p>
          <p>{footer.disclosure}</p>
        </div>
        <a href="#top" className="footer-up">Back to top</a>
      </div>
    </footer>
  );
}
