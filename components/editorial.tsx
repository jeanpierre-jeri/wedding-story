import Image from "next/image";
import { imageSource, type Photograph, wedding } from "@/content/wedding";
import { Reveal } from "./reveal";

function EditorialPhoto({
  photo,
  sizes,
  caption,
  className,
}: {
  photo: Photograph;
  sizes: string;
  caption?: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="photo-frame">
        <Image
          src={imageSource(photo.file)}
          alt={photo.alt}
          fill
          sizes={sizes}
          style={{ objectPosition: photo.position }}
        />
      </div>
      {caption && <figcaption className="photo-caption">{caption}</figcaption>}
    </figure>
  );
}

export function Introduction() {
  const { introduction, firstName, secondName } = wedding;

  return (
    <section className="intro section-space" id="introduction" aria-labelledby="intro-title" tabIndex={-1}>
      <div className="page-width intro-grid">
        <Reveal className="intro-copy">
          <p className="eyebrow section-kicker">{introduction.eyebrow}</p>
          <h2 id="intro-title" className="editorial-heading">
            {introduction.heading[0]} <em>{introduction.heading[1]}</em>
          </h2>
          <span className="intro-rule" aria-hidden="true" />
          <div className="body-copy">
            {introduction.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <p className="signature"><span>{introduction.signoff}</span> {firstName} &amp; {secondName}</p>
        </Reveal>
        <Reveal className="intro-visual">
          <EditorialPhoto photo={introduction.photo} sizes="(max-width: 767px) 88vw, 43vw" caption={introduction.caption} />
        </Reveal>
      </div>
    </section>
  );
}

export function Story() {
  const { story } = wedding;

  return (
    <section className="story section-space" id="our-story" aria-labelledby="story-title" tabIndex={-1}>
      <div className="page-width">
        <Reveal className="story-heading">
          <p className="eyebrow section-kicker">{story.eyebrow}</p>
          <h2 className="editorial-heading" id="story-title">
            {story.heading[0]} <em>{story.heading[1]}</em>
          </h2>
        </Reveal>
        {story.chapters.map((chapter) => (
          <div className="story-chapter" key={chapter.heading}>
            <Reveal className="chapter-photo">
              <EditorialPhoto photo={chapter.photo} caption={chapter.caption} sizes="(max-width: 767px) 88vw, 46vw" />
            </Reveal>
            <Reveal className="chapter-copy">
              <h3>{chapter.heading}</h3>
              <div className="body-copy">
                {chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Journey() {
  const { journey } = wedding;

  return (
    <section className="journey section-space" aria-labelledby="journey-title">
      <div className="page-width">
        <Reveal>
          <p className="eyebrow">{journey.eyebrow}</p>
          <h2 className="editorial-heading" id="journey-title">{journey.heading}</h2>
        </Reveal>
        <Reveal>
          <ol className="timeline">
            {journey.moments.map((moment) => (
              <li key={moment.iso}>
                <time className="eyebrow" dateTime={moment.iso}>{moment.date}</time>
                <h3>{moment.heading}</h3>
                <p>{moment.description}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

export function WeddingDay() {
  const { day, date, location } = wedding;

  return (
    <section className="wedding-day section-space" id="the-day" aria-labelledby="day-title" tabIndex={-1}>
      <div className="page-width day-grid">
        <Reveal className="day-copy">
          <p className="eyebrow section-kicker">{day.eyebrow}</p>
          <h2 className="editorial-heading" id="day-title">
            {day.heading[0]} <em>{day.heading[1]}</em>
          </h2>
          <p className="day-date eyebrow"><time dateTime={date.iso}>{date.label}</time></p>
          <p className="day-location">{day.venue} · {location}</p>
          <div className="day-events">
            {day.events.map((event) => (
              <div className="day-event" key={event.iso}>
                <div className="day-event-title">
                  <h3>{event.heading}</h3>
                  <time className="eyebrow" dateTime={event.iso}>{event.time}</time>
                </div>
                <p>{event.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="day-photos">
          <EditorialPhoto className="ceremony-photo" photo={day.photos[0]} sizes="(max-width: 767px) 75vw, 37vw" />
          <EditorialPhoto className="reception-photo" photo={day.photos[1]} sizes="(max-width: 767px) 55vw, 24vw" />
        </Reveal>
      </div>
    </section>
  );
}
