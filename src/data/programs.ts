/**
 * PROGRAM CATALOGUE – add a new subject by appending an object to `programs`.
 * Every page (home cards, programs page, enquiry dropdowns) reads from here.
 */

export type IconName =
  | "calculator" | "puzzle" | "book" | "code" | "mic" | "building"
  | "target" | "users" | "chart" | "clipboard" | "calendar" | "layers"
  | "shield" | "clock" | "file" | "sliders" | "check" | "flag" | "bolt" | "briefcase";

export interface Program {
  slug: string;
  title: string;
  /** Title used on the Programs page / enquiry dropdown if it differs. */
  fullTitle?: string;
  icon: IconName;
  summary: string;
  description: string;
  topics: string[];
  audience: string;
  outcomes: string[];
  format: string;
  note?: string;
}

export const programs: Program[] = [
  {
    slug: "quantitative-aptitude",
    title: "Quantitative Aptitude",
    fullTitle: "Aptitude and Quantitative Reasoning",
    icon: "calculator",
    summary: "Speed and accuracy in the numerical sections of recruitment tests.",
    description:
      "Concept-first training in the quantitative topics most recruitment screening tests rely on, followed by timed practice so students learn to choose the right method quickly.",
    topics: ["Arithmetic", "Percentages", "Profit and Loss", "Time and Work", "Time, Speed and Distance", "Probability", "Data Interpretation"],
    audience: "Pre-final and final year students of all branches; first and second years for foundation batches.",
    outcomes: [
      "Solve standard quantitative problems with structured methods",
      "Improve speed and accuracy under test conditions",
      "Read and interpret tables and charts confidently",
    ],
    format: "Short-term programme (10–15 sessions) or semester-integrated weekly sessions.",
  },
  {
    slug: "logical-reasoning",
    title: "Logical Reasoning",
    icon: "puzzle",
    summary: "Structured approaches to puzzles, arrangements and analytical sets.",
    description:
      "Students learn to break down reasoning problems into repeatable steps. Each topic is taught with worked examples and graded practice sets.",
    topics: ["Puzzles", "Seating Arrangements", "Blood Relations", "Coding and Decoding", "Series", "Analytical Reasoning"],
    audience: "All branches; recommended alongside quantitative aptitude in the same batch.",
    outcomes: [
      "Recognise common reasoning patterns quickly",
      "Organise information systematically before solving",
      "Attempt reasoning sections with greater confidence",
    ],
    format: "Short-term programme or combined aptitude bootcamp.",
  },
  {
    slug: "verbal-ability",
    title: "Verbal Ability",
    icon: "book",
    summary: "Grammar, vocabulary and comprehension for written assessments.",
    description:
      "Focused practice on the verbal sections of placement tests, with an emphasis on reading speed, grammatical accuracy and contextual vocabulary.",
    topics: ["Reading Comprehension", "Grammar", "Vocabulary", "Sentence Correction", "Verbal Reasoning"],
    audience: "All branches; particularly useful where English is a second language for many students.",
    outcomes: [
      "Read passages faster and answer with better accuracy",
      "Apply core grammar rules in sentence-correction questions",
      "Build working vocabulary for tests and interviews",
    ],
    format: "Short-term programme or weekly sessions across a semester.",
  },
  {
    slug: "technical-training",
    title: "Technical Training",
    icon: "code",
    summary: "Programming and computer-science fundamentals for technical rounds.",
    description:
      "Hands-on technical preparation covering the fundamentals recruiters test in coding rounds and technical interviews, adapted to the batch's existing level.",
    topics: ["Programming Fundamentals", "C and C++", "Java", "Python", "SQL and Database Fundamentals", "Data Structures and Algorithms", "Technical Interview Preparation"],
    audience: "CSE, IT, ECE, EEE and allied branches; MCA and BCA programmes.",
    outcomes: [
      "Write and debug programs in at least one language",
      "Apply core data structures to common problems",
      "Explain technical concepts clearly in interviews",
    ],
    format: "Technical workshops, intensive bootcamps or semester-integrated tracks.",
    note: "Language tracks are selected with the institution based on the curriculum and student level.",
  },
  {
    slug: "communication-soft-skills",
    title: "Communication and Soft Skills",
    icon: "mic",
    summary: "Professional communication, interviews and workplace readiness.",
    description:
      "Activity-led sessions that build the communication and professional skills recruiters assess in group discussions and interviews.",
    topics: ["Business Communication", "Group Discussions", "Presentation Skills", "Interview Skills", "Resume Preparation", "Workplace Etiquette"],
    audience: "All branches and years; interview-focused modules for final-year students.",
    outcomes: [
      "Communicate ideas clearly and professionally",
      "Participate effectively in group discussions",
      "Prepare a focused resume and handle common interview questions",
    ],
    format: "Short-term programme with mock sessions, or recurring weekly sessions.",
  },
  {
    slug: "company-specific-preparation",
    title: "Company-Specific Placement Preparation",
    icon: "target",
    summary: "Preparation aligned to the assessment patterns of common recruiters.",
    description:
      "Practice built around the publicly known test patterns and interview stages of commonly visiting recruiters, so students know what to expect on drive day.",
    topics: ["TCS", "Infosys", "Wipro", "Accenture", "Cognizant", "Capgemini", "Other relevant recruiters"],
    audience: "Final-year students ahead of campus drives.",
    outcomes: [
      "Understand typical assessment rounds and timing",
      "Practise on patterns similar to those used in recruitment tests",
      "Reduce first-time surprises in assessments and interviews",
    ],
    format: "Company-focused preparation sprints scheduled before the drive calendar.",
    note: "Skillnest is not affiliated with, endorsed by or a recruiting partner of any company named here. Names are used only to describe the kind of test preparation offered.",
  },
];

