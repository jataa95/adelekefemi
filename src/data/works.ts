export type Status = "available" | "sold" | "ask";

export type Work = {
  slug: string;
  title: string;
  /** Pixel size of the file in /public/works */
  px: [number, number];
  medium: string;
  year?: number;
  /** Real size in centimetres, width then height */
  cm?: [number, number];
  /** Size as the artist wrote it */
  size?: string;
  status: Status;
  alt: string;
  /** The artist's own caption */
  note: string[];
  question?: string;
  shown?: string;
};

export type Room = {
  id: string;
  title: string;
  intro: string;
  tone: "night" | "stone" | "plaster" | "lagoon" | "wall";
  layout: "side" | "row";
  works: Work[];
};

const canvas = "Mixed media on canvas";
const creath = "In Every Trace, The World Remembers Us, a digital exhibition on Creath";
const lean = [
  "Exploration of interdependence, visually expressing the way human beings lean on each other for emotional, mental and physical support.",
  "This piece isn’t just about companionship, it’s about survival through unity. It’s a reminder that in life, we do not stand alone; we are all part of a greater, unseen structure of support and reciprocity.",
];

export const rooms: Room[] = [
  {
    id: "portraits",
    title: "Portraits, 2026",
    intro: "“In the silence of the night, the mind sees what the eyes cannot.”",
    tone: "night",
    layout: "side",
    works: [
      {
        slug: "a-gaze-through-the-night",
        title: "A Gaze Through the Night",
        px: [552, 684], medium: canvas, year: 2026, cm: [61, 76], size: "24 × 30 in", status: "ask",
        alt: "A woman glances back over her shoulder, vermilion paint across her nose and lips, her shadow heavy on the wall behind her",
        note: [
          "In the stillness of darkness, the mind wanders where the eyes cannot reach. Some nights reveal fears, others offer clarity. It is within these quiet hours that we confront ourselves, our thoughts, and the truths daylight often conceals.",
          "Beyond what the eyes can see lies a world of thoughts, emotions and unspoken truths. Sometimes, the darkest hours reveal what the brightest days conceal.",
        ],
      },
      {
        slug: "unwritten-identity",
        title: "Unwritten Identity",
        px: [720, 919], medium: canvas, year: 2026, cm: [61, 76], size: "24 × 30 in", status: "ask",
        alt: "A dark face marked with vermilion looks out from a white, scraped wall; one shoulder burns bright red",
        note: [
          "I often find myself wondering how much of who we are is truly ours, and how much is shaped by where we’ve been, what we’ve experienced, and what others expect of us. Perhaps becoming is simply learning that we are never obligated to remain who we once were.",
        ],
      },
      {
        slug: "solitude",
        title: "Untitled (Solitude)",
        px: [544, 761], medium: canvas, year: 2026, cm: [61, 76], size: "24 × 30 in", status: "ask",
        alt: "A veiled woman with lowered eyes, her fingers laced together in front of her",
        note: ["Solitude is not always loneliness. Sometimes, it is the space we need to find our way back to ourselves."],
      },
      {
        slug: "a-gaze-through-the-night-i",
        title: "A Gaze Through the Night I",
        px: [720, 925], medium: canvas, year: 2026, cm: [61, 76], size: "24 × 30 in", status: "ask",
        alt: "A young woman in a white vest faces us, her edges dissolving into a pale, broken surface",
        note: ["Some thoughts only find their voice after dark."],
      },
    ],
  },
  {
    id: "in-every-trace",
    title: "In Every Trace, The World Remembers Us",
    intro: "Pairs in conversation, and one child by the water. A series shown digitally on Creath.",
    tone: "stone",
    layout: "side",
    works: [
      {
        slug: "born-out-of-rejection-ii",
        title: "Born Out of Rejection (by the water)",
        px: [720, 955], medium: canvas, status: "ask", shown: creath,
        alt: "A child in an ochre top stands before a lagoon where people wait on the bank and a canoe passes",
        note: ["A piece from the series In Every Trace, The World Remembers Us."],
      },
      {
        slug: "intercourse-i",
        title: "Intercourse I",
        px: [708, 700], medium: canvas, status: "ask", shown: creath,
        alt: "Two women in yellow sit side by side on a rock, one smiling, one with her hands folded under her chin",
        note: ["A piece from the series In Every Trace, The World Remembers Us."],
      },
      {
        slug: "intercourse-ii",
        title: "Intercourse II",
        px: [720, 728], medium: canvas, status: "ask", shown: creath,
        alt: "Two young men sit low on a bench by a wall, legs crossed, skin lit orange",
        note: ["A piece from the series In Every Trace, The World Remembers Us."],
      },
      {
        slug: "intercourse-iii",
        title: "Intercourse III",
        px: [716, 774], medium: canvas, status: "ask", shown: creath,
        alt: "Two old men in matching ochre clothes talk on a wooden bench, one with his hands open",
        note: ["A piece from the series In Every Trace, The World Remembers Us."],
      },
    ],
  },
  {
    id: "thread-of-existence",
    title: "Thread of Existence",
    intro: "“Life is made of fleeting moments and quiet connections that shape who we become.”",
    tone: "plaster",
    layout: "row",
    works: [
      {
        slug: "thread-of-existence-i",
        title: "Thread of Existence",
        px: [720, 958], medium: "Mixed media", year: 2025, cm: [122, 183], size: "183 × 122 cm", status: "ask",
        alt: "Two children lean together, their white clothes pegged to a washing line by two red pegs",
        note: [
          "Life is made of fleeting moments, quiet connections that shape who we are. Thread of Existence reflects on those tender bonds formed in innocence, love, and time, reminding us that beauty often lies in what doesn’t last forever. Each thread carries a story of growth, loss, and resilience, a reflection of how memories, though momentary, continue to live within us.",
          "Through this work, I honor those delicate connections that define our journey: subtle, emotional, and timeless.",
        ],
      },
      {
        slug: "thread-of-existence-ii",
        title: "Thread of Existence II",
        px: [720, 958], medium: "Mixed media", year: 2025, cm: [137, 183], size: "183 × 137 cm", status: "sold",
        alt: "Two boys share a tall stool in front of a washing line where a bird has landed",
        note: [
          "Life is made of fleeting moments and quiet connections that shape who we become.",
          "Thread of Existence II reflects on tender bonds formed through innocence, love, and time. It speaks about memory and how even the briefest moments continue to live within us. Each thread carries growth, loss, resilience… and the beauty of what does not last forever.",
        ],
      },
      {
        slug: "thread-of-existence-iii",
        title: "Thread of Existence III",
        px: [549, 838], medium: canvas, year: 2025, cm: [137, 183], size: "183 × 137 cm", status: "sold",
        alt: "Three veiled figures, one in front and two behind, emerge from a thick white surface",
        note: [
          "Three figures, yet one soul: the central presence held between reflections of who she has been and who she is becoming. Thread of Existence speaks to the quiet, layered journey of life: a passage through rejection and acceptance, doubt and validation, loss and self-discovery.",
          "The moody expressions echo moments we all encounter: identity struggles, unseen battles, growth through pain, and the search for belonging. Each phase leaves its mark, threading together experiences that shape an individual.",
          "In this continuum, she is not divided but becoming, held together by every challenge, every question, every truth she has faced.",
        ],
      },
    ],
  },
  {
    id: "symbiosis",
    title: "Symbiosis",
    intro: "“Strength doesn’t always stand alone. Sometimes, it rests on shared vulnerability, quiet support, and unspoken understanding.”",
    tone: "lagoon",
    layout: "row",
    works: [
      {
        slug: "symbiosis-i",
        title: "Symbiosis I",
        px: [714, 958], medium: "Acrylic on canvas", year: 2024, cm: [91, 122], size: "4 × 3 ft", status: "available",
        alt: "Two women with one great cloud of hair stand behind a white cloth pegged to a line above a green field",
        note: lean, question: "Is vulnerability a form of strength?",
      },
      {
        slug: "symbiosis-ii",
        title: "Symbiosis II",
        px: [720, 898], medium: "Acrylic on canvas", year: 2024, cm: [91, 122], size: "4 × 3 ft", status: "ask",
        alt: "Two figures in white tops share one stool, a boat and palm trees behind them",
        note: lean, question: "Is vulnerability a form of strength?", shown: "Exhibition with +234Art",
      },
      {
        slug: "symbiosis-iii",
        title: "Symbiosis III",
        px: [720, 958], medium: "Acrylic on canvas", year: 2024, cm: [91, 122], size: "4 × 3 ft", status: "available",
        alt: "One woman sits against the legs of another who stands before a railing grown over with flowers",
        note: [
          "Exploring interdependence through textured strokes, “Symbiosis III” is a visual meditation on how we, as humans, lean on each other for emotional, mental, and physical support.",
          "This painting isn’t merely about companionship; it speaks to survival through connection. It reminds us that strength doesn’t always stand alone. Sometimes, it rests on shared vulnerability, quiet support, and unspoken understanding.",
        ],
        question: "Is vulnerability a quiet kind of strength?",
      },
    ],
  },
  {
    id: "single-paintings",
    title: "Single paintings",
    intro: "“A single dandelion in a barren field is a reminder that hope can bloom in the most unlikely places.”",
    tone: "wall",
    layout: "row",
    works: [
      {
        slug: "where-the-wind-blows",
        title: "Where the Wind Blows",
        px: [670, 794], medium: "Mixed media", year: 2026, cm: [122, 152], size: "152 × 122 cm", status: "sold",
        alt: "Two children on one chair bend over a glowing device while a large shadow watches from the wall",
        note: [
          "A quiet moment of childhood unfolds: two children drawn together, sharing curiosity and presence the way it once was, when play needed no screens and joy moved freely between them. In those days, the wind carried laughter across communities, unfiltered and innocent.",
          "Now, that same wind carries something more complex. It brings knowledge, connection, and possibility through the glow of a device, but also the risk of distraction and loss of innocence. Like the wind itself, it is neither good nor bad; it is in how it is guided.",
          "Behind them, a subtle shadow lingers, a watchful presence. Not to control, but to observe, to guide. A reminder that while the wind will always blow, it is the responsibility of those who stand behind to ensure it breathes life, not dust.",
        ],
      },
      {
        slug: "born-out-of-rejection-i",
        title: "Born Out of Rejection",
        px: [568, 779], medium: "Painting", status: "ask",
        alt: "A child leans forward on glowing orange arms and looks up out of a dark ground",
        note: [
          "Born Out of Rejection explores how rejection can become a force for transformation.",
          "This piece reflects on the moments when we are told “No”, when opportunities, people, or circumstances make us question our worth and direction. Yet, rejection does not always mark an ending. Sometimes, it becomes the foundation from which we rebuild.",
          "Through this work, I reflect on rejection as a process of character-building, identity formation, and resilience. What was once intended to weaken us can become the very experience that strengthens our sense of self.",
        ],
      },
      {
        slug: "co-comparison",
        title: "Co-comparison",
        px: [720, 958], medium: "Acrylic on canvas", year: 2025, cm: [92, 122], size: "122 × 92 cm", status: "available",
        alt: "Two heads rest together above a field of broken yellow paint that becomes their shared shirt",
        note: [
          "We tend to undervalue our own worth while others may secretly yearn for what we already possess. Co-comparison isn’t just a depiction of self-doubt; it’s a powerful narrative about the unseen crowns we all wear and the often unacknowledged admiration and inspiration we provide to others.",
        ],
        question: "Do you believe your struggles inspire others without you realizing it?",
      },
      {
        slug: "dandelion",
        title: "Dandelion",
        px: [699, 951], medium: "Acrylic on canvas", year: 2024, cm: [84, 112], size: "84 × 112 cm", status: "ask",
        alt: "A couple touch foreheads over a bicycle; he hides a yellow dandelion behind his back",
        note: ["“A single dandelion in a barren field is a reminder that hope can bloom in the most unlikely places.”"],
      },
      {
        slug: "detox",
        title: "Detox",
        px: [720, 640], medium: "Mixed media", year: 2025, cm: [122, 107], size: "4 × 3.5 ft", status: "ask",
        alt: "A man’s eyes look over the top of an open yellow book in a patterned room",
        note: [
          "There are days when the world feels too heavy, and I just need to step away. In those moments, I reach for a book. The simple act of turning pages slows me down, clears my head, and gives me room to breathe again.",
        ],
      },
      {
        slug: "the-wait-of-silence",
        title: "The Wait of Silence",
        px: [714, 571], medium: "Mixed media", year: 2025, cm: [122, 92], size: "92 × 122 cm", status: "available",
        alt: "A woman with long copper braids rests her chin on her hand while two silhouettes talk behind her",
        note: [
          "The Wait of Silence is an exploration of the spaces between moments, those quiet intervals that follow emotional intensity. Inspired by the reflective and haunting atmosphere of Billie Eilish’s When the Party’s Over, the work examines how silence can serve as a living space where emotions settle, thoughts deepen, and subtle transformations occur.",
          "The work emphasizes that silence is not emptiness but a necessary pause for introspection, healing, and self-discovery.",
        ],
      },
    ],
  },
];

export const works = rooms.flatMap((r) => r.works);
export const bySlug = (slug: string) => works.find((w) => w.slug === slug);
export const src = (w: Work) => `/works/${w.slug}.webp`;
export const statusLabel: Record<Status, string> = { available: "Available", sold: "Sold", ask: "Ask" };
export const instagram = "https://www.instagram.com/adelekefemi_/";
export const instagramDm = "https://ig.me/m/adelekefemi_";
