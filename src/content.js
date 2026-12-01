const item = (label, detail = "") => ({ label, detail });

export const content = {
  ui: {
    brand: "EAPIHS CampusVerse Defense",
    brandShort: "CampusVerse",
    editionTagline: "Grade 12 TVL-ICT · 3I's · November 2026",
    scrollCue: "Scroll or use arrow keys",
    sectionIndexLabel: "Sections",
    themeButton: "Display",
    themeButtonShort: "View",
    helpButton: "?",
    lowGraphicsButton: "Simple view",
    lowGraphicsButtonShort: "View",
    lowGraphicsOn: "Simple view on",
    lowGraphicsOff: "Simple view off",
    helpTitle: "Controls",
    close: "Close",
    helpLines: [
      "→ / ↓ / Space / PageDown — next section",
      "← / ↑ / PageUp — previous section",
      "1–9, 0 — jump to first ten sections",
      "F — fullscreen",
      "? — help"
    ],
    loadingTitle: "EAPIHS CampusVerse",
    loadingText: "Loading presentation",
    progressLabel: "Progress",
    skipLink: "Skip to content",
    presenterButton: "Presenter",
    presenterButtonShort: "Notes",
    presenterTitle: "Presenter notes",
    presenterSubtitle: "Private notes for presenters",
    presenterBack: "Back to slides",
    presenterPrint: "Print",
    presenterPrintNote: "Use browser print if needed.",
    presenterNotesHeading: "Speaker notes",
    presenterQaHeading: "Key boundaries",
    presenterQaIntro: "Keep answers inside the paper and documented evidence.",
    presenterUnverifiedHeading: "Not yet verified",
    presenterUnverifiedIntro: "State these clearly if asked.",
    presenterFooter: "CampusVerse defense · paper-aligned visual guide"
  },

  sections: [
    {
      id: "title",
      numeral: "01",
      eyebrow: "Research Defense",
      title: "EAPIHS CampusVerse and the Embedded EAP Portal",
      tagline: "An Integrated Campus and Learning Website Prototype",
      points: [
        "Grade 12 TVL-ICT · 3I's",
        "Emilia Ambalada Poblete Integrated High School",
        "Compoto · Blanco · Ogatis · Bangero",
        "Innovation Adviser: Cherry Lyn D. Norcio",
        "November 2026"
      ],
      notes: [
        "State the full official title.",
        "Identify the project as a prototype prepared for review, not an approved school system."
      ]
    },
    {
      id: "acknowledgment",
      numeral: "02",
      eyebrow: "Acknowledgment",
      title: "Acknowledgment",
      tagline: "Guidance and evaluation",
      points: [
        "Cherry Lyn D. Norcio — Innovation Adviser",
        "Sir Yvan Marco A. Reyes — ICT Coordinator and Evaluator",
        "Mrs. Marivic C. Canillo — Assistant Principal",
        "Mrs. Gina Marie G. Pinza — Principal IV",
        "School approval and signature lines remain blank"
      ],
      notes: [
        "Acknowledge guidance only as recorded in the paper.",
        "Do not present approval as granted."
      ]
    },
    {
      id: "overview",
      numeral: "03",
      eyebrow: "Project Overview",
      title: "Project Overview",
      tagline: "Two built components in one prototype",
      points: [
        "CampusVerse: integrated campus and student website prototype",
        "Embedded EAP Portal: bundled static school portal front door",
        "Cited learning resources and student tools",
        "Firebase-configured sign-in, profiles, and cloud study groups",
        "Prototype only · not an official live CMS/LMS"
      ],
      notes: [
        "Keep the distinction between CampusVerse and the embedded EAP Portal clear.",
        "State that the portal is bundled and static."
      ]
    },
    {
      id: "rationale",
      numeral: "04",
      eyebrow: "Rationale",
      title: "Rationale",
      tagline: "Why the project was proposed",
      points: [
        "School information is spread across separate places",
        "Students need cited, organized learning support",
        "Literature supports centralized, accessible school-web design",
        "Problem proposed from literature and local guidance",
        "No EAPIHS student survey was conducted"
      ],
      notes: [
        "The need is literature-based, not measured through an EAPIHS survey.",
        "Sources justify design direction, not measured outcomes."
      ]
    },
    {
      id: "objectives",
      numeral: "05",
      eyebrow: "Objectives",
      title: "Project Objectives",
      tagline: "Seven specific objectives",
      points: [
        "1. One web front door for school information and learning support",
        "2. Embedded EAP Portal as bundled prototype front door",
        "3. Cited learning materials with visible status labels",
        "4. Practice activities and planning tools without ranking",
        "5. Firebase-configured sign-in, profiles, and cloud study groups",
        "6. Basic privacy and security considerations documented",
        "7. Honest reporting of ready, draft, and pending parts"
      ],
      notes: [
        "Do not add objectives not documented in the paper."
      ]
    },
    {
      id: "methodology",
      numeral: "06",
      eyebrow: "Methodology",
      title: "Development Methodology",
      tagline: "Three stages",
      points: [
        "Pre-Implementation: identify need, plan structure, prepare materials",
        "Implementation: build portal, resources, tools, and Firebase features",
        "Post-Implementation: plan feedback, document, review after approval",
        "Built components: CampusVerse + Embedded EAP Portal",
        "Status labels kept visible throughout development"
      ],
      notes: [
        "Describe the process; do not claim deployment or approval."
      ]
    },
    {
      id: "timeline",
      numeral: "07",
      eyebrow: "Timeline",
      title: "12-Week Timeline",
      tagline: "Planned work and recorded status",
      points: [
        "Weeks 1–3: problem, guidance, observations, planning — Complete / sign-off pending",
        "Weeks 4–5: bundled portal and shared presentation — Complete",
        "Week 6: cited materials and safety guidance — Complete; drafts awaiting review",
        "Weeks 7–8: practice activities and planning tools — Complete",
        "Week 9: Firebase sign-in, profiles, cloud groups — Complete",
        "Week 10: review and correction — Complete",
        "Week 11: feedback planning — For approval",
        "Week 12: final checking and documentation — Complete"
      ],
      notes: [
        "Distinguish completed preparation from pending sign-off, review, or approval."
      ]
    },
    {
      id: "pre-implementation",
      numeral: "08",
      eyebrow: "Pre-Implementation",
      title: "Pre-Implementation",
      tagline: "Weeks 1–3",
      points: [
        "Week 1: identified problem and project direction — Complete",
        "Week 1: teacher guidance sought; school sign-off pending",
        "Week 2: observations and website structure planned — Complete",
        "Week 3: EAP Portal copy, resources, cost notes prepared — Complete",
        "No EAPIHS student survey conducted"
      ],
      notes: [
        "Keep the sign-off pending boundary explicit."
      ]
    },
    {
      id: "risk-management",
      numeral: "09",
      eyebrow: "Risk Management",
      title: "Risk Management",
      tagline: "Key risks and boundaries",
      points: [
        "Prototype mistaken for official system → clear prototype labels",
        "Draft content mistaken as verified → sources and teacher-review requirement",
        "Firebase mistaken as deployment approval → prototype/configured only",
        "Safety guidance mistaken as emergency service → urgent-help-first boundary",
        "Practice tools mistaken as rankings → local, practice-only scores",
        "Planned feedback mistaken as evidence → marked for approval"
      ],
      notes: [
        "Risks are managed by clear labels and boundaries."
      ]
    },
    {
      id: "implementation-post",
      numeral: "10",
      eyebrow: "Implementation and Post-Implementation",
      title: "Implementation and Post-Implementation",
      tagline: "Weeks 4–12 and after approval",
      points: [
        "Weeks 4–10: portal, resources, tools, Firebase, review — Complete",
        "Week 11: student and teacher feedback planning — For approval",
        "Week 12: final checking and documentation — Complete",
        "After approval: share website and collect voluntary feedback",
        "Each term: confirm content, review labels, maintain site"
      ],
      notes: [
        "Do not present post-approval activities as completed."
      ]
    },
    {
      id: "cost",
      numeral: "11",
      eyebrow: "Project Cost",
      title: "Project Cost and Fund Source",
      tagline: "Recorded implementation cost",
      points: [
        "We don't spend even a cent for implementing this project, and all the work is done.",
        "Recorded implementation expenditure: ₱0.00",
        "No assigned fund source",
        "Existing school devices, internet, and available tools",
        "Future hosting/domain/printing: quotation and school approval required"
      ],
      notes: [
        "State the exact recorded cost sentence as written in the paper.",
        "No fund source is assigned; future costs need quotation and school approval."
      ]
    },
    {
      id: "evaluation",
      numeral: "12",
      eyebrow: "Evaluation",
      title: "Monitoring and Evaluation",
      tagline: "Documented evidence and boundaries",
      points: [
        "Technical checks: 324/324 tests, 325-file build, campusverse-v3.10.26",
        "Signed school evaluation form: November 27, 2026",
        "Evaluator: Sir Yvan Marco A. Reyes",
        "Basic privacy and security considerations only",
        "No completed student survey or learning-outcome study",
        "Not a formal audit, DepEd approval, or deployment approval"
      ],
      notes: [
        "Separate technical prototype checks from school evaluation and pending feedback.",
        "The signed form is not a formal audit, endorsement, or deployment approval."
      ]
    },
    {
      id: "sustainability",
      numeral: "13",
      eyebrow: "Sustainability",
      title: "Project Sustainability",
      tagline: "After approval",
      points: [
        "School ownership and content verification",
        "Teacher/ICT review before official content publication",
        "Faculty details and consent confirmed before publication",
        "Termly updates: confirm, update, review, publish, record",
        "Firebase rules and deployment testing still needed",
        "Current prototype is not an institutional implementation"
      ],
      notes: [
        "Sustainability depends on review and school ownership, not a one-time launch."
      ]
    },
    {
      id: "references",
      numeral: "14",
      eyebrow: "References",
      title: "References",
      tagline: "Six supporting studies (2020–2026)",
      points: [
        "Grepon et al. (2022) — school information systems",
        "Gunawan et al. (2022) — school website content",
        "Johari et al. (2022) — digital communication and workload",
        "Lo et al. (2021) — teacher-informed learning resources",
        "Fithriyaningrum et al. (2022) — LMS accessibility issues",
        "Piller et al. (2021) — language barriers in school websites",
        "Sources support design direction only; no CampusVerse outcome claims"
      ],
      notes: [
        "Keep the reference set limited to the six documented sources."
      ]
    },
    {
      id: "appendices",
      numeral: "15",
      eyebrow: "Appendices",
      title: "Appendices",
      tagline: "Supporting records",
      points: [
        "Appendix A: Bundled demonstration flow",
        "Appendix B: Project evidence and status record",
        "Curriculum Vitae: to be supplied by each researcher",
        "Supporting records show evidence, boundaries, and pending items"
      ],
      notes: [
        "Appendices support the paper; they do not add approval or deployment claims."
      ]
    },
    {
      id: "demo-campusverse",
      numeral: "16",
      eyebrow: "Demonstration",
      title: "CampusVerse Demonstration",
      tagline: "Key areas to show",
      points: [
        "Today / dashboard",
        "Learning Library and cited article reader",
        "School Problem Solver and Crisis Contacts",
        "Practice Arcade and planning tools",
        "Study Groups, profile, install guide",
        "Show prototype labels and draft/status boundaries"
      ],
      notes: [
        "Demonstrate the actual application separately; keep slides as cues only."
      ]
    },
    {
      id: "demo-eap-portal",
      numeral: "17",
      eyebrow: "Demonstration",
      title: "Embedded EAP Portal Demonstration",
      tagline: "Bundled portal front door",
      points: [
        "Portal front door inside CampusVerse",
        "Admissions and Academics pages",
        "Directory and downloadable materials",
        "Accessibility statement page",
        "Placeholder school details clearly labeled",
        "Not an official live CMS/LMS or approved deployment"
      ],
      notes: [
        "End the portal walkthrough by naming pending confirmation and approval."
      ]
    },
    {
      id: "closing",
      numeral: "18",
      eyebrow: "Closing",
      title: "Closing",
      tagline: "Evidence, boundaries, and questions",
      points: [
        "Two built prototype components in one website",
        "Documented checks: 324/324 tests, 325-file build, signed evaluation form",
        "Pending: approval, teacher review, feedback, deployment testing",
        "Project is positioned to compete in scope and presentation; not proven better",
        "Questions welcome"
      ],
      notes: [
        "Keep the final claim boundary exact and answer only from documented evidence."
      ]
    }
  ],

  qaMap: [
    {
      question: "Is the project approved or deployed?",
      answer: "No. The project is a prototype prepared for review. Approval and signature lines remain blank, and no official deployment is claimed.",
      evidence: "Paper I, V, VIII",
      status: "Pending approval"
    },
    {
      question: "Was a student survey conducted?",
      answer: "No. The need is proposed from literature and local guidance. Student and teacher feedback are planned after approval.",
      evidence: "Paper III, VII, VIII",
      status: "Not completed"
    },
    {
      question: "What does the signed evaluation prove?",
      answer: "It documents school evaluation of the prototype, including basic privacy and security considerations. It is not a formal audit, DepEd endorsement, or deployment approval.",
      evidence: "Paper I, VII",
      status: "School evaluation"
    },
    {
      question: "How much did implementation cost?",
      answer: "Recorded implementation expenditure is ₱0.00. No fund source was assigned. Future hosting, domain, or printing would require quotation and school approval.",
      evidence: "Paper VI",
      status: "Documented"
    },
    {
      question: "Is Firebase fully deployed and tested?",
      answer: "Firebase sign-in, profiles, and cloud study groups were configured and used in the prototype. Production deployment, rules, indexes, and live multi-client testing are not claimed.",
      evidence: "Paper V, VII, VIII",
      status: "Prototype only"
    }
  ],

  unverified: [
    "School approval, signatures, or official deployment",
    "Teacher review of draft learning materials",
    "Completed student survey or learner feedback",
    "Firebase rules/indexes deployment and live multi-client testing",
    "Formal security audit or certification",
    "Improved grades, engagement, or learning outcomes",
    "Official faculty details, photos, or published school contacts",
    "Future hosting, domain, or printing costs"
  ]
};

export default content;
