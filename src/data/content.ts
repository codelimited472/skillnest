import type { IconName } from "./programs";

export const focusAreas: { label: string; icon: IconName }[] = [
  { label: "Campus Recruitment Training", icon: "briefcase" },
  { label: "Aptitude Development", icon: "calculator" },
  { label: "Technical Skill Development", icon: "code" },
  { label: "Communication Skills", icon: "mic" },
  { label: "Placement Preparation", icon: "target" },
];

export const methodology = [
  { title: "Understand Institutional Requirements", text: "We meet management and the placement cell to understand goals, student profile and the drive calendar." },
  { title: "Assess Student Skill Levels", text: "A baseline assessment shows where each batch actually stands before training begins." },
  { title: "Customize Training Curriculum", text: "Topics, depth and pacing are set to the batch's level and the academic calendar." },
  { title: "Deploy Qualified Instructors", text: "Subject-matter experts are matched to each programme and briefed on the curriculum." },
  { title: "Conduct Classroom Training", text: "Structured sessions combine concept teaching, worked examples and timed practice." },
  { title: "Evaluate Student Performance", text: "Topic-wise tests, practice tests and a final assessment track improvement." },
  { title: "Share Performance Reports", text: "The college receives student-level and batch-level reports it can act on." },
];

export const formats: { title: string; detail: string; icon: IconName }[] = [
  { title: "Short-Term Placement Training", detail: "10–15 classroom sessions focused on aptitude, reasoning, verbal and interview readiness.", icon: "clock" },
  { title: "Intensive Placement Bootcamps", detail: "Compressed, high-frequency schedules ahead of the recruitment season.", icon: "bolt" },
  { title: "Semester-Integrated Programs", detail: "Recurring weekly sessions aligned to the timetable and academic terms.", icon: "calendar" },
  { title: "Technical Workshops", detail: "Hands-on sessions in programming, databases and problem solving.", icon: "code" },
  { title: "Company-Specific Preparation", detail: "Targeted practice around the assessment patterns of commonly visiting recruiters.", icon: "target" },
];

export const whyChoose: { title: string; text: string; icon: IconName }[] = [
  { title: "Experienced, qualified instructors", text: "Subject experts and industry professionals, briefed and evaluated.", icon: "users" },
  { title: "Customized institutional training", text: "Every programme is shaped around your students and calendar.", icon: "sliders" },
  { title: "Flexible training schedules", text: "Sessions fit around exams, labs and placement drives.", icon: "calendar" },
  { title: "Industry-relevant curriculum", text: "Content mapped to what recruitment assessments actually test.", icon: "layers" },
  { title: "Practical learning methods", text: "Worked examples, timed practice and mock sessions over lectures.", icon: "puzzle" },
  { title: "Regular student assessments", text: "Baseline, topic-wise and final tests at defined points.", icon: "clipboard" },
  { title: "Performance tracking", text: "Progress is measured against each batch's starting point.", icon: "chart" },
  { title: "Transparent institutional reporting", text: "Clear reports for management and placement officers.", icon: "file" },
];

export const instructorPillars: { title: string; text: string; icon: IconName }[] = [
  { title: "Subject expertise", text: "Instructors are selected for depth in the subject they teach.", icon: "book" },
  { title: "Industry experience", text: "Preference for professionals who know what employers expect.", icon: "briefcase" },
  { title: "Structured teaching materials", text: "Shared lesson plans, practice sets and assessments.", icon: "file" },
  { title: "Consistent training standards", text: "The same method and quality bar across every batch.", icon: "shield" },
  { title: "Instructor evaluation", text: "Sessions are reviewed against feedback and batch results.", icon: "check" },
];

export const assessmentSteps = [
  { title: "Initial assessment", text: "A baseline across aptitude, reasoning and verbal skills." },
  { title: "Topic-wise assessments", text: "Short tests after each module to confirm understanding." },
  { title: "Practice tests", text: "Timed practice that builds speed and exam temperament." },
  { title: "Mock placement tests", text: "Full-length tests that simulate a real recruitment assessment." },
  { title: "Final assessment", text: "Measured against the baseline to show improvement." },
  { title: "Student performance reports", text: "Individual scores, strengths and areas to work on." },
  { title: "Batch-level analysis", text: "Where the whole group is strong and where it needs support." },
];

export const engagementProcess = [
  { title: "Initial college consultation", text: "An introductory conversation with management and the Training & Placement Officer about objectives and constraints.", output: "Shared understanding of goals" },
  { title: "Requirements gathering", text: "Student profile, branches, batch sizes, available hours, recruiters expected on campus.", output: "Requirement summary" },
  { title: "Student assessment", text: "A baseline test identifies the current skill level of each batch.", output: "Baseline results" },
  { title: "Curriculum customization", text: "Topics, depth, schedule and session count are set around the baseline and calendar.", output: "Training proposal" },
  { title: "Instructor allocation", text: "Qualified instructors are assigned per subject and briefed on the curriculum.", output: "Instructor plan" },
  { title: "Training execution", text: "Classroom sessions run as scheduled, with practice material and in-class exercises.", output: "Delivered sessions" },
  { title: "Attendance and assessment tracking", text: "Attendance and test scores are recorded for every session and module.", output: "Progress records" },
  { title: "Final performance reporting", text: "The final assessment is compared with the baseline and shared with the college.", output: "Performance report" },
];

export const collegeFaq: { q: string; a: string; icon: IconName }[] = [
  {
    q: "Why partner with Skillnest?",
    icon: "flag",
    a: "We give placement cells a structured, measurable programme rather than one-off sessions: a baseline, customised training, regular assessment and a report management can use. Training is delivered by subject-matter instructors without the college having to build a trainer team.",
  },
  {
    q: "How do you customize programs?",
    icon: "sliders",
    a: "We begin with the institution's goals, student levels and academic calendar, then run a baseline assessment. Topics, depth, number of sessions and format are set from that evidence.",
  },
  {
    q: "How are instructors selected?",
    icon: "users",
    a: "Instructors are chosen for subject expertise and relevant industry or teaching experience, trained on our structured materials and reviewed against feedback and batch results. [Add your formal selection criteria here once finalised.]",
  },
  {
    q: "How are schedules coordinated?",
    icon: "calendar",
    a: "Timetables are agreed with the placement cell in advance and built around classes, labs, exams and the recruitment calendar. Changes are coordinated through a single point of contact.",
  },
  {
    q: "How is student performance evaluated?",
    icon: "chart",
    a: "Through an initial assessment, topic-wise tests, practice tests, mock placement tests and a final assessment, all compared with the baseline.",
  },
  {
    q: "What reports does the college receive?",
    icon: "file",
    a: "Student-level score reports, batch-level analysis (strengths, gaps, improvement over baseline) and attendance records, shared with management and the placement department.",
  },
];

export const principles = [
  { title: "Evidence over assumption", text: "We measure where students start so that improvement is visible, not claimed." },
  { title: "Fit the institution", text: "No two colleges have the same students or calendar; programmes should not be identical either." },
  { title: "Practice builds confidence", text: "Students improve by solving problems under realistic conditions, not by watching slides." },
  { title: "Be transparent", text: "Colleges should always know what is being taught, by whom, and with what result." },
];

