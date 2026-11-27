export type Photograph = {
  file: `${string}.webp`;
  alt: string;
  position?: string;
};

type Memory = Photograph & { caption: string; shape: "wide" | "portrait" | "square" };

export const wedding = {
  title: "Ever After — A Wedding Story",
  firstName: "Amelia",
  secondName: "Oliver",
  date: { label: "September 14, 2025", iso: "2025-09-14" },
  location: "Tuscany, Italy",
  description: "An editorial wedding album for Amelia and Oliver’s September celebration in Tuscany. A fictional story told in photographs, letters, and little moments.",
  navigation: [
    { href: "#our-story", label: "Our Story" },
    { href: "#memories", label: "Memories" },
    { href: "#the-day", label: "The Day" },
  ],
  hero: {
    eyebrow: "A wedding story",
    line: "Some moments last a lifetime.",
    scroll: "Discover our story",
    photo: {
      file: "hero.webp",
      alt: "Amelia and Oliver lean into each other beneath olive trees outside a Tuscan villa",
    },
  },
  introduction: {
    eyebrow: "A note from us",
    heading: ["A day we will", "never forget"],
    paragraphs: [
      "What we remember most is the sound. Chairs scraping against the stone, someone laughing before the vows were finished, and the olive leaves moving while everyone else went still.",
      "We put this album together for the people who were there, and for ourselves, for the years when we’ll want to remember how it all felt.",
    ],
    signoff: "With love,",
    photo: {
      file: "the-two-of-us.webp",
      alt: "Amelia laughs into her bouquet as Oliver walks beside her in the garden",
      position: "50% 42%",
    },
    caption: "A quiet moment before dinner",
  },
  story: {
    eyebrow: "Our story",
    heading: ["It started with", "a hello."],
    chapters: [
      {
        heading: "A table for two",
        paragraphs: [
          "We met on a rainy Thursday in a bookshop in London. Amelia had the last dry seat by the window. Oliver asked if he could share the table, then spent twenty minutes pretending to read.",
          "By closing time we’d ordered a second round of coffee and made plans for Saturday. Amelia still has the receipt tucked inside the book she bought that day.",
        ],
        photo: {
          file: "olive-path.webp",
          alt: "The couple walk away together on a cypress-lined gravel path",
          position: "50% 46%",
        },
        caption: "Taking the long way back",
      },
      {
        heading: "The long way home",
        paragraphs: [
          "On our first trip together, we missed a turn in Tuscany and ended up at a farm where the owner poured us his own wine. The sun had gone down by the time we unfolded the map again.",
          "Nearly three years later, Oliver asked Amelia to marry him on a walk near home. It was raining again. When it came time to decide where to get married, we kept coming back to that evening in the hills.",
        ],
        photo: {
          file: "tuscan-hills.webp",
          alt: "A limestone farmhouse and cypress trees in the rolling hills of Tuscany",
          position: "50% 53%",
        },
        caption: "The hills that brought us back",
      },
    ],
  },
  journey: {
    eyebrow: "Our journey",
    heading: "Along the way",
    moments: [
      { date: "October 2019", iso: "2019-10", heading: "The first hello", description: "A shared table and two coffees in a London bookshop." },
      { date: "June 2021", iso: "2021-06", heading: "Our first adventure", description: "A borrowed car, a paper map, and an unplanned evening in Tuscany." },
      { date: "April 2024", iso: "2024-04", heading: "The proposal", description: "A walk in the rain, with the ring tucked into a coat pocket." },
      { date: "September 2025", iso: "2025-09", heading: "Forever begins", description: "We said our vows beneath the olive trees, with our favorite people around us." },
    ],
  },
  gallery: {
    eyebrow: "Wedding memories",
    heading: ["As it", "felt."],
    introduction: "The petals, the speeches, the candle wax on the linen. A few of the photographs we find ourselves coming back to.",
    photos: [
      { file: "petals.webp", alt: "Guests scatter petals as Amelia and Oliver walk down the aisle", caption: "Just married", shape: "wide", position: "50% 40%" },
      { file: "veil.webp", alt: "Amelia holds a bouquet and turns toward dappled light in the olive grove", caption: "Amelia in the grove", shape: "portrait", position: "50% 37%" },
      { file: "rings.webp", alt: "Two gold wedding rings rest on ivory fabric beside an olive sprig", caption: "The rings", shape: "square" },
      { file: "bouquet.webp", alt: "An ivory bouquet with loose silk ribbons rests on a stone surface", caption: "Flowers from the garden", shape: "square" },
      { file: "toast.webp", alt: "Guests raise glasses over a candlelit dinner table", caption: "Toasts at dinner", shape: "square" },
      { file: "car.webp", alt: "A vintage cream car sits beside the ivy-covered villa steps", caption: "The getaway car", shape: "portrait", position: "53% 50%" },
      { file: "hands.webp", alt: "Amelia’s wedding band catches the light as she holds Oliver’s arm", caption: "A moment to ourselves", shape: "wide" },
    ] satisfies readonly Memory[],
  },
  day: {
    eyebrow: "The day",
    heading: ["Under the", "Tuscan sky"],
    venue: "A private hillside villa",
    events: [
      {
        heading: "The ceremony",
        time: "4:30 pm",
        iso: "16:30",
        description: "We read handwritten vows in the olive grove. For a few seconds after the kiss, neither of us remembered we were meant to walk back down the aisle.",
      },
      {
        heading: "The reception",
        time: "7:00 pm",
        iso: "19:00",
        description: "Dinner was served at one long table in the courtyard. By the time the candles burned down, someone had carried the chairs away and the whole courtyard was dancing.",
      },
    ],
    photos: [
      { file: "ceremony.webp", alt: "Guests sit in a garden aisle framed by white flowers and olive trees", position: "50% 43%" },
      { file: "reception.webp", alt: "Candles glow along a long table set for dinner in the villa courtyard", position: "50% 48%" },
    ],
  },
  closing: {
    heading: ["And this is only", "the beginning."],
    photo: {
      file: "last-dance.webp",
      alt: "In a black-and-white photograph, Amelia and Oliver hold each other close on the dance floor",
      position: "53% 45%",
    },
  },
  footer: {
    credit: "Wedding website concept — Portfolio project",
    disclosure: "A fictional couple and celebration.",
  },
} as const;

export function imageSource(file: Photograph["file"]) {
  return `/images/${file}`;
}
