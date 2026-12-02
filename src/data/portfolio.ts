export type Activity = {
  number: string;
  title: string;
  skill: string;
  level: string;
  age: string;
  duration: string;
  description: string;
  objective: string;
  materials: string[];
  procedure: string[];
  pdf?: string;
  docx?: string;
};

export const contents = [
  { number: "01", label: "Introduction", id: "introduction" },
  { number: "02", label: "Philosophy of teaching", id: "philosophy" },
  { number: "03", label: "Class observation report", id: "observation" },
  { number: "04", label: "Activities", id: "activities" },
  { number: "05", label: "References", id: "references" },
];

export const activities: Activity[] = [
  {
    number: "01",
    title: "Lesson Plan ESA model",
    pdf: "Lesson Plan ESA model.pdf",
    docx: "Lesson Plan ESA model.docx",
    skill: "Speaking",
    level: "A1–A2",
    age: "10–12 years",
    duration: "35 min",
    description:
      "Learners observe a picture, identify details and ask questions to discover what is happening.",
    objective:
      "Describe people, objects and actions using familiar vocabulary and simple present continuous forms.",
    materials: [
      "A large picture or projected image",
      "Question prompt cards",
      "Mini whiteboards or paper",
    ],
    procedure: [
      "Display the picture silently for one minute.",
      "Learners write three things they notice.",
      "In pairs, they ask and answer guided questions.",
      "Invite pairs to share one discovery with the class.",
    ],
  },
  {
    number: "02",
    title: "Lesson Plan Format 1",
    pdf: "Lesson Plan Format 1.pdf",
    docx: "Lesson Plan Format 1.docx",
    skill: "Speaking · Listening",
    level: "A2",
    age: "12–15 years",
    duration: "25 min",
    description:
      "A mingle activity in which students interview classmates using short, meaningful questions.",
    objective:
      "Ask and answer questions about routines, preferences and experiences.",
    materials: ["Interview grid", "Pencils", "Question stems"],
    procedure: [
      "Model one question and a short answer.",
      "Give each learner an interview grid.",
      "Students circulate and interview different classmates.",
      "Review answers and report one interesting finding.",
    ],
  },
  {
    number: "03",
    title: "Lesson Plan Format 2",
    pdf: "Lesson Plan Format 2.pdf",
    docx: "Lesson Plan Format 2.docx",
    skill: "Reading · Writing",
    level: "A2–B1",
    age: "11–14 years",
    duration: "40 min",
    description:
      "Students put illustrated story events in order and write a short narrative using sequence markers.",
    objective:
      "Identify a text’s sequence and connect events with first, then, after that and finally.",
    materials: ["Six story cards", "Worksheet", "Markers"],
    procedure: [
      "Distribute mixed-up story cards.",
      "Pairs negotiate the most logical order.",
      "Students compare their sequence with a short text.",
      "Each learner writes a four-sentence retelling.",
    ],
  },
  {
    number: "04",
    title: "Lesson Plan Format 3",
    pdf: "Lesson Plan Format 3.pdf",
    docx: "Lesson Plan Format 3.docx",
    skill: "Listening",
    level: "A1–A2",
    age: "10–13 years",
    duration: "30 min",
    description:
      "Learners listen to short sound clips and connect each sound to a place, object or action.",
    objective:
      "Identify key words and distinguish familiar sounds in a short listening task.",
    materials: [
      "Teacher-selected audio clips",
      "Sound-map worksheet",
      "Speakers",
    ],
    procedure: [
      "Pre-teach a small set of useful words.",
      "Play each clip twice.",
      "Learners match sounds with images or labels.",
      "Pairs explain which clue helped them decide.",
    ],
  },
  {
    number: "05",
    title: "Lesson Plan Format- Encounter, clarify, remember, internalize and fluency use",
    pdf: "Lesson Plan Format- Encounter, clarify, remember, internalize and fluency use.pdf",
    docx: "Lesson Plan Format- Encounter, clarify, remember, internalize and fluency use.docx",
    skill: "Vocabulary · Speaking",
    level: "A2–B1",
    age: "13–16 years",
    duration: "35 min",
    description:
      "Teams decide which words and definitions are accurate, then bid with a limited number of points.",
    objective:
      "Check meaning and use context clues to evaluate vocabulary statements.",
    materials: [
      "Word and definition slides",
      "Team score sheet",
      "Point tokens",
    ],
    procedure: [
      "Create teams and explain the bidding rules.",
      "Show one word-definition pair at a time.",
      "Teams discuss and bid on statements they believe are correct.",
      "Reveal answers and ask teams to justify their choices.",
    ],
  },
  {
    number: "06",
    title: "Lesson Plan Format Presentation, practice and production",
    pdf: "Lesson Plan Format Presentation, practice and production.pdf",
    docx: "Lesson Plan Format Presentation, practice and production.docx",
    skill: "Speaking · Critical thinking",
    level: "B1",
    age: "14–17 years",
    duration: "40 min",
    description:
      "Students move to a position that represents their opinion and support it with reasons.",
    objective:
      "Express agreement or disagreement and give a reason using accessible discourse markers.",
    materials: ["Four opinion signs", "Statement cards", "Reflection slip"],
    procedure: [
      "Place agree, partly agree, disagree and unsure signs around the room.",
      "Read a statement connected to a familiar topic.",
      "Learners choose a corner and prepare one reason.",
      "Invite respectful discussion and allow students to change positions.",
    ],
  },
  {
    number: "07",
    title: "Lesson Plan Format the hunter model",
    pdf: "Lesson Plan Format the hunter model.pdf",
    docx: "Lesson Plan Format the hunter model.docx",
    skill: "Speaking · Listening",
    level: "A2",
    age: "11–14 years",
    duration: "30 min",
    description:
      "Partners hold different maps and ask questions to complete missing information.",
    objective: "Ask for and give information about places and directions.",
    materials: ["Map A and Map B", "Direction phrase bank", "Pencils"],
    procedure: [
      "Give each partner a different version of the map.",
      "Review phrases such as turn left and next to.",
      "Partners ask questions without showing their maps.",
      "Compare completed maps and check accuracy.",
    ],
  },
  {
    number: "08",
    title: "Lesson Plan Format 4",
    pdf: "Lesson Plan Format san 4.pdf",
    docx: "Lesson Plan Format san 4.docx",
    skill: "",
    level: "",
    age: "",
    duration: "",
    description: "",
    objective: "",
    materials: [],
    procedure: [],
  },
  {
    number: "09",
    title: "Reading Jigsaw",
    skill: "Reading · Speaking",
    level: "B1",
    age: "14–17 years",
    duration: "45 min",
    description:
      "Each group becomes an expert on one part of a text and teaches its main ideas to peers.",
    objective:
      "Identify main ideas and communicate a concise summary of an assigned text.",
    materials: [
      "Text divided into sections",
      "Expert notes sheet",
      "Summary organizer",
    ],
    procedure: [
      "Create expert groups and assign one section to each.",
      "Learners annotate key ideas and unfamiliar words.",
      "Regroup so each team has one expert per section.",
      "Students teach their section and complete a shared summary.",
    ],
  },
  {
    number: "10",
    title: "Exit Ticket Reflection",
    skill: "Writing",
    level: "A1–B1",
    age: "10–17 years",
    duration: "5–8 min",
    description:
      "A short end-of-lesson reflection that makes learning visible and informs the next class.",
    objective:
      "Communicate one learning point, one question and one self-assessment.",
    materials: ["Exit-ticket slips or digital form", "Collection box"],
    procedure: [
      "Display three prompts: I learned…, I can…, I still wonder….",
      "Learners answer independently before leaving.",
      "Review responses after class.",
      "Use patterns in responses to plan the next lesson.",
    ],
  },
];

export const references = [
  "Harmer, J. (2015). The practice of English language teaching (5th ed.). Pearson.",

  "Purgason, K. B. (2014). Lesson planning in second/foreign language teaching. In M. Celce-Murcia, D. M. Brinton, & M. A. Snow (Eds.), Teaching English as a second or foreign language (pp. 362–375). Heinle Cengage Learning.",

  "Ur, P. (2012). A course in language teaching: Practice and theory. Cambridge University Press.",

  "ETS — PPAT Reflection Form|https://www.ets.org/pdfs/ppat/ppat-reflection-form.doc",

  "Class Templates — Lesson Plan Templates|https://www.class-templates.com/lesson-plan-templates.html",

  "Cambridge English — Activities for Children (A2)|https://www.cambridgeenglish.org/learning-english/parents-and-children/activities-for-children/a2-level/",

  "Cambridge English — Describing People and Things|https://www.cambridgeenglish.org/learning-english/parents-and-children/activities-for-children/a2-level/f-rw-03-describing-people-and-things/",

  "Liveworksheets — ESL Grammar Worksheet|https://www.liveworksheets.com/worksheet/en/esl-grammar/210934",
];
