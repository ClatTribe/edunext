import { XAT_FREE_SKIPS, XAT_SKIP_PENALTY, XAT_WRONG_PENALTY } from "../../lib/xatScoring";

// Text shared by the visible FAQ on /xat-score-calculator-2026 and its
// FAQPage structured data, so the two never drift apart.

export const XAT_FAQS: { q: string; a: string }[] = [
  {
    q: "How is the XAT 2027 score calculated?",
    a: `Each correct answer earns +1 mark. In Part 1 (Verbal & Logical Ability, Decision Making, and Quantitative Ability & Data Interpretation) each wrong answer deducts ${XAT_WRONG_PENALTY} marks. You can leave ${XAT_FREE_SKIPS} Part 1 questions unanswered without penalty; every unanswered question after that deducts ${XAT_SKIP_PENALTY.toFixed(2)} marks. Part 1 score = correct − 0.25 × wrong − 0.10 × (unattempted − 12, if above 0).`,
  },
  {
    q: "What is the negative marking in XAT 2027?",
    a: `Part 1 has −${XAT_WRONG_PENALTY} marks for every wrong answer and −${XAT_SKIP_PENALTY.toFixed(2)} marks for every unattempted question beyond the first ${XAT_FREE_SKIPS}. Part 2 (General Knowledge) has no negative marking.`,
  },
  {
    q: "How many questions can I leave unattempted in XAT 2027 without penalty?",
    a: `${XAT_FREE_SKIPS} questions in Part 1. This was raised from 8 in XAT 2026. From the 13th unattempted question onwards, each one costs ${XAT_SKIP_PENALTY.toFixed(2)} marks.`,
  },
  {
    q: "Is there negative marking in XAT General Knowledge?",
    a: "No. GK (Part 2) gives +1 for each correct answer and nothing is deducted for wrong or unattempted questions. GK is not counted in the XAT percentile; XLRI uses it at its own selection stage.",
  },
  {
    q: "Should I guess or skip a question in XAT 2027?",
    a: `Within the first ${XAT_FREE_SKIPS} skips, skipping costs nothing, so only answer when you can eliminate options. After ${XAT_FREE_SKIPS} skips, every further skip costs ${XAT_SKIP_PENALTY.toFixed(2)}. A pure guess among 5 options has an expected value of 0.2 × 1 − 0.8 × 0.25 = 0, so once you are past ${XAT_FREE_SKIPS} skips a guess is better on average than leaving the question blank, and eliminating even one option makes it clearly positive.`,
  },
  {
    q: "How do I use the EduNext XAT score calculator?",
    a: "Open your XAT candidate response sheet on the official portal, copy the link (or the whole page), paste it into the calculator, fill in your details and click Calculate. You get your section-wise score, Part 1 total, unattempted penalty, GK score and an estimated percentile.",
  },
  {
    q: "Is the XAT score calculator free?",
    a: "Yes. It is free to use. It asks for your name, phone, email and city so it can save your result and show where you stand against other test-takers on the leaderboard.",
  },
];

export const XAT_HOWTO_STEPS: { name: string; text: string }[] = [
  { name: "Open your response sheet", text: "Log in to the XAT portal and open your candidate response sheet once it is released." },
  { name: "Copy the link", text: "Copy the response sheet URL, or select the whole page (Ctrl+A) and copy it." },
  { name: "Paste and fill details", text: "Paste it into the EduNext XAT score calculator and fill in your name, phone, email, category and city." },
  { name: "Calculate", text: "Click Calculate & Save Score to see your section-wise score, Part 1 total with the XAT 2027 unattempted penalty applied, GK score and estimated percentile." },
];
