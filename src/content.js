// Single source of truth for every word shown in the presentation.
// Edit copy here; scene and UI code only reads these values.
const card = (label, body, actionLabel, actionText) => ({ label, body, actionLabel, actionText });
const shot = name => `app-shots-current/${name}-1280.png`;
const reactions = (text, mood = "thinking") => [
  { companion: "moss", mood, threshold: 0.18, text }
];

const appScene = (name, pageId, set = "desk", device = "desktop", caption = "Current app screen") => ({
  id: "app-tour",
  pageId,
  screenshot: shot(name),
  screenNote: caption,
  device,
  set,
  deskRole: "sage600",
  companion: "moss",
  mood: "thinking",
  reactions: reactions(caption)
});

const gameScene = (name, pageId, caption) => appScene(name, pageId, "kiosk", "desktop", caption);

export const content = {
  ui: {
    brand: "CampusVerse · Innovation Defence",
    brandShort: "CampusVerse",
    editionTagline: "A scroll-driven paper defence · November 2026",
    scrollCue: "Scroll to read the full section",
    sectionIndexLabel: "Contents",
    appTourLabel: "App tour",
    chapterLabels: {
      IX: "App tour",
      X: "Practice games",
      XII: "Close"
    },
    themeButton: "Themes",
    themeButtonShort: "Theme",
    helpButton: "?",
    holdButton: "Hold scene",
    resumeButton: "Resume scene",
    themeTitle: "Theme",
    colourThemeTitle: "Colour theme",
    subjectLookTitle: "Subject look",
    followDevice: "Follow device",
    notesTitle: "Speaker notes",
    timerTitle: "Presenter timer",
    timerStart: "Start",
    timerPause: "Pause",
    timerReset: "Reset",
    lowGraphicsButton: "Graphics",
    lowGraphicsButtonShort: "Gfx",
    charactersButton: "Characters",
    charactersButtonShort: "Chars",
    lowGraphicsOn: "Low graphics: on",
    lowGraphicsOff: "Low graphics: off",
    helpTitle: "Presenter controls",
    close: "Close",
    sourceButtonPrefix: "Source",
    helpLines: [
      "→ / ↓ / Space / PageDown — next section",
      "← / ↑ / PageUp — previous section",
      "1–9, 0 — jump to the first ten contents entries",
      "T — theme picker   F — fullscreen",
      "P — presenter timer   N — speaker notes",
      "G — low graphics   R — hold scene   ? — help",
      "App-screen previews: click, Enter or Space to enlarge; Escape to close"
    ],
    notesUnavailable: "Use the slide text and the presenter Q&A map for this section.",
    timerRunning: "Running",
    timerPaused: "Paused",
    loadingTitle: "EAPIHS CampusVerse",
    loadingText: "Preparing the Renaissance stage",
    progressLabel: "Presentation progress",
    skipLink: "Skip to the current section",
    lowGraphicsSuggestion: "This device looks slow. Low graphics can help.",
    lowGraphicsSuggestionAccept: "Use low graphics",
    lowGraphicsSuggestionDismiss: "Not now",
    presenterButton: "Presenter kit",
    presenterButtonShort: "Kit",
    presenterTitle: "Presenter kit",
    presenterSubtitle: "Speaker notes, Q&A map and boundary list · November 2026",
    presenterBack: "Back to the defence",
    presenterPrint: "Print or save as PDF",
    presenterPrintNote: "Use your browser's print dialog and choose Save as PDF.",
    presenterNotesHeading: "Speaker notes",
    presenterQaHeading: "Q&A map",
    presenterQaIntro: "Short answers that keep prepared work separate from verified work.",
    presenterUnverifiedHeading: "Unverified work",
    presenterUnverifiedIntro: "Say these plainly if asked; do not describe them as passed checks.",
    presenterFooter: "CampusVerse innovation defence · local presentation evidence only"
  },

  sections: [
    {
      id: "opening",
      numeral: "00",
      eyebrow: "Innovation paper defence · Grade 12 TVL-ICT · 3I's",
      title: "EAPIHS CampusVerse and the Embedded EAP Portal",
      tagline: "An Integrated Campus and Learning Website Prototype",
      lead: "Learn Something New Every Day — one deliverable with (1) the CampusVerse campus/student website prototype and (2) the embedded EAP Portal front door.",
      points: [
        "Emilia Ambalada Poblete Integrated High School",
        "Research Adviser: Cherry Lyn D. Norcio",
        "Compoto · Blanco · Ogatis · Bangero",
        "November 2026 · built prototype components, not a school approval"
      ],
      cards: [
        card("What is built", "One deliverable: the campus/student website and the embedded EAP Portal front door.", "Paper §II", "Built for defence, not adopted; no live CMS/LMS, records or outcomes claimed."),
        card("Defence rule", "Prepared, draft and unverified work stay visibly separate.", "Paper §VIII", "Say “positioned to compete in scope and presentation,” never “proven better.”")
      ],
      notes: [
        "Open with the two components in one deliverable, then the three visible areas inside the experience, not with a feature list.",
        "Name the adviser as Cherry Lyn D. Norcio.",
        "State immediately that both are built prototype components prepared for review, not an approved school system or live school CMS/LMS."
      ]
    },
    {
      id: "contacts",
      numeral: "I",
      eyebrow: "Paper part one",
      title: "Project Contacts",
      tagline: "The people named in the revised paper",
      lead: "The paper names four proponents, the research adviser, the ICT Coordinator and the approving school authorities.",
      summary: [
        "Part I identifies Kyle Compoto, Johndy Jade Joel L. Blanco, Rihana Ogatis and Daniella Pauleen Bangero as the proponents, with Cherry Lyn D. Norcio as research adviser and Sir Yvan Marco A. Reyes as ICT Coordinator.",
        "It records the school authorities for the proposal path while leaving approval and signature lines blank, so no school endorsement is claimed.",
        "It records the signed WEB/APPLICATION DEVELOPMENT INNOVATION EVALUATION form dated 11/27, evaluated by Sir Yvan Marco A. Reyes.",
      ],
      cards: [
        card("Signed school evaluation", "Sir Yvan Marco A. Reyes evaluated the innovation form dated 11/27.", "Paper §I", "School evaluation evidence, not DepEd approval or a formal audit."),
        card("Approval path", "Assistant Principal Mrs. Marivic C. Canillo; Principal IV Mrs. Gina Marie G. Pinza.", "Paper §I", "Approval and signature lines remain blank placeholders in the paper.")
      ],
      scene: {
        id: "team-desk",
        desk: [
          { name: "Kyle Compoto", role: "Innovator · Project coordination and development of CampusVerse and the embedded EAP Portal" },
          { name: "Johndy Jade Joel L. Blanco", role: "Researcher · Research and documentation" },
          { name: "Rihana Ogatis", role: "Researcher and presentation support" },
          { name: "Daniella Pauleen Bangero", role: "Researcher and documentation support" },
          { name: "Cherry Lyn D. Norcio", role: "Research Adviser" },
          { name: "Sir Yvan Marco A. Reyes", role: "ICT Coordinator and evaluator" },
          { name: "Mrs. Marivic C. Canillo", role: "Assistant Principal" },
          { name: "Mrs. Gina Marie G. Pinza", role: "Principal IV" }
        ],
        reactions: reactions("Names and roles come from the paper.")
      },
      notes: [
        "Read the desk from left to right: proponents, adviser, ICT Coordinator, approving authorities.",
        "Use the full name Sir Yvan Marco A. Reyes when naming the ICT Coordinator and evaluator.",
        "Do not present any signature or school approval as complete."
      ]
    },
    {
      id: "summary",
      numeral: "II",
      eyebrow: "Paper part two",
      title: "Project Summary",
      tagline: "One deliverable, two built components",
      lead: "One deliverable contains the CampusVerse campus/student website prototype and the embedded EAP Portal, the school's LMS/portal front door; the website holds the learning workspace and Firebase-backed study-group features.",
      summary: [
        "Part II summarises one deliverable with two built prototype components: the CampusVerse campus and student website, and the embedded EAP Portal presented as the school's LMS/portal front door.",
        "The website carries the learning workspace, planning tools and Firebase-backed study groups, while the portal keeps school pages, contacts, directories and downloads in a bundled static copy.",
        "Firebase is used for supported sign-in and cloud study groups in the configured prototype; no EAPIHS-wide survey was completed.",
      ],
      cards: [
        card("Why", "Students, families and visitors currently have to check several separate places.", "Paper §II", "The project proposes one dependable first place; no EAPIHS-wide survey has been completed."),
        card("How", "Organise information, show sources, label drafts and keep real records outside.", "Paper §II", "The work is a prototype; unconfirmed details remain placeholders.")
      ],
      scene: {
        id: "five-needs",
        needs: ["Portal", "Learning", "Practice", "Planning", "Collaboration"],
        hub: "CampusVerse",
        reactions: reactions("Five routes, one campus website.")
      },
      notes: [
        "Use the two-component frame first: CampusVerse website and EAP Portal, then the workspace and Firebase-backed collaboration.",
        "Firebase supports sign-in and cloud study groups in the configured prototype; no live deployment is claimed.",
        "Do not claim that the school has adopted the site."
      ]
    },
    {
      id: "background",
      numeral: "III",
      eyebrow: "Paper part three",
      title: "Project Background and Rationale",
      tagline: "The need and the proposed response in one narrative",
      lead: "The paper proposes the need from recent literature and local guidance, not from a survey measured at EAPIHS.",
      summary: [
        "Part III describes the need for one dependable school front door and explains why CampusVerse pairs the campus and student website with the embedded EAP Portal.",
        "Gunawan and Piller describe thin school-web and parent-facing content, Grepon supports organised school information systems, Johari balances communication value with workload, Lo supports teacher-informed resources, and Fithriyaningrum makes accessibility duties concrete.",
        "These sources justify the design direction; they do not prove school approval, better grades, stronger engagement or superior performance.",
      ],
      cards: [
        card("What the paper proposes", "One campus/student website carries the learning workspace and Firebase-backed study groups.", "Paper §III", "The EAP Portal is a bundled static copy presented as the school's LMS/portal front door."),
        card("What the paper does not claim", "No school approval, measured learning gain or proven superiority follows from these sources.", "Paper · References", "None of the six numbered sources evaluated CampusVerse or EAPIHS.")
      ],
      scene: {
        id: "scattered-learning",
        scattered: ["Notice", "Chat tip", "Search result", "Task list", "Study room"],
        stamp: "PROPOSED",
        mergeLabel: "CampusVerse",
        safetyLabel: "Prototype boundaries",
        safetyDetail: "The reviewed sources do not describe this built student-facing site",
        reactions: reactions("Proposed is not the same as proven.")
      },
      notes: [
        "Say “proposed problem” because no student survey or interview has been gathered here.",
        "Use research to justify the design, not to claim measured success.",
        "Keep the prototype boundary clear before showing Firebase features."
      ]
    },
    {
      id: "gap",
      numeral: "III",
      eyebrow: "Paper part three · continued",
      title: "Background and Rationale",
      tagline: "How the response follows the need",
      lead: "The proposed response joins school information, learning support and Firebase-backed collaboration without moving real learner records into the prototype.",
      summary: [
        "Part III continues by explaining the response: one campus and student website carries the learning workspace and Firebase-backed study groups, with the EAP Portal bundled as the school's LMS/portal front door.",
        "Sir Yvan Marco A. Reyes gave local design guidance and evaluated the signed school form; the paper treats the form as school evaluation evidence, not published evidence or a formal audit.",
        "The deliverable is positioned to compete in scope and presentation, but no comparison study was run and no superiority claim is made.",
      ],
      cards: [
        card("Signed evaluation", "Sir Yvan Marco A. Reyes evaluated the innovation form dated 11/27.", "Paper §I and §VII", "This is school evaluation evidence, not a published study or a formal audit."),
        card("Claim boundary", "The design answer is two built components in one website with visible status labels.", "Paper §VII", "Say “positioned to compete in scope and presentation,” never “proven better.”")
      ],
      scene: {
        id: "scattered-learning",
        scattered: ["Notice", "Learning pages", "Firebase", "Study groups", "Response"],
        stamp: "PROPOSED",
        mergeLabel: "One deliverable",
        safetyLabel: "Prototype evidence",
        safetyDetail: "The signed form covers basic privacy and security considerations",
        reactions: reactions("A design response, not a measured result.")
      },
      notes: [
        "Treat this as the second page of Part III, not as a separate research-gap section.",
        "Keep literature, local guidance and evidence distinct; never turn them into a first-or-best claim.",
        "The signed form is school evaluation evidence, not a formal audit."
      ]
    },
    {
      id: "objectives",
      numeral: "IV",
      eyebrow: "Paper part four",
      title: "Project Objectives and Outputs",
      tagline: "Seven specific objectives and visible deliverables",
      lead: "The general objective is an accessible, low-cost campus website prototype that keeps built, reviewed and unverified claims separate.",
      summary: [
        "Part IV sets an accessible, low-cost campus website prototype for the school portal, cited resources, student tools and Firebase-backed collaboration.",
        "Seven specific objectives cover one front door, the bundled EAP Portal, cited reading, unranked practice and tools, Firebase sign-in with profiles and groups, documented privacy and security considerations, and honest reporting.",
        "The outputs are prototype artefacts and documented local checks; app condition is not classroom evidence, school approval or learning improvement.",
      ],
      objectives: [
        { title: "1. One front door", line: "Students, families and visitors reach school information and learning support." },
        { title: "2. EAP Portal", line: "Build and embed the bundled LMS/portal front-door prototype, separate from an official live CMS or approved deployment." },
        { title: "3. Cited reading", line: "Explainers show sources and draft status, with room for teacher review." },
        { title: "4. Practice and tools", line: "Games, calculator, planner, budget and notes stay unranked." },
        { title: "5. Firebase", line: "Sign-in, profiles and cloud study groups in the configured prototype." },
        { title: "6. Evaluation", line: "The signed school form covers basic privacy and security considerations." },
        { title: "7. Honest reporting", line: "Ready, draft and unverified parts are named plainly." }
      ],
      outputs: [
        "Campus/student website component",
        "EAP Portal component (bundled LMS/portal front door)",
        "22 cited learning explainers in draft status",
        "11 practice games and 13 safety guides",
        "Planner, budget, notes and calculator",
        "Firebase sign-in, profiles and cloud study groups",
        "Paper, source annotations, signed school evaluation form and reviewer materials"
      ],
      scene: {
        id: "objectives-outputs",
        general: "General objective",
        generalText: "An accessible, low-cost campus website prototype joining the school portal, cited resources, student tools and Firebase-backed collaboration, with built, reviewed and unverified claims kept separate.",
        shelfLabel: "Expected outputs",
        reactions: reactions("Seven objectives, all visible.")
      },
      notes: [
        "Do not read all seven objectives aloud; point to the pattern and name the two that matter most.",
        "Firebase functions are implemented in the configured prototype; rules and deployment still need testing.",
        "Use the exact output counts from the current app source."
      ]
    },
    {
      id: "methodology",
      numeral: "V",
      eyebrow: "Paper part five",
      title: "Project Methodology",
      tagline: "Pre-implementation · implementation · post-implementation",
      lead: "The work is described in three stages that share navigation, source rules, safety rules and status labels.",
      summary: [
        "Part V records three stages for the two built components: pre-implementation, implementation and post-implementation.",
        "Each stage records a time frame, activity, responsible person and deliverable, with a boundary beside each risk.",
        "The design difference is one place with visible sources and safety first; Philippine time, local-first work, reduced motion and source status are app-level habits, not classroom proof.",
        "The twelve-week build is prepared here, while school review, official content confirmation and user feedback remain pending.",
      ],
      timeline: [
        { weeks: "Week 1", title: "Identify problem and direction", state: "done", group: "pre" },
        { weeks: "Week 1", title: "Ask for teacher guidance", state: "ongoing", group: "pre" },
        { weeks: "Week 2", title: "Gather observations and plan website structure", state: "done", group: "pre" },
        { weeks: "Week 3", title: "Prepare EAP Portal copy, resources and cost notes", state: "done", group: "pre" },
        { weeks: "Weeks 4–5", title: "Prepare bundled portal and shared presentation", state: "done", group: "build" },
        { weeks: "Week 6", title: "Prepare cited materials and safety guidance", state: "ongoing", group: "build" },
        { weeks: "Weeks 7–8", title: "Develop practice activities and planning tools", state: "done", group: "build" },
        { weeks: "Week 9", title: "Connect Firebase sign-in and study groups", state: "done", group: "build" },
        { weeks: "Week 10", title: "Review both components and correct work", state: "done", group: "build" },
        { weeks: "Week 11", title: "Plan student and teacher feedback", state: "pending", group: "post" },
        { weeks: "Week 12", title: "Final checking and documentation", state: "done", group: "post" },
        { weeks: "After approval", title: "Share website and collect feedback", state: "pending", group: "post" },
        { weeks: "Each term", title: "Review content and status labels", state: "pending", group: "post" }
      ],
      risks: [
        { risk: "Portal copy mistaken for live CMS", solution: "Label as bundled prototype." },
        { risk: "Faculty details treated as real", solution: "Placeholders until school consent." },
        { risk: "Draft material seen as verified", solution: "Show sources; require named review." },
        { risk: "Firebase seen as deployment approval", solution: "Prototype label; form is not an audit." },
        { risk: "Safety guide seen as crisis service", solution: "Urgent help first; official services." },
        { risk: "Practice tools used for rankings", solution: "Local scores only; no leaderboards." },
        { risk: "Limited internet access", solution: "Keep reading available offline." },
        { risk: "Low uptake after launch", solution: "Announcements and guidance after approval." },
        { risk: "Feature overload delays build", solution: "Deliver core layers; report gaps." },
        { risk: "Feedback still pending", solution: "Plan survey and interview." }
      ],
      scene: {
        id: "workbench",
        railLabel: "Twelve-week plan",
        preLabel: "Pre-implementation",
        buildLabel: "Implementation",
        doneLabel: "Done",
        pendingLabel: "Pending",
        risksTitle: "Ten risk pairs",
        riskColumn: "Risk",
        solutionColumn: "Solution",
        reactions: reactions("Build the layers. Label the limits.")
      },
      notes: [
        "Describe the two components in deck order: the website workspace, the EAP Portal pages, then the games.",
        "Use the twelve-week rail to show completed build work and pending approval.",
        "Do not imply official school deployment or verified Firebase rules."
      ]
    },
    {
      id: "beneficiaries",
      numeral: "V",
      eyebrow: "Paper part five · pre-implementation",
      title: "Pre-Implementation Stage",
      tagline: "Problem, local guidance and plan",
      lead: "Weeks 1–3 identify the need, seek teacher guidance, plan the two built components and prepare the cost position.",
      summary: [
        "Part V begins with pre-implementation work: identifying the problem with teacher guidance, gathering observations, planning the website structure and preparing EAP Portal material and cost notes.",
        "The intended readers are students, families, visitors and teachers; Firebase supports study-group collaboration in the configured prototype.",
        "These are prototype functions, not school-wide accounts; no parent dashboard, live teacher workspace or official records system was built.",
      ],
      cards: [
        card("Student path", "Read, practise, plan, check sources and install the site.", "Paper §V", "The EAP Portal remains a bundled prototype front door."),
        card("Firebase path", "Use supported sign-in and cloud study groups in the configured prototype.", "Paper §V", "Rules, indexes and deployment still need testing.")
      ],
      scene: {
        id: "team-desk",
        desk: [
          { name: "Problem", role: "Defined from sources" },
          { name: "Signed evaluation", role: "Basic privacy and security criteria" },
          { name: "Structure", role: "Website and portal plan" },
          { name: "Collaboration", role: "Firebase-backed study groups" }
        ],
        reactions: reactions("Plan first, then label the limits.")
      },
      notes: [
        "Use “configured prototype” rather than “deployed system.”",
        "The signed form is school evaluation evidence, not a formal audit.",
        "Families benefit as readers; no parent-only area was built."
      ]
    },
    {
      id: "risk",
      numeral: "V",
      eyebrow: "Paper part five · risk management",
      title: "Risk Management",
      tagline: "Name the risk, then name the boundary",
      lead: "The largest risks are mistaken identity and mistaken authority: a prototype can look official before it is reviewed.",
      summary: [
        "Part V names mistaken identity and mistaken authority as the largest risks because a prototype can look official before it has been reviewed.",
        "The EAP Portal is labelled as a bundled copy, faculty details stay placeholders, learning pages keep draft labels and sources, and Firebase use is labelled as prototype-level implementation.",
        "Practice tools carry local practice results with no ranking, and the signed form records basic privacy and security considerations.",
      ],
      risks: [
        { risk: "EAP Portal mistaken for live CMS/LMS", solution: "Bundled-prototype label." },
        { risk: "Faculty details treated as real", solution: "Placeholders until consent." },
        { risk: "Articles treated as verified", solution: "Draft status and sources." },
        { risk: "Firebase mistaken for approval", solution: "Prototype label; form is not an audit." },
        { risk: "Role labels mistaken for accounts", solution: "Prototype roles only." },
        { risk: "Safety advice treated as complete", solution: "Urgent help first, official services." },
        { risk: "Games treated as rankings", solution: "No ranks, ratings or leaderboards." },
        { risk: "Too many features delay work", solution: "Core layers first; gaps stated." }
      ],
      cards: [
        card("Evaluation boundary", "The signed form records basic privacy and security considerations.", "Paper §V", "It does not certify an absolute security claim or deployment approval."),
        card("Safety boundary", "Emergency guidance comes before ordinary troubleshooting.", "Paper §III", "The solver is keyword-based and limited; it is not a crisis monitor.")
      ],
      scene: {
        id: "workbench",
        railLabel: "Risk pairs",
        preLabel: "Identity risks",
        buildLabel: "Prototype risks",
        doneLabel: "Mitigated in build",
        pendingLabel: "Review pending",
        risksTitle: "Eight risk pairs",
        riskColumn: "Risk",
        solutionColumn: "Boundary",
        reactions: reactions("Every risk has a label.")
      },
      notes: [
        "Lead with mistaken authority, not with technical bugs.",
        "Do not claim absolute security; name the signed form’s basic privacy and security scope.",
        "Mention that Firebase rules, indexes and deployment testing remain outside recorded evidence."
      ]
    },
    {
      id: "timeline",
      numeral: "V",
      eyebrow: "Paper part five · implementation and post-implementation",
      title: "Implementation and Post-Implementation",
      tagline: "Twelve-week build, review still pending",
      lead: "Weeks 4–12 build the two components, connect Firebase, review the work and prepare documentation; post-implementation review awaits approval.",
      summary: [
        "Part V continues with implementation: Weeks 4–5 prepare the bundled portal and shared presentation, Week 6 prepares cited material and safety guidance, and Weeks 7–8 develop the practice activities and planning tools.",
        "Week 9 connects Firebase, Week 10 reviews both components, and Weeks 11–12 plan feedback and finish documentation; the deliverable is prepared, not school approved.",
        "Post-implementation review, official content confirmation and voluntary user feedback remain planned after approval.",
      ],
      timeline: [
        { weeks: "Weeks 4–5", title: "Prepare bundled portal and shared presentation", state: "done", group: "build" },
        { weeks: "Week 6", title: "Prepare cited materials and safety guidance", state: "ongoing", group: "build" },
        { weeks: "Weeks 7–8", title: "Develop practice activities and planning tools", state: "done", group: "build" },
        { weeks: "Week 9", title: "Connect Firebase sign-in and study groups", state: "done", group: "build" },
        { weeks: "Week 10", title: "Review both components and correct work", state: "done", group: "build" },
        { weeks: "Week 11", title: "Plan student and teacher feedback", state: "pending", group: "post" },
        { weeks: "Week 12", title: "Final checking and documentation", state: "done", group: "post" },
        { weeks: "After approval", title: "Share website and collect feedback", state: "pending", group: "post" },
        { weeks: "Each term", title: "Review content and status labels", state: "pending", group: "post" }
      ],
      cards: [
        card("Completed", "The build layers and paper documentation are prepared.", "Paper §V", "“Complete” means prepared in this workspace, not school approved."),
        card("Pending", "Approval, official content confirmation and user feedback.", "Paper §V", "Do not move pending work into the complete column during the defence.")
      ],
      scene: {
        id: "workbench",
        railLabel: "Twelve-week plan",
        preLabel: "Implementation",
        buildLabel: "Post-implementation",
        doneLabel: "Built in workspace",
        pendingLabel: "After approval",
        risksTitle: "Delivery boundary",
        riskColumn: "Work",
        solutionColumn: "Status",
        reactions: reactions("Prepared build, pending review.")
      },
      notes: [
        "Point to the rail and state that build work is complete while approval and feedback are not.",
        "Never convert a planned survey into completed evidence.",
        "Keep the wording “for approval,” not “approved.”"
      ]
    },
    {
      id: "cost",
      numeral: "VI",
      eyebrow: "Paper part six",
      title: "Project Cost",
      tagline: "No implementation spending",
      lead: "We don't spend even a cent for implementing this project, and all the work is done.",
      summary: [
        "Part VI gives the cost position in paragraph form for the two built components: CampusVerse and the embedded EAP Portal.",
        "The group used devices, internet access and free or already available tools in the school setting, so implementation spending so far is ₱0.00. We don't spend even a cent for implementing this project, and all the work is done.",
        "No fund source is claimed. Hosting, a public domain for the EAP Portal, and printing remain uncommitted and would need a real quotation and school approval.",
      ],
      scene: {
        id: "zero-cost",
        total: "₱0 spent",
        totalLabel: "Implementation spending",
        freeLabel: "Free or available tools",
        deviceLabel: "Existing devices",
        approvalLabel: "Approval gate",
        approvalText: "No new paid commitment",
        reactions: reactions("No cent spent. No price invented.")
      },
      notes: [
        "Say exactly: “We don't spend even a cent for implementing this project, and all the work is done.”",
        "Do not call the project permanently free; future optional costs still need quotations and approval.",
        "Do not mention a fund source, a paid vendor or a fabricated total."
      ]
    },
    {
      id: "monitoring",
      numeral: "VII",
      eyebrow: "Paper part seven",
      title: "Project Monitoring and Evaluation",
      tagline: "App condition is not student learning",
      lead: "The evaluation plan asks whether the site is clear, useful, reachable and honest about limits; recorded checks describe the prototype only.",
      summary: [
        "Part VII asks whether the site is clear, useful, reachable and honest about its limits.",
        "Local checks record app condition only: 324/324 passing tests, a 325-file published build, and the campusverse-v3.10.26 service worker.",
        "A signed school evaluation form exists, but no completed student survey or learning-outcome study exists, so the prototype is positioned to compete in scope and presentation rather than proven better.",
      ],
      criteria: [
        { station: "Functionality and reliability", status: "Signed school evaluation" },
        { station: "Design", status: "Signed school evaluation" },
        { station: "Innovation and technical quality", status: "Signed school evaluation" },
        { station: "Basic privacy and security considerations", status: "Signed school evaluation" },
        { station: "Achievement of objectives", status: "Signed school evaluation" },
        { station: "Student feedback", status: "After approval — not in the signed form" }
      ],
      stillToProve: [
        "Student survey and interview",
        "Named content reviewer",
        "School approval of official content",
        "Firebase rules and deployment testing",
        "Formal audit and classroom outcomes"
      ],
      cards: [
        card("What checks mean", "They describe app condition in this workspace.", "Paper §VII", "They do not prove learning, acceptance, a formal audit or deployment approval."),
        card("What comes next", "Ask about clarity, usefulness and navigation after approval.", "Paper §VII", "Negative findings must be reported honestly; no success standard has been measured.")
      ],
      scene: {
        id: "evidence-observatory",
        tally: "324/324 · 325 files · v3.10.26",
        stationCount: "Six focus areas",
        stillLabel: "Still to prove",
        reactions: reactions("Checks are not learning outcomes.")
      },
      notes: [
        "Separate the app check counts from any human evaluation every time they are mentioned.",
        "Never turn the signed form’s basic privacy and security criteria into a formal audit claim.",
        "The planned survey asks about clarity, usefulness and navigation only."
      ]
    },
    {
      id: "sustainability",
      numeral: "VIII",
      eyebrow: "Paper part eight",
      title: "Project Sustainability",
      tagline: "School ownership, review, repeatable updates",
      lead: "Sustainability depends on school ownership, accurate content, careful review and updates each term rather than a one-time launch.",
      summary: [
        "Part VIII makes sustainability depend on school ownership, accurate content, careful review and updates each term rather than a one-time launch.",
        "After approval, the group would share the website, gather short feedback with teacher and ICT guidance, and follow a confirm–update–review–publish–record cycle.",
        "The EAP Portal copy and faculty details remain placeholders until the school confirms official information; Firebase labels stay prototype-level.",
      ],
      handover: [
        "School ownership",
        "Named content review",
        "Termly boundary check",
        "School-event sharing",
        "Evidence handover"
      ],
      cards: [
        card("EAP Portal copy", "Official changes must be copied and published deliberately.", "Paper §VIII", "Faculty names, positions, departments and photos stay placeholders until confirmed with consent."),
        card("Firebase-backed groups", "Shown as configured prototype functions.", "Paper §VIII", "Rules, indexes and deployment testing remain outside recorded evidence.")
      ],
      scene: {
        id: "handover-library",
        handoverLabel: "Handover records",
        ownershipLabel: "School ownership",
        reviewLabel: "Named review",
        privacyLabel: "Termly check",
        eventLabel: "School sharing",
        finalLabel: "Evidence, not claims",
        reactions: reactions("Hand over records, not promises.")
      },
      notes: [
        "End on ownership and repeatable review, not a promise of future grades.",
        "Say plainly that learner feedback has not happened yet; feedback is planned after approval.",
        "Ask for review and approval rather than assuming implementation has begun."
      ]
    },
    {
      id: "evidence",
      numeral: "",
      eyebrow: "Paper references",
      title: "References",
      tagline: "Six verified 2020–2026 sources",
      lead: "The paper cites six recent sources to justify the design direction and names the limits of what they support.",
      points: [
        "Grepon et al. for organised school information systems",
        "Gunawan and Piller for thin school-web and parent-facing content",
        "Johari for communication value and workload",
        "Lo for teacher-informed learning resources",
        "Fithriyaningrum for accessibility duties",
        "No source evaluated CampusVerse or EAPIHS"
      ],
      cards: [
        card("Six numbered sources", "The full annotated bibliography stays in the paper; speaker notes give the six-source fit.", "Paper · References", "Grepon, Gunawan, Johari, Lo, Fithriyaningrum and Piller are the only numbered sources."),
        card("Claim boundary", "The sources justify design, not approval, security, learning gain or superiority.", "Paper · References", "No source measured CampusVerse outcomes or student results.")
      ],
      scene: {
        id: "evidence-observatory",
        tally: "2020–2026 source set",
        stationCount: "Six numbered sources",
        stillLabel: "Not proven by sources",
        reactions: reactions("Cite the sources. Name the limit.")
      },
      notes: [
        "Use the exact six-source bibliography from the paper.",
        "Name the fit: Grepon for school information systems; Gunawan and Piller for school-web content; Johari for communication; Lo for resources; Fithriyaningrum for accessibility.",
        "Do not say any source proves approval, security, learning gains or superiority."
      ]
    },
    {
      id: "conclusion",
      numeral: "",
      eyebrow: "Paper appendices",
      title: "Appendices and Curriculum Vitae",
      tagline: "Demonstration flow, reviewer pack and CV placeholder",
      lead: "The appendices collect the bundled demonstration flow and reviewer material, while the CV section remains a placeholder for each proponent to supply.",
      points: [
        "Appendix A holds the nine-step bundled demonstration flow",
        "Appendix B holds the reviewer and key-points pack",
        "Curriculum vitae entries remain to be supplied by the proponents",
        "No appendix adds deployment approval, signatures or a formal audit"
      ],
      cards: [
        card("Demonstration flow", "The walkthrough ends at bundled accessibility-statement.html.", "Appendix A", "This is a local prototype path, not an official school policy or deployment."),
        card("Reviewer pack", "Signed school evaluation and speaker scripts stay separate from the deck.", "Appendix B", "No evaluator score or formal audit is included.")
      ],
      scene: {
        id: "thank-you",
        mark: "Appendices",
        line: "Evidence, not claims",
        reactions: reactions("Show the records. Name the limits.")
      },
      notes: [
        "Use this slide only if the panel asks about appendices or supporting records.",
        "Keep the CV section as a placeholder until each proponent supplies a real entry.",
        "Do not present the signed form as a formal audit."
      ]
    },

    // IX — current app tour. The embedded EAP Portal closes the workspace walkthrough before the games.
    {
      id: "tour-today", chapter: "IX", numeral: "01", eyebrow: "App tour · dashboard", title: "Today",
      tagline: "The daily starting dashboard", lead: "Today gathers navigation, the Philippine-time clock, greeting, daily entry points and shortcuts into one calm dashboard.",
      points: ["PHT clock and greeting", "Direct routes to library, tools and portal", "Install and More menu are reachable here"],
      cards: [card("Local-first", "Reading and planning work without a network call.", "Paper §V", "Shared rooms use Firebase when configured; local work stays in this browser.")],
      scene: appScene("today", "home", "desk", "desktop", "Current Today dashboard"),
      notes: [
        "Start at Today: it is the daily entry point, not an admin page.",
        "Point to the PHT clock and direct routes; install and More are reachable here.",
        "Local work stays in this browser; shared rooms use Firebase only when configured."
      ]
    },
    {
      id: "tour-library", chapter: "IX", numeral: "02", eyebrow: "App tour · learning library", title: "Learning Library",
      tagline: "Cited reading with visible status", lead: "The library holds 22 original explainers, five guided study paths, source links and explicit draft labels.",
      points: ["22 explainers in editorial-draft status", "45 public source links checked 2026-10-27", "10 hidden candidate entries checked 2026-11-12"],
      cards: [card("Status rule", "A working link is not fact checking.", "Paper §VII", "A verified badge needs a named reviewer and review date.")],
      scene: appScene("library", "library", "shelf", "desktop", "Current Learning Library"),
      notes: [
        "The library holds 22 draft explainers, five guided paths and visible source links.",
        "A checked link is not fact checking; a verified badge needs a named reviewer and date.",
        "Keep the 45 checked source links and 10 hidden candidates in their recorded statuses."
      ]
    },
    {
      id: "tour-article", chapter: "IX", numeral: "03", eyebrow: "App tour · article reader", title: "Article Reader",
      tagline: "Reading, sources and citation tools", lead: "An article page shows the explanation, source list, draft status, related reading and citation copying in one reader.",
      points: ["APA formatting from the source registry", "Related explainers and study paths", "Status stays editorial draft until named review"],
      cards: [card("Evidence boundary", "Source visibility is not specialist approval.", "Paper · References", "The reader never upgrades a draft by itself.")],
      scene: appScene("article", "article", "shelf", "desktop", "Current article reader with source panel"),
      notes: [
        "Show how an article keeps its explanation, source list and draft label together.",
        "APA formatting comes from the source registry; no author or date is invented.",
        "The reader never upgrades draft status by itself."
      ]
    },
    {
      id: "tour-solver", chapter: "IX", numeral: "04", eyebrow: "App tour · safety", title: "School Problem Solver",
      tagline: "Urgent guidance before study tips", lead: "The solver handles everyday school problems with 13 safety-first guides and Philippine contact wording.",
      points: ["Emergency-first ordering", "Keyword-based and deliberately limited", "No diagnosis, repair of hazards or crisis monitoring"],
      cards: [card("Safety first", "Urgent language suppresses ordinary troubleshooting.", "Paper §III", "It does not replace a teacher, counsellor, technician or emergency service.")],
      scene: appScene("solver", "solver", "kiosk", "phone", "Current safety-first solver"),
      notes: [
        "Emergency guidance is ordered before ordinary study tips.",
        "The classifier is keyword-based and limited; it is not a crisis monitor.",
        "Do not suggest repair of hazards; send urgent cases to official help."
      ]
    },
    {
      id: "tour-emergency", chapter: "IX", numeral: "05", eyebrow: "App tour · contacts", title: "Crisis Contacts",
      tagline: "Philippine-first support routes", lead: "A dedicated contacts page keeps emergency and support routes close to the solver without pretending to be a crisis service.",
      points: ["911, NCMH and Hopeline wording", "Responsible-adult escalation", "Contact details still need school confirmation"],
      cards: [card("Clear boundary", "No automatic dialling and no complete emergency detection.", "Paper §III", "Official PH source records remain separate from the article source registry.")],
      scene: appScene("emergency", "emergency", "kiosk", "phone", "Current crisis and support contacts page"),
      notes: [
        "Use this slide for localised Philippine support wording, not automatic dialling.",
        "Contact details still need school confirmation, so do not read them as verified school contacts.",
        "Say it does not replace a teacher, counsellor, technician or emergency service."
      ]
    },
    {
      id: "tour-arcade", chapter: "IX", numeral: "06", eyebrow: "App tour · practice", title: "Practice Arcade",
      tagline: "Eleven games, no rankings", lead: "The arcade gathers eleven distinct practice games with local progress and no ranks, ratings or leaderboards.",
      points: ["Ten practice games plus Canteen Crew", "Playable solo and through study rooms", "Scores stay practice-only"],
      cards: [card("Design rule", "No public player pages or measured improvement.", "App note — not paper evidence", "Chess levels are practice descriptions, not Elo or FIDE ratings.")],
      scene: appScene("arcade", "arcade", "kiosk", "desktop", "Current Practice Arcade"),
      notes: [
        "The eleven games are practice activities, not assessment instruments.",
        "Scores stay local; no ranks, ratings, public player pages or leaderboards exist.",
        "Chess levels are practice descriptions, not Elo or FIDE ratings."
      ]
    },
    {
      id: "tour-planner", chapter: "IX", numeral: "07", eyebrow: "App tour · planning", title: "Planner, Budget and Notes",
      tagline: "Local organisation tools", lead: "The planner page holds Tasks, Budget and Notes tabs for local planning, a source-linked ledger and a sanitised notes studio.",
      points: ["Tasks use Philippine calendar dates", "Budget is a planning ledger, not financial advice", "Notes stay in this browser with export options"],
      cards: [card("Privacy", "No CDN, analytics or third-party script.", "App note — not paper evidence", "Budget and notes use localStorage; no bank or wallet connection exists.")],
      scene: appScene("planner", "planner", "desk", "desktop", "Current Planner with Tasks, Budget and Notes"),
      notes: [
        "Tasks use Philippine calendar dates; Budget and Notes are local planning tools.",
        "Budget is a source-linked ledger, not financial advice or a wallet connection.",
        "Notes stay in this browser; exports are for the student's own copy."
      ]
    },
    {
      id: "tour-groups", chapter: "IX", numeral: "08", eyebrow: "App tour · study groups", title: "Study Groups",
      tagline: "Channel-style rooms", lead: "Study groups are Discord-inspired text rooms with join codes, study channels and a Play together flow.",
      points: ["Rooms are text-only; no video call", "Local prototype mirror covers same-browser tabs only", "Recall cards stay in this browser"],
      cards: [card("Boundary", "No live two-client proof here.", "App note — not paper evidence", "Firestore rules and indexes still need deployment and testing.")],
      scene: appScene("groups", "groups", "bridge", "desktop", "Current Study Groups page"),
      notes: [
        "Study groups are text-only channel rooms with join codes and a Play together flow.",
        "The local mirror covers same-browser tabs only; do not call it a two-client proof.",
        "Recall cards are local and are never shared to Firestore or chat."
      ]
    },
    {
      id: "tour-chat", chapter: "IX", numeral: "09", eyebrow: "App tour · chat", title: "Room Chat",
      tagline: "Study channels, not social feeds", lead: "Full-screen chat uses the same room channels, with keyboard-operable controls and shared play activities.",
      points: ["Messages belong under room messages", "No rankings, ratings or public profiles", "Recall cards are local and never shared"],
      cards: [card("Moderation boundary", "Prototype mode is local-only and not security-tested.", "App note — not paper evidence", "Do not describe it as production authentication or backup.")],
      scene: appScene("group-chat", "group-chat", "bridge", "phone", "Current channel-style room chat"),
      notes: [
        "Full-screen chat reuses the same channels; it is not a social feed.",
        "Messages belong under room messages; no rankings, ratings or public profiles are attached.",
        "Prototype mode is local-only and not security-tested."
      ]
    },
    {
      id: "tour-calculator", chapter: "IX", numeral: "10", eyebrow: "App tour · tool", title: "Calculator",
      tagline: "A safe expression tool", lead: "The calculator uses a tokenizer and parser rather than dynamic code execution for user input.",
      points: ["No eval or Function for expressions", "Keyboard-operable controls", "Part of the student workspace"],
      cards: [card("Security rule", "User-controlled expressions never become code.", "App note — not paper evidence", "This is a browser security invariant, not a security audit claim.")],
      scene: appScene("calculator", "calculator", "desk", "phone", "Current calculator page"),
      notes: [
        "The calculator uses a tokenizer and parser, not eval or Function.",
        "This is a browser security invariant in the build, not a formal audit claim.",
        "It sits in the student workspace beside the planner and notes tools."
      ]
    },
    {
      id: "tour-companions", chapter: "IX", numeral: "11", eyebrow: "App tour · companions", title: "Animated Companions",
      tagline: "Scripted study illustrations", lead: "Four companions react to presentation progress and app moments with scripted hints, never live advice.",
      points: ["Moss, Pip, Lumen and Juniper", "No therapy, diagnosis or live AI", "Hints do not give away answers"],
      cards: [card("Clear role", "Characters make the interface legible.", "Paper §IV", "They are not helpers, counsellors or automated graders.")],
      scene: appScene("companions", "companions", "table", "desktop", "Current companions page"),
      notes: [
        "The four companions are scripted illustrations that make the interface legible.",
        "They are not live AI, therapy, diagnosis, counsellors or automated graders.",
        "Hints do not give away answers."
      ]
    },
    {
      id: "tour-strands", chapter: "IX", numeral: "12", eyebrow: "App tour · strands", title: "Strands and Well-being",
      tagline: "Four separate tabs", lead: "The hub separates Well-being, ICT help, Citizenship and Strand tools. Shown as prepared app functionality outside the paper's stated output list, not paper evidence.",
      points: ["Generic strand list, not an approved EAPIHS list", "Official health videos are links, not embeds", "Well-being prompts are study aids, not counselling"],
      cards: [card("Hazard rule", "Hazard flows are terminal and emergency-first.", "App note — not paper evidence", "No repair, disassembly or unsafe troubleshooting instruction is given. This stop is outside the paper's output list.")],
      scene: appScene("strands", "strands", "shelf", "desktop", "Current Strands and Well-being hub"),
      notes: [
        "This is prepared app functionality outside the paper's stated output list.",
        "The four tabs are separate; the generic strand list is not an approved EAPIHS list.",
        "Health videos are links, not embeds; hazard flows are terminal and emergency-first."
      ]
    },
    {
      id: "tour-assistant", chapter: "IX", numeral: "13", eyebrow: "App tour · assistant", title: "Study Assistant",
      tagline: "Retrieval-augmented prompting", lead: "The assistant page is shown as prepared app functionality outside the paper's stated output list; urgent safety guidance comes before any model call.",
      points: ["Provider keys stay server-side", "Prepared notes are keyword-retrieved; they are not teacher-approved", "English or Filipino answers are possible"],
      cards: [card("No live claim", "Live Gemini is not verified here; a configured key would be required.", "App note — not paper evidence", "Do not claim fine-tuning, browsing, full localisation or a verified policy database. This stop is outside the paper's output list.")],
      scene: appScene("assistant", "assistant", "desk", "desktop", "Current Study Assistant page"),
      notes: [
        "This is also outside the paper's output list; show it as prepared functionality only.",
        "Urgent safety guidance runs before any model call; prepared notes are keyword-retrieved, not teacher-approved.",
        "Live Gemini is not verified here; a configured server-side key would be required."
      ]
    },
    {
      id: "tour-references", chapter: "IX", numeral: "14", eyebrow: "App tour · references", title: "References",
      tagline: "Source list and citation help", lead: "The references page mirrors the registered source list and explains how to cite the app without collecting data.",
      points: ["Uses the existing source registry", "Copy buttons only use the clipboard", "No network request and no personal data"],
      cards: [card("Status rule", "“Link checked” stays distinct from fact checking.", "App note — not paper evidence", "No author, date, DOI or reviewer is invented.")],
      scene: appScene("references", "references", "shelf", "desktop", "Current References and citations page"),
      notes: [
        "This page mirrors the registered source list and explains how to cite the app.",
        "“Link checked” remains distinct from fact checking or endorsement.",
        "Copy buttons use only the browser clipboard; the page collects no data and makes no request."
      ]
    },
    {
      id: "tour-profile", chapter: "IX", numeral: "15", eyebrow: "App tour · profile", title: "Private Profile",
      tagline: "Owner-only profile view", lead: "The profile page shows the student's local or signed-in identity and progress without public player pages.",
      points: ["Avatar upload is the only Storage path", "Prototype profile is local-only", "No public reports or rankings"],
      cards: [card("Live-status boundary", "Firebase rules still need deployment and testing.", "App note — not paper evidence", "Do not claim verified two-client behaviour or a formal audit.")],
      scene: appScene("profile", "profile", "desk", "phone", "Current private profile page"),
      notes: [
        "The profile is a private local or signed-in view with no public player page.",
        "Avatar upload is the only Storage path in the intended model.",
        "Firebase rules still need deployment and testing; do not claim verified two-client behaviour."
      ]
    },
    {
      id: "tour-install", chapter: "IX", numeral: "16", eyebrow: "App tour · install", title: "Install Guide",
      tagline: "Return visits without a paid platform", lead: "The install guide explains how to add CampusVerse to a phone or computer and what works offline after first load.",
      points: ["PWA metadata and service worker", "Local reading after first load", "Official app listing is not claimed"],
      cards: [card("Cache boundary", "Only same-origin assets are cached.", "App note — not paper evidence", "The service worker does not cache Firebase or cross-origin responses.")],
      scene: appScene("install", "install", "kiosk", "desktop", "Current Install Guide"),
      notes: [
        "The install guide explains return visits without a paid platform.",
        "Local reading works after first load through same-origin service-worker caching.",
        "No official app listing or cross-origin caching is claimed."
      ]
    },
    {
      id: "tour-portal", chapter: "IX", numeral: "17", eyebrow: "App tour · EAP Portal front door", title: "EAP Portal",
      tagline: "The bundled LMS/portal front door", lead: "The EAP Portal opens inside CampusVerse as a preserved campus site with prospectus-style pages, school directories, contacts and downloads, all in a bundled 59-page static copy.",
      points: ["Component 2: bundled copy inside CampusVerse", "Presented as the school's LMS/portal front door", "Opened from Today and the More menu; details remain placeholders"],
      cards: [card("Boundary", "A bundled static copy, not the official live CMS, a deployed LMS or an approved publication.", "Paper §V", "Official content must be confirmed and published deliberately.")],
      scene: appScene("portal", "portal", "desk", "desktop", "Current EAP Portal landing page (LMS/portal front door)"),
      notes: [
        "Introduce Component 2 as the bundled EAP Portal front door inside CampusVerse.",
        "It is a 59-page static copy with prospectus-style pages, not the official live CMS or a deployed LMS.",
        "Official content must be confirmed and published deliberately."
      ]
    },
    {
      id: "tour-portal-admissions", chapter: "IX", numeral: "18", eyebrow: "App tour · EAP Portal admissions", title: "Portal Admissions",
      tagline: "Enrolment steps with placeholders", lead: "The bundled admissions page explains the order of enrolment steps, requirements, dates and links to forms, while keeping official school details as bracketed placeholders.",
      points: ["Four published enrolment steps", "Requirements and dates remain placeholders", "Links to Forms and Downloads and the FAQ"],
      cards: [card("Portal content", "This is a bundled static copy of the school prospectus page, not a live application or approved admissions notice.", "Paper §V", "No phone number, email, office hour or school date is invented.")],
      scene: appScene("portal-admissions", "portal-admissions", "desk", "desktop", "Current bundled EAP Portal admissions page"),
      notes: [
        "Walk through the four enrolment steps only as the bundled prospectus copy.",
        "Requirements and dates are bracketed placeholders; no phone, email or office hour is invented.",
        "The page links to Forms and Downloads and the FAQ, but it is not a live application."
      ]
    },
    {
      id: "tour-portal-learning", chapter: "IX", numeral: "19", eyebrow: "App tour · EAP Portal learning", title: "Portal Academics",
      tagline: "School learning information pages", lead: "The academics page shows how the portal presents school learning information, while learner links and the directory keep families and visitors oriented without creating accounts.",
      points: ["Academics and learner-link pages are bundled", "Directory groups sample subject departments", "No login, analytics or live school database is attached"],
      cards: [card("Prototype front door", "These pages show the school information layer, not a deployed learning-management system.", "Paper §V", "Faculty names, positions and photographs remain placeholders until confirmed with consent.")],
      scene: appScene("portal-academics", "portal-academics", "shelf", "desktop", "Current bundled EAP Portal academics page"),
      notes: [
        "Academics and learner-link pages show the school information layer.",
        "The directory groups sample subject departments; no login, analytics or live database is attached.",
        "Faculty names, positions and photographs remain placeholders until confirmed with consent."
      ]
    },
    {
      id: "tour-portal-directory", chapter: "IX", numeral: "20", eyebrow: "App tour · EAP Portal directory", title: "Portal Directory",
      tagline: "Contacts and downloads in one place", lead: "The directory and downloads pages bring sample departments, contact routes and downloadable school material into the same bundled portal structure.",
      points: ["Departments shown as sample groups", "Contact fields stay bracketed placeholders", "Downloads are local bundled files"],
      cards: [card("Confirm before publication", "The school must confirm official contacts, departments and documents before these pages are published.", "Paper §V", "No real staff directory, official document set or permission is claimed.")],
      scene: appScene("portal-directory", "portal-directory", "shelf", "desktop", "Current bundled EAP Portal directory page"),
      notes: [
        "Directory and downloads pages keep sample departments, contact routes and bundled files together.",
        "Contact fields stay bracketed placeholders, not real staff contacts.",
        "The school must confirm official departments and documents before publication."
      ]
    },
    {
      id: "tour-portal-accessibility", chapter: "IX", numeral: "21", eyebrow: "App tour · final EAP Portal section", title: "Portal Accessibility",
      tagline: "The final bundled page", lead: "The accessibility statement closes the portal tour with the site's aims, keyboard controls, text-size and contrast controls, and a feedback route.",
      points: ["Aims for WCAG 2.1 AA are stated", "Keyboard and display controls are described", "Known limits and contact fields remain school placeholders"],
      cards: [card("Final return", "The walkthrough ends at the bundled accessibility-statement.html page, not an official policy approval.", "Paper §V", "No completed WCAG audit or school accessibility approval is claimed.")],
      scene: appScene("portal-accessibility", "portal-accessibility", "desk", "desktop", "Final bundled EAP Portal accessibility statement"),
      notes: [
        "This is the final bundled page and ends the portal tour.",
        "It states aims for WCAG 2.1 AA and describes keyboard and display controls.",
        "No completed WCAG audit or school accessibility approval is claimed; contact fields remain placeholders."
      ]
    },
    {
      id: "game-chess", chapter: "X", numeral: "G1", eyebrow: "Practice game 01", title: "Campus Chess",
      tagline: "Rules-first practice", lead: "Chess uses a tested local engine and a local Stockfish worker, with five practice levels and no rating.",
      points: ["Legal moves and perft are tested", "No FIDE, Elo or school rating", "Engine analysis stays local"],
      cards: [card("Practice only", "Levels describe practice, not measured skill.", "Paper §IV", "No leaderboard or public result page exists.")],
      scene: gameScene("chess", "chess", "Current Campus Chess game"),
      notes: [
        "Chess uses a tested local engine and a local Stockfish worker.",
        "Levels are five practice descriptions, not Elo or FIDE ratings.",
        "There is no rating, rank or leaderboard; analysis stays local."
      ]
    },
    {
      id: "game-canteen", chapter: "X", numeral: "G2", eyebrow: "Practice game 02", title: "Canteen Crew",
      tagline: "Two-role cooperative play", lead: "Canteen Crew has a local twelve-level core and a shared two-role room board for chef and runner moves.",
      points: ["Six Kantina and six Handaan shifts", "Room roles enforced by player order", "No ranking between players"],
      cards: [card("Shared play", "Room score is one bounded combined total.", "App note — not paper evidence", "Local best scores and XP stay in the existing progress store.")],
      scene: gameScene("canteen-crew", "canteen-crew", "Current Canteen Crew game"),
      notes: [
        "Canteen Crew has a local twelve-level core: six Kantina and six Handaan shifts.",
        "Shared room play keeps the two-role chef and runner board.",
        "The room score is one bounded combined total; local best scores stay local."
      ]
    },
    {
      id: "game-word", chapter: "X", numeral: "G3", eyebrow: "Practice game 03", title: "Word Forge",
      tagline: "Language practice", lead: "Word Forge is one of the ten parallel room-score games with a distinct play layout.",
      points: ["Solo and room play", "One unranked combined total", "No public player ordering"],
      cards: [card("Design rule", "Contribution is bounded and published-player only.", "App note — not paper evidence", "Room play begins from a published link with a signed-in profile.")],
      scene: gameScene("word", "word", "Current Word Forge game"),
      notes: [
        "Word Forge is one of the ten parallel room-score games.",
        "Solo and room play stay unranked, with one bounded combined total.",
        "Room play begins from a published link with a signed-in profile."
      ]
    },
    {
      id: "game-equation", chapter: "X", numeral: "G4", eyebrow: "Practice game 04", title: "Equation Forge",
      tagline: "Number-pattern practice", lead: "Equation Forge gives students equation practice with the same local progress and room-score rules.",
      points: ["Practice, not graded", "Local best stays local", "No rank or rating"],
      cards: [card("Scope", "The game supports the practice objective only.", "Paper §IV", "It does not provide evidence of improved mathematics achievement.")],
      scene: gameScene("equation", "equation", "Current Equation Forge game"),
      notes: [
        "Equation Forge gives equation practice with the same local progress rules.",
        "It supports the practice objective only, not a measured achievement result.",
        "Local best stays local; there is no rank or rating."
      ]
    },
    {
      id: "game-mystery", chapter: "X", numeral: "G5", eyebrow: "Practice game 05", title: "The Missing Margin",
      tagline: "Reading clues with evidence", lead: "The Missing Margin turns close reading and clue checking into a practice mystery.",
      points: ["Evidence-based clues", "No graded result", "Distinct game layout"],
      cards: [card("Learning frame", "Practice is visible, outcomes are not measured.", "Paper §IV", "No inference about improved reading scores is made.")],
      scene: gameScene("mystery", "mystery", "Current Missing Margin game"),
      notes: [
        "The Missing Margin turns close reading and clue checking into practice.",
        "Clues are evidence-based, but no graded result or reading-score claim is attached.",
        "Keep the distinct layout; it is not an assessment."
      ]
    },
    {
      id: "game-pattern", chapter: "X", numeral: "G6", eyebrow: "Practice game 06", title: "Pattern Pursuit",
      tagline: "Pattern recognition practice", lead: "Pattern Pursuit asks students to notice and extend patterns with a fast, keyboard-aware interface.",
      points: ["Practice-only scoring", "Room play uses a combined total", "No ranking"],
      cards: [card("Boundary", "Scores are local practice metadata.", "App note — not paper evidence", "They are not grades, aptitude measures or school records.")],
      scene: gameScene("pattern", "pattern", "Current Pattern Pursuit game"),
      notes: [
        "Pattern Pursuit asks students to notice and extend patterns.",
        "Scores are local practice metadata, not grades, aptitude measures or school records.",
        "Room play uses the same unranked combined total."
      ]
    },
    {
      id: "game-memory", chapter: "X", numeral: "G7", eyebrow: "Practice game 07", title: "Study Shelf",
      tagline: "Recall practice", lead: "Study Shelf gives memory practice with a shelf-style board and no public comparison.",
      points: ["Recall practice only", "Local progress", "No leaderboard"],
      cards: [card("Scope", "A practice activity, not a study-outcome measure.", "Paper §IV", "No claim is made about improved retention.")],
      scene: gameScene("memory", "memory", "Current Study Shelf game"),
      notes: [
        "Study Shelf gives recall practice with a shelf-style board.",
        "No public comparison or leaderboard is attached.",
        "Do not claim improved retention from this activity."
      ]
    },
    {
      id: "game-focus", chapter: "X", numeral: "G8", eyebrow: "Practice game 08", title: "Signal Garden",
      tagline: "Attention and sorting practice", lead: "Signal Garden uses a calm visual field for attention practice without ranking students.",
      points: ["Theme-token visuals", "Keyboard and reduced-motion support", "Practice-only result"],
      cards: [card("Accessibility", "Controls remain visible and operable.", "App note — not paper evidence", "Physical-device and screen-reader audits are not claimed.")],
      scene: gameScene("focus", "focus", "Current Signal Garden game"),
      notes: [
        "Signal Garden uses a calm visual field for attention practice.",
        "Theme-token visuals, keyboard support and reduced motion are part of the design.",
        "Physical-device and screen-reader audits are not claimed."
      ]
    },
    {
      id: "game-code", chapter: "X", numeral: "G9", eyebrow: "Practice game 09", title: "Cipher Desk",
      tagline: "Code and clue practice", lead: "Cipher Desk turns symbol and clue work into short practice rounds.",
      points: ["Distinct game shell", "No public profile", "Room play is unranked"],
      cards: [card("Boundary", "A practice game, not an assessment.", "Paper §IV", "No criterion-referenced score is reported.")],
      scene: gameScene("code", "code", "Current Cipher Desk game"),
      notes: [
        "Cipher Desk turns symbol and clue work into short practice rounds.",
        "It has no public profile and no criterion-referenced score.",
        "Room play is unranked under the same contribution rule."
      ]
    },
    {
      id: "game-css", chapter: "X", numeral: "G10", eyebrow: "Practice game 10", title: "CSS Atelier",
      tagline: "Safe, fixed-task practice", lead: "CSS Atelier uses a fixed task bank of eight tasks per run and only bank declarations reach the live preview.",
      points: ["No user-authored CSS injection", "Practice tasks are fixed", "No graded result"],
      cards: [card("Security rule", "Only allowed declarations are applied.", "App note — not paper evidence", "The preview is not a general code editor.")],
      scene: gameScene("css-atelier", "css", "Current CSS Atelier game"),
      notes: [
        "CSS Atelier uses a fixed task bank with eight tasks per run.",
        "Only bank declarations reach the live preview; user-authored CSS is not injected.",
        "It is safe, fixed-task practice, not a general code editor or graded result."
      ]
    },
    {
      id: "game-cortex", chapter: "X", numeral: "G11", eyebrow: "Practice game 11", title: "Cortex Run",
      tagline: "Timed recall practice", lead: "Cortex Run closes the arcade with timed recall practice under the same no-ranking rule.",
      points: ["Pause, restart and reduced motion", "Local practice result", "No school-issued score"],
      cards: [card("Boundary", "A game loop, not a learning measurement.", "Paper §IV", "No improvement claim is attached to the score.")],
      scene: gameScene("cortex-run", "cortex-run", "Current Cortex Run game"),
      notes: [
        "Cortex Run closes the arcade with timed recall practice.",
        "Pause, restart and reduced motion are part of the game loop.",
        "The local result is not a school-issued score or learning measurement."
      ]
    },

    {
      id: "final-thanks", chapter: "XII", numeral: "", eyebrow: "Closing", title: "Thank You",
      tagline: "Questions are welcome", lead: "Show the two components, name the evidence, invite questions, and keep every answer inside the paper.",
      points: ["Two built components", "Portal pages shown before the games", "No-cent implementation", "Evidence, not claims"],
      cards: [card("Final line", "CampusVerse and the embedded EAP Portal are positioned to compete in scope and presentation, not proven better than another website, portal or learning tool.", "Paper §VII", "Approval, review and real classroom use remain future work.")],
      scene: { id: "thank-you", mark: "CampusVerse", line: "Evidence, not claims", reactions: reactions("Questions are welcome.") },
      notes: [
        "Close with the two built components and the signed-form boundary.",
        "Use the exact line: positioned to compete in scope and presentation, not proven better.",
        "Invite questions, but keep every answer inside the paper and the recorded evidence."
      ]
    }
  ],

  qaMap: [
    { question: "Did you test with students?", answer: "Not yet. The paper reports prototype checks and a signed school evaluation form. A short survey or interview is planned after approval.", evidence: "Paper §VII–VIII", status: "Planned" },
    { question: "Is CampusVerse or the EAP Portal approved?", answer: "No. The paper is prepared for defence; the approval and signature lines remain blank, and the EAP Portal is a bundled copy, not the official live school CMS.", evidence: "Paper §I and §V", status: "Not approved" },
    { question: "What does the signed evaluation say about security?", answer: "The signed school evaluation form includes basic privacy and security considerations. Firebase supports sign-in, profiles and cloud study groups in the configured prototype. This is school evaluation evidence, not a formal audit, DepEd approval or live-deployment approval.", evidence: "Signed form and Paper §VII", status: "School evaluation" },
    { question: "What did Sir Yvan contribute?", answer: "He gave local design guidance and evaluated the signed WEB/APPLICATION DEVELOPMENT INNOVATION EVALUATION form dated 11/27.", evidence: "Signed form and Paper §I", status: "School evaluation" },
    { question: "How much did it cost?", answer: "We don't spend even a cent for implementing this project, and all the work is done. No fund source is claimed and no amount is invented. If a public domain name is needed for the EAP Portal later, buy it only after a real quotation and school approval.", evidence: "Paper §VI", status: "No-cent build" },
    { question: "Which sources support the design?", answer: "Six 2020–2026 studies: Grepon, Gunawan, Johari, Lo, Fithriyaningrum and Piller. Each annotation states what it does not prove; none evaluated CampusVerse or proved outcomes, security or superiority.", evidence: "Paper · References", status: "Six sources" },
    { question: "Does it handle real student records?", answer: "No. The prototype keeps placeholder school details and does not accept real learner records.", evidence: "Paper §V", status: "Prototype boundary" },
    { question: "Is Firebase fully deployed and tested here?", answer: "Firebase is configured and used in the prototype. The deck does not claim rules, indexes, emulator tests or signed-in multi-client behaviour were verified.", evidence: "Paper §VII", status: "Configured prototype" },
    { question: "Why group teachers by department?", answer: "The bundled portal groups sample subject departments so the school can fill in a clearer directory; every name, position, department label and photo stays a placeholder until confirmed with consent.", evidence: "Paper §V and §VIII; deck tour-portal-learning/directory", status: "Prototype structure" },
    { question: "How do you keep students safe?", answer: "Urgent guidance comes before ordinary troubleshooting, points to a responsible adult or official service, and keeps 911, NCMH and Hopeline wording on the contacts page. The classifier is keyword-based and limited, and local contact details still need school confirmation.", evidence: "Paper §V; deck tour-solver/tour-emergency", status: "Boundary stated" },
    { question: "Is it better than another app?", answer: "We do not claim that. CampusVerse and the embedded EAP Portal are positioned to compete in scope and presentation, not proven better than another website, portal or learning tool; no comparison study was run.", evidence: "Paper §VII", status: "Not measured" }
  ],

  unverified: [
    "School approval, official EAP Portal content and confirmation of faculty details and photographs.",
    "Student survey, interview and learner feedback.",
    "Live-deployment approval, formal security audit and real learner records.",
    "Firebase rules, indexes, Storage and two-client behaviour under real accounts.",
    "Production authentication, physical-device, Safari/Firefox/Edge and screen-reader checks.",
    "Measured learning improvement, engagement gain or superiority over another tool.",
    "Formal rule deployment and signed-in multi-client verification.",
    "Any future hosting, domain or printing cost, including a public domain name for the EAP Portal, until a real quotation and school approval exist."
  ]
};

export default content;
