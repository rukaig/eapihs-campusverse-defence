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
    sectionIndexLabel: "Contents",
    appTourLabel: "IX · App tour",
    chapterLabels: {
      IX: "IX · App tour",
      X: "X · Practice games",
      XI: "XI · Reviewer pack",
      XII: "XII · Close"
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
    notesUnavailable: "[Speaker notes to be added.]",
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
      title: "EAPIHS CampusVerse + EAP Portal",
      tagline: "Two built prototype components in one deliverable",
      lead: "Learn Something New Every Day — (1) the CampusVerse campus/student website prototype and (2) the embedded EAP Portal, the school's LMS/portal front door inside CampusVerse.",
      points: [
        "Emilia Ambalada Poblete Integrated High School",
        "Research Adviser: Cherry Ly D. Norcio",
        "Compoto · Blanco · Ogatis · Bangero",
        "November 2026 · built prototype components, not a school approval"
      ],
      cards: [
        card("What is built", "Two built prototype components in one deliverable: the campus/student website and the embedded EAP Portal (school LMS/portal front door).", "Paper §II", "Both components are prepared for defence. School adoption, live records, a live CMS/LMS and student outcomes are not claimed."),
        card("Defence rule", "Prepared, draft and unverified work stay visibly separate.", "Paper §VIII", "Say “positioned to compete in scope and presentation,” never “proven better.”")
      ],
      notes: [
        "Open with the two components in one deliverable, then the three visible areas inside the experience, not with a feature list.",
        "Name the adviser as Cherry Ly D. Norcio.",
        "State immediately that both are built prototype components prepared for review, not an approved school system or live school CMS/LMS."
      ]
    },
    {
      id: "contacts",
      numeral: "I",
      eyebrow: "Paper part one",
      title: "Project Contact",
      tagline: "The people named in the revised paper",
      lead: "The paper names four proponents, the research adviser, the ICT Coordinator and the approving school authorities.",
      points: [
        "Kyle Compoto — project coordination and website development",
        "Johndy Jade Joel L. Blanco — research and documentation",
        "Rihana Ogatis and Daniella Pauleen Bangero — researchers",
        "Cherry Ly D. Norcio — Research Adviser; Sir Yvan Marco A. Reyes — ICT Coordinator"
      ],
      cards: [
        card("Local design guidance", "Sir Yvan Marco A. Reyes recommended two users and a school forms repository.", "Paper §III", "This is local design guidance, not published evidence and not a reviewer verdict."),
        card("Approval path", "Assistant Principal Mrs. Marivic C. Canillo; Principal IV Mrs. Gina Marie G. Pinza.", "Proposal letter", "Approval and signature lines remain blank placeholders in the paper.")
      ],
      scene: {
        id: "team-desk",
        desk: [
          { name: "Kyle Compoto", role: "Project coordination and website development" },
          { name: "Johndy Jade Joel L. Blanco", role: "Research and documentation" },
          { name: "Rihana Ogatis", role: "Researcher" },
          { name: "Daniella Pauleen Bangero", role: "Researcher" },
          { name: "Cherry Ly D. Norcio", role: "Research Adviser" },
          { name: "Sir Yvan Marco A. Reyes", role: "ICT Coordinator" },
          { name: "Mrs. Marivic C. Canillo", role: "Assistant Principal" },
          { name: "Mrs. Gina Marie G. Pinza", role: "Principal IV" }
        ],
        reactions: reactions("Names and roles come from the paper.")
      },
      notes: [
        "Read the desk from left to right: proponents, adviser, ICT Coordinator, approving authorities.",
        "Use the full name Sir Yvan Marco A. Reyes when attributing the local recommendation.",
        "Do not present any signature or school approval as complete."
      ]
    },
    {
      id: "summary",
      numeral: "II",
      eyebrow: "Paper part two",
      title: "Project Summary",
      tagline: "One deliverable, two built components",
      lead: "One deliverable contains the CampusVerse campus/student website prototype and the embedded EAP Portal, the school's LMS/portal front door; the website holds the learning workspace and the bounded school-process demonstration.",
      points: [
        "Component 1 — CampusVerse website: cited reading, safety guidance, practice, planner and tools",
        "Component 2 — EAP Portal: bundled school pages, contacts, directory and downloadable material (LMS/portal front door)",
        "Inside the website: bounded school-process demonstration",
        "Two intended evaluation labels: student and admin-side school forms view — not live accounts"
      ],
      cards: [
        card("Why", "Students, families and visitors currently have to check several separate places.", "Paper §II", "The project proposes one dependable first place; no EAPIHS-wide survey has been completed."),
        card("How", "Organise information, show sources, label drafts and keep real records outside.", "Paper §II", "The work is a prototype; unconfirmed details remain placeholders.")
      ],
      scene: {
        id: "five-needs",
        needs: ["Portal", "Learning", "Practice", "Planning", "Demonstration"],
        hub: "CampusVerse",
        reactions: reactions("Five routes, one campus website.")
      },
      notes: [
        "Use the two-component frame first: CampusVerse website and EAP Portal, then the workspace and demonstration areas.",
        "The two roles are evaluation labels, not login accounts.",
        "Do not claim that the school has adopted the site."
      ]
    },
    {
      id: "background",
      numeral: "III",
      eyebrow: "Paper part three",
      title: "Project Background",
      tagline: "Proposed problems, justified by recent research",
      lead: "The problem is proposed from literature and local design guidance, not measured as an EAPIHS finding.",
      points: [
        "School information is scattered across pages, chats and unrelated sites",
        "Learning help is fragmented: explanation, practice and planning sit apart",
        "Gunawan et al. (2022) and Piller et al. (2023) show thin learning and parent-facing content",
        "Grepon et al. (2022) treats school forms as a staff records process; Johari et al. (2022) shows communication value and workload",
        "Lo et al. (2023) supports teacher-informed resources; Fithriyaningrum et al. (2022) makes accessibility duties concrete",
        "Cost and access matter: ordinary phones, computers and no paid commitment"
      ],
      cards: [
        card("What sources support", "Recent studies justify school-web content, records, learning resources, communication and accessibility design.", "Paper §IX", "Gunawan, Piller, Grepon, Johari, Lo and Fithriyaningrum are the six numbered sources."),
        card("What sources do not support", "No source proves approval, better grades, stronger engagement or superior performance.", "Paper §IX", "None of the six sources evaluated CampusVerse or EAPIHS.")
      ],
      scene: {
        id: "scattered-learning",
        scattered: ["Notice", "Chat tip", "Search result", "Form", "Task list"],
        stamp: "PROPOSED",
        mergeLabel: "CampusVerse",
        safetyLabel: "Sample-only",
        reactions: reactions("Proposed is not the same as proven.")
      },
      notes: [
        "Say “proposed problem” because no student survey or interview has been gathered here.",
        "Use research to justify the design, not to claim measured success.",
        "Keep the school-process boundary clear before showing any forms screen."
      ]
    },
    {
      id: "gap",
      numeral: "III-A",
      eyebrow: "Paper part three · research gap",
      title: "Research Gap",
      tagline: "Where CampusVerse fits",
      lead: "The reviewed literature separates school-website communication from school-records operations; the prototype deliberately joins them while keeping real records outside.",
      points: [
        "Gunawan et al. (2022) and Piller et al. (2023) study information, identity and parent-facing content",
        "Grepon et al. (2022) treats school records and forms as staff-oriented work",
        "Lo et al. (2023) supports teacher-informed learning resources, not live teacher accounts",
        "The reviewed sources do not describe one student-facing site with all three layers",
        "Sir Yvan's recommendation narrows scope to two users and a forms repository",
        "CampusVerse is positioned to compete in scope and presentation — not proven better"
      ],
      cards: [
        card("Local recommendation", "Two users and a school forms repository, given as design guidance.", "Paper §III", "Attribute it to Sir Yvan Marco A. Reyes. It is not a published study or a reviewer verdict."),
        card("Honest claim", "The design answer is two built components in one website with visible status labels.", "Paper §VII", "No comparison study was run, so say “positioned to compete in scope and presentation,” not “outperforms.”")
      ],
      scene: {
        id: "scattered-learning",
        scattered: ["Websites", "Learning pages", "Forms", "Two users", "Gap"],
        stamp: "GAP",
        mergeLabel: "Prototype answer",
        safetyLabel: "Real records excluded",
        reactions: reactions("The gap is a design space, not a measured result.")
      },
      notes: [
        "This is Kyle's hardest slide. Memorize the distinction between literature, local guidance and evidence.",
        "Never turn the gap into a claim that CampusVerse is the first or the best.",
        "The centralized teacher view is sample-only: activities, deadlines and status."
      ]
    },
    {
      id: "objectives",
      numeral: "IV",
      eyebrow: "Paper part four",
      title: "Project Objectives and Outputs",
      tagline: "Seven specific objectives and visible deliverables",
      lead: "The general objective is an accessible one-deliverable build that keeps two built components and built, draft and unverified claims separate.",
      points: [
        "Two built components in one web front door for school information and learning support",
        "Preserve the bundled EAPIHS portal as the EAP Portal LMS/front-door component",
        "Provide cited learning materials with visible status labels",
        "Offer practice and planning without ranking students",
        "Show a sample centralized teacher view and sample forms workflow"
      ],
      objectives: [
        { title: "1. One front door", line: "Students, families and visitors reach school information and learning support." },
        { title: "2. Portal copy", line: "The EAPIHS prospectus style is preserved with placeholders marked." },
        { title: "3. Cited reading", line: "Explainers show sources and draft status, with room for teacher review." },
        { title: "4. Practice and tools", line: "Games, calculator, planner, budget and notes stay unranked." },
        { title: "5. Teacher view", line: "Sample activities, deadlines and submission status in one place." },
        { title: "6. Forms demo", line: "Checklist, handoff, export and summary use sample information only." },
        { title: "7. Honest reporting", line: "Ready, draft and unverified parts are named plainly." }
      ],
      outputs: [
        "Campus/student website component",
        "EAP Portal component (bundled LMS/portal front door)",
        "22 cited learning explainers in draft status",
        "11 practice games and 13 safety guides",
        "Planner, budget, notes and calculator",
        "Sample forms catalogue and demo Admin Portal",
        "Paper, annotations and reviewer pack"
      ],
      cards: [
        card("Evidence we have", "A working prototype and documented local checks.", "Paper §IV", "The checks describe app condition, not learning or school approval."),
        card("Evidence we do not claim", "No better grades, engagement, security or learning outcomes.", "Paper §IV", "No such evaluation has been carried out.")
      ],
      scene: {
        id: "objectives-outputs",
        general: "General objective",
        generalText: "An accessible, no-cent deliverable that joins the CampusVerse website, the EAP Portal front door, learning resources, tools and a clearly labelled demonstration.",
        shelfLabel: "Expected outputs",
        reactions: reactions("Seven objectives, all visible.")
      },
      notes: [
        "Do not read all seven objectives aloud; point to the pattern and name the two that matter most.",
        "The teacher view is a sample design direction, not a live staff workspace.",
        "Use the exact output counts from the current app source."
      ]
    },
    {
      id: "methodology",
      numeral: "V",
      eyebrow: "Paper part five",
      title: "Project Methodology",
      tagline: "CampusVerse website · EAP Portal · school-process demonstration",
      lead: "Each area keeps its own layout while sharing navigation, source rules, safety rules and status labels.",
      points: [
        "The EAP Portal is a preserved bundled copy serving as the school's LMS/portal front door; unconfirmed details stay placeholders",
        "The workspace holds original explainers from public sources, still in draft status",
        "Inside the website, the demonstration adds forms, checklist, handoff, export and a sample admin summary",
        "School-form tools stay off the student landing page and dashboard"
      ],
      timeline: [
        { weeks: "Weeks 1–4", title: "Problem, plan and portal structure", state: "done", group: "pre" },
        { weeks: "Weeks 5–8", title: "Learning pages, games and tools", state: "done", group: "build" },
        { weeks: "Weeks 9–10", title: "Sample forms demonstration", state: "done", group: "build" },
        { weeks: "Weeks 11–12", title: "Paper, checks and reviewer pack", state: "done", group: "build" },
        { weeks: "After approval", title: "School review and user feedback", state: "pending", group: "build" }
      ],
      risks: [
        { risk: "Portal copy mistaken for official", solution: "Label as bundled prototype." },
        { risk: "Article treated as verified", solution: "Keep draft labels and sources visible." },
        { risk: "Demo mistaken for records system", solution: "Sample data only." },
        { risk: "Feedback not yet collected", solution: "Plan survey after approval." }
      ],
      cards: [
        card("Design difference", "Several learning functions in one place, with sources shown and safety before convenience.", "Paper §V", "This is a design difference, not a measured performance result."),
        card("Built-in habits", "Philippine time, local-first work, reduced motion and visible source status.", "Paper §V", "Local checks cover app behaviour; they do not verify a classroom trial.")
      ],
      scene: {
        id: "workbench",
        railLabel: "Twelve-week plan",
        preLabel: "Pre-implementation",
        buildLabel: "Implementation",
        doneLabel: "Done",
        pendingLabel: "Pending",
        risksTitle: "Four risk pairs",
        riskColumn: "Risk",
        solutionColumn: "Solution",
        reactions: reactions("Build the layers. Label the limits.")
      },
      notes: [
        "Describe the two components in visitor order: EAP Portal front door, then the website's workspace and demonstration.",
        "Use the twelve-week rail to show completed build work and pending approval.",
        "Do not imply a parent dashboard, live teacher account or official records system."
      ]
    },
    {
      id: "beneficiaries",
      numeral: "V-A",
      eyebrow: "Paper part five · beneficiaries",
      title: "Beneficiaries and Users",
      tagline: "Two evaluation labels, not two live accounts",
      lead: "Sir Yvan's recommendation identifies students and an admin-side school forms demonstration as the two intended user roles.",
      points: [
        "Students are the main users of the portal, reading, practice and planning tools",
        "The admin-side role opens the sample forms catalogue, checklist and summary",
        "Families, visitors and teachers benefit from the portal but are not separately built user types",
        "No parent dashboard, teacher workspace, live admin account or official records system exists"
      ],
      cards: [
        card("Student path", "Read, practise, plan, check sources and install the site.", "Paper §V", "School-form tools stay off the landing page and dashboard."),
        card("Forms-demo path", "Open the labelled demonstration entrance to see sample forms work.", "Paper §V", "The demo code and sample data grant no permission over real records.")
      ],
      scene: {
        id: "team-desk",
        desk: [
          { name: "Student", role: "Evaluation label" },
          { name: "Admin-side forms view", role: "Evaluation label" },
          { name: "Families and visitors", role: "Portal readers" },
          { name: "Teachers and researchers", role: "Future reviewers" }
        ],
        reactions: reactions("Two labels, no live permissions.")
      },
      notes: [
        "Use “evaluation label” exactly; do not say “two logged-in accounts.”",
        "The forms repository is a sample SF1–SF10 catalogue, not an official DepEd store.",
        "Families benefit as readers; no parent-only area was built."
      ]
    },
    {
      id: "risk",
      numeral: "V-B",
      eyebrow: "Paper part five · risk management",
      title: "Risk Management",
      tagline: "Name the risk, then name the boundary",
      lead: "The largest risks are mistaken identity and mistaken authority: a prototype can look official before it is reviewed.",
      points: [
        "EAP Portal copy may look like a live CMS/LMS — label it as a bundled prototype",
        "Faculty details may look real — keep names, roles and photos as placeholders",
        "Learning pages may look verified — keep draft labels and named review pending",
        "Forms demo may look like records software — sample information only",
        "Practice tools may look like rankings — local practice scores only"
      ],
      risks: [
        { risk: "EAP Portal mistaken for live CMS/LMS", solution: "Bundled-prototype label." },
        { risk: "Faculty details treated as real", solution: "Placeholders until consent." },
        { risk: "Articles treated as verified", solution: "Draft status and sources." },
        { risk: "Forms demo treated as official", solution: "Sample data and demo code." },
        { risk: "Teacher view treated as live", solution: "Sample tasks and status only." },
        { risk: "Safety advice treated as complete", solution: "Urgent help first, official services." },
        { risk: "Games treated as rankings", solution: "No ranks, ratings or leaderboards." },
        { risk: "Too many features delay work", solution: "Core layers first; gaps stated." }
      ],
      cards: [
        card("Highest-risk boundary", "The forms area uses sample information and no real learner records.", "Paper §V", "No names, LRNs, grades, attendance or scanned forms are accepted."),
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
        "Do not claim production security; the demo is local and sample-only.",
        "Mention that unready cards in the Admin Portal say accounts, storage and records are not implemented."
      ]
    },
    {
      id: "timeline",
      numeral: "V-C",
      eyebrow: "Paper part five · timeline",
      title: "Timeline and Deliverables",
      tagline: "Twelve weeks of build work, approval still pending",
      lead: "The plan follows the second term of School Year 2026–2027; completed work is separated from work that needs school approval.",
      points: [
        "Weeks 1–4: problem, plan, EAP Portal structure and no-cent cost notes",
        "Weeks 5–8: learning pages, tools, practice and safety guidance",
        "Weeks 9–10: sample forms demonstration and centralized teacher view",
        "Weeks 11–12: revision, documentation and reviewer materials",
        "Student and teacher feedback remain for approval"
      ],
      timeline: [
        { weeks: "Week 1", title: "Identify problem and direction", state: "done", group: "pre" },
        { weeks: "Week 2", title: "Ask for teacher guidance", state: "done", group: "pre" },
        { weeks: "Weeks 3–4", title: "Plan structure and budget notes", state: "done", group: "pre" },
        { weeks: "Weeks 5–6", title: "Portal and learning pages", state: "done", group: "build" },
        { weeks: "Week 7", title: "Cited materials and safety guidance", state: "done", group: "build" },
        { weeks: "Week 8", title: "Games, planner, budget, notes", state: "done", group: "build" },
        { weeks: "Week 9", title: "Sample forms demonstration", state: "done", group: "build" },
        { weeks: "Weeks 10–12", title: "Review and documentation", state: "done", group: "build" },
        { weeks: "After approval", title: "Student and teacher feedback", state: "pending", group: "build" }
      ],
      cards: [
        card("Completed", "The build layers and paper documentation are prepared.", "Paper §V", "“Complete” means prepared in this workspace, not school approved."),
        card("Pending", "Approval, official content confirmation and user feedback.", "Paper §V", "Do not move pending work into the complete column during the defence.")
      ],
      scene: {
        id: "workbench",
        railLabel: "Twelve-week plan",
        preLabel: "Pre-implementation",
        buildLabel: "Implementation",
        doneLabel: "Complete",
        pendingLabel: "For approval",
        risksTitle: "Delivery boundary",
        riskColumn: "Work",
        solutionColumn: "Status",
        reactions: reactions("Complete work, pending approval.")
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
      points: [
        "No fund source is claimed; no implementation amount was spent",
        "Devices and internet connection were already available in the school setting",
        "Reading, tools and the bundled EAP Portal work without a new paid service",
        "If a public domain name is needed for the EAP Portal later, buy it only after a real quotation and school approval",
        "The former video-call feature and Teacher Desk are removed historical items"
      ],
      cards: [
        card("What zero means", "No implementation money was spent by the group; no fund source is claimed.", "Paper §VI", "Do not invent a price, a fund source, or claim an approved paid platform."),
        card("Future costs", "Hosting, domain and printing are not committed; a public domain name for the EAP Portal needs a real quotation and school approval.", "Paper §VI", "The paper leaves the formal total to be confirmed; the group does not spend without approval.")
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
      points: [
        "Local checks: 341 tests, 336 published files, 22 root pages and 11 game pages",
        "Six focus areas: function, usability, access, reliability, information quality and feedback",
        "No completed student survey, named reviewer signature or learning-outcome study",
        "Feedback is planned after approval through a short survey or interview",
        "Positioned to compete in scope and presentation — not proven better"
      ],
      criteria: [
        { station: "Functionality", status: "Local checks" },
        { station: "Usability", status: "Trial planned" },
        { station: "Accessibility and responsiveness", status: "Baseline checks" },
        { station: "Reliability", status: "Local prototype" },
        { station: "Information quality", status: "Named review pending" },
        { station: "Student feedback", status: "After approval" }
      ],
      stillToProve: [
        "Student survey and interview",
        "Named content reviewer",
        "School approval of official content",
        "Live staff permissions and real records",
        "Production security and classroom outcomes"
      ],
      cards: [
        card("What checks mean", "They describe app condition in this workspace.", "Paper §VII", "They do not prove learning, acceptance, safety certification or deployment readiness."),
        card("What comes next", "Ask about clarity, usefulness and navigation after approval.", "Paper §VII", "Negative findings must be reported honestly; no success standard has been measured.")
      ],
      scene: {
        id: "evidence-observatory",
        tally: "Local checks: app condition",
        stationCount: "Six focus areas",
        stillLabel: "Still to prove",
        reactions: reactions("Checks are not learning outcomes.")
      },
      notes: [
        "Separate the app check counts from any human evaluation every time they are mentioned.",
        "Never say the app is proven secure, approved or better.",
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
      points: [
        "After approval, share the website with the school community",
        "Gather short survey or interview feedback with teacher and ICT guidance",
        "Confirm the fact, update the material, review, publish and record the change",
        "Keep the EAP Portal copy and all forms content sample-only until school confirmation",
        "Maintenance continues every term through teachers, the ICT Coordinator and future innovators"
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
        card("Demonstration", "Teacher view and forms remain sample-only.", "Paper §VIII", "A real data policy, named review and school approval would be required first.")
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
        "Say plainly that no testing has happened yet; feedback is planned after approval.",
        "Ask for review and approval rather than assuming implementation has begun."
      ]
    },
    {
      id: "evidence",
      numeral: "IX",
      eyebrow: "Paper part nine · references",
      title: "References",
      tagline: "Recent 2020–2026 citations, with boundaries",
      lead: "The paper uses recent sources to justify the problem and design direction; each annotation also states what the source does not prove.",
      points: [
        "Six verified sources replace the older school-website citations",
        "Grepon and Johari give Philippine and Southeast Asian context",
        "Gunawan and Piller show thin learning and parent-facing information",
        "Lo supports teacher-informed resources; Fithriyaningrum supports accessibility duties",
        "Every annotation states what the source does not prove",
        "DOQLE and the EAPIHS Digital Direction Map stay unnumbered; no source evaluated CampusVerse"
      ],
      criteria: [
        { station: "Records", status: "Grepon et al. (2022)" },
        { station: "School web", status: "Gunawan; Piller" },
        { station: "Learning", status: "Lo et al. (2023)" },
        { station: "Access", status: "Fithriyaningrum" }
      ],
      stillToProve: ["School approval", "Student feedback", "Superiority or learning gain"],
      cards: [
        card("Claim-to-source fit", "Each claim is paired with a source and a boundary statement.", "Paper §IX", "The full six-source annotated bibliography is in the paper and reviewer pack."),
        card("Do not import claims", "Do not borrow paid-cost, secure-login or outcome claims from other presentations.", "Local note", "DOQLE and the EAPIHS Digital Direction Map are unnumbered local format and design references only.")
      ],
      scene: {
        id: "evidence-observatory",
        tally: "2020–2026 source set",
        stationCount: "Claim-to-source fit",
        stillLabel: "Not proven by sources",
        reactions: reactions("Cite the fit. Name the limit.")
      },
      notes: [
        "Kyle and Johndy own this section. Use the exact six-source bibliography from the paper.",
        "Name the fit: Grepon for records; Gunawan and Piller for school-web content; Johari for communication; Lo for resources; Fithriyaningrum for accessibility.",
        "Keep DOQLE and the EAPIHS Digital Direction Map unnumbered and local; do not say any source proves approval, security, learning gains or superiority."
      ]
    },
    {
      id: "conclusion",
      numeral: "X",
      eyebrow: "Closing",
      title: "Conclusion",
      tagline: "Two built components with honest limits",
      lead: "CampusVerse answers a design gap at prototype level: one campus/student website prototype, one embedded EAP Portal as the school's LMS/portal front door, and clearly bounded forms demonstrations.",
      points: [
        "Two built components make the deliverable easy to explain and easy to review",
        "Two user labels follow the local recommendation without creating live accounts",
        "No-cent implementation keeps the project school-friendly",
        "Real records, approval, security and learning outcomes remain outside the claim"
      ],
      cards: [
        card("Defence line", "Prepared, sample-only, local demo, positioned to compete in scope and presentation.", "Paper §VII", "These four phrases describe the evidence boundary accurately."),
        card("Next step", "School review, named content check and voluntary feedback.", "Paper §VIII", "The next team inherits evidence, not promises.")
      ],
      scene: {
        id: "thank-you",
        mark: "CampusVerse",
        line: "Evidence, not claims",
        reactions: reactions("Show the layers. Name the limits.")
      },
      notes: [
        "Close with the prepared-versus-verified distinction.",
        "Do not end with a learning-impact claim.",
        "Invite questions and hand over to the reviewer pack."
      ]
    },

    // IX — current app tour. The embedded EAP Portal closes the workspace walkthrough after Records Lab.
    {
      id: "tour-today", chapter: "IX", numeral: "01", eyebrow: "App tour · dashboard", title: "Today",
      tagline: "The daily starting dashboard", lead: "Today gathers navigation, the Philippine-time clock, greeting, daily entry points and shortcuts into one calm dashboard.",
      points: ["PHT clock and greeting", "Direct routes to library, tools and portal", "Install and More menu are reachable here"],
      cards: [card("Local-first", "Reading and planning work without a network call.", "Paper §V", "Shared rooms and demo admin views are separate, labelled areas.")],
      scene: appScene("today", "home", "desk", "desktop", "Current Today dashboard")
    },
    {
      id: "tour-library", chapter: "IX", numeral: "02", eyebrow: "App tour · learning library", title: "Learning Library",
      tagline: "Cited reading with visible status", lead: "The library holds 22 original explainers, five guided study paths, source links and explicit draft labels.",
      points: ["22 explainers in editorial-draft status", "45 public source links checked 2026-10-27", "10 hidden candidate entries checked 2026-11-12"],
      cards: [card("Status rule", "A working link is not fact checking.", "Paper §VII", "A verified badge needs a named reviewer and review date.")],
      scene: appScene("library", "library", "shelf", "desktop", "Current Learning Library")
    },
    {
      id: "tour-article", chapter: "IX", numeral: "03", eyebrow: "App tour · article reader", title: "Article Reader",
      tagline: "Reading, sources and citation tools", lead: "An article page shows the explanation, source list, draft status, related reading and citation copying in one reader.",
      points: ["APA formatting from the source registry", "Related explainers and study paths", "Status stays editorial draft until named review"],
      cards: [card("Evidence boundary", "Source visibility is not specialist approval.", "Paper §IX", "The reader never upgrades a draft by itself.")],
      scene: appScene("article", "article", "shelf", "desktop", "Current article reader with source panel")
    },
    {
      id: "tour-solver", chapter: "IX", numeral: "04", eyebrow: "App tour · safety", title: "School Problem Solver",
      tagline: "Urgent guidance before study tips", lead: "The solver handles everyday school problems with 13 safety-first guides and Philippine contact wording.",
      points: ["Emergency-first ordering", "Keyword-based and deliberately limited", "No diagnosis, repair of hazards or crisis monitoring"],
      cards: [card("Safety first", "Urgent language suppresses ordinary troubleshooting.", "Paper §III", "It does not replace a teacher, counsellor, technician or emergency service.")],
      scene: appScene("solver", "solver", "kiosk", "phone", "Current safety-first solver")
    },
    {
      id: "tour-emergency", chapter: "IX", numeral: "05", eyebrow: "App tour · contacts", title: "Crisis Contacts",
      tagline: "Philippine-first support routes", lead: "A dedicated contacts page keeps emergency and support routes close to the solver without pretending to be a crisis service.",
      points: ["911, NCMH and Hopeline wording", "Responsible-adult escalation", "Contact details still need school confirmation"],
      cards: [card("Clear boundary", "No automatic dialling and no complete emergency detection.", "Paper §III", "Official PH source records remain separate from the article source registry.")],
      scene: appScene("emergency", "emergency", "kiosk", "phone", "Current crisis and support contacts page")
    },
    {
      id: "tour-arcade", chapter: "IX", numeral: "06", eyebrow: "App tour · practice", title: "Practice Arcade",
      tagline: "Eleven games, no rankings", lead: "The arcade gathers eleven distinct practice games with local progress and no ranks, ratings or leaderboards.",
      points: ["Ten practice games plus Canteen Crew", "Playable solo and through study rooms", "Scores stay practice-only"],
      cards: [card("Design rule", "No public player pages or measured improvement.", "AGENTS.md", "Chess levels are practice descriptions, not Elo or FIDE ratings.")],
      scene: appScene("arcade", "arcade", "kiosk", "desktop", "Current Practice Arcade")
    },
    {
      id: "tour-planner", chapter: "IX", numeral: "07", eyebrow: "App tour · planning", title: "Planner, Budget and Notes",
      tagline: "Local organisation tools", lead: "The planner page holds Tasks, Budget and Notes tabs for local planning, a source-linked ledger and a sanitised notes studio.",
      points: ["Tasks use Philippine calendar dates", "Budget is a planning ledger, not financial advice", "Notes stay in this browser with export options"],
      cards: [card("Privacy", "No CDN, analytics or third-party script.", "AGENTS.md", "Budget and notes use localStorage; no bank or wallet connection exists.")],
      scene: appScene("planner", "planner", "desk", "desktop", "Current Planner with Tasks, Budget and Notes")
    },
    {
      id: "tour-groups", chapter: "IX", numeral: "08", eyebrow: "App tour · study groups", title: "Study Groups",
      tagline: "Channel-style rooms", lead: "Study groups are Discord-inspired text rooms with join codes, study channels and a Play together flow.",
      points: ["Rooms are text-only; no video call", "Local demo mirrors same-browser tabs only", "Recall cards stay in this browser"],
      cards: [card("Boundary", "No live two-client proof here.", "AGENTS.md", "Firestore rules and indexes still need deployment and testing.")],
      scene: appScene("groups", "groups", "bridge", "desktop", "Current Study Groups page")
    },
    {
      id: "tour-chat", chapter: "IX", numeral: "09", eyebrow: "App tour · chat", title: "Room Chat",
      tagline: "Study channels, not social feeds", lead: "Full-screen chat uses the same room channels, with keyboard-operable controls and shared play activities.",
      points: ["Messages belong under room messages", "No rankings, ratings or public profiles", "Recall cards are local and never shared"],
      cards: [card("Moderation boundary", "Demo mode is local-only and unsecured.", "AGENTS.md", "Do not describe it as production authentication or backup.")],
      scene: appScene("group-chat", "group-chat", "bridge", "phone", "Current channel-style room chat")
    },
    {
      id: "tour-calculator", chapter: "IX", numeral: "10", eyebrow: "App tour · tool", title: "Calculator",
      tagline: "A safe expression tool", lead: "The calculator uses a tokenizer and parser rather than dynamic code execution for user input.",
      points: ["No eval or Function for expressions", "Keyboard-operable controls", "Part of the student workspace"],
      cards: [card("Security rule", "User-controlled expressions never become code.", "AGENTS.md", "This is a browser security invariant, not a security audit claim.")],
      scene: appScene("calculator", "calculator", "desk", "phone", "Current calculator page")
    },
    {
      id: "tour-companions", chapter: "IX", numeral: "11", eyebrow: "App tour · companions", title: "Animated Companions",
      tagline: "Scripted study illustrations", lead: "Four companions react to presentation progress and app moments with scripted hints, never live advice.",
      points: ["Moss, Pip, Lumen and Juniper", "No therapy, diagnosis or live AI", "Hints do not give away answers"],
      cards: [card("Clear role", "Characters make the interface legible.", "Paper §IV", "They are not helpers, counsellors or automated graders.")],
      scene: appScene("companions", "companions", "table", "desktop", "Current companions page")
    },
    {
      id: "tour-strands", chapter: "IX", numeral: "12", eyebrow: "App tour · strands", title: "Strands and Well-being",
      tagline: "Four separate tabs", lead: "The hub separates Well-being, ICT help, Citizenship and Strand tools, with emergency-first gating inside ICT help.",
      points: ["Generic strand list, not an approved EAPIHS list", "Official health videos are links, not embeds", "Well-being prompts are study aids, not counselling"],
      cards: [card("Hazard rule", "Hazard flows are terminal and emergency-first.", "AGENTS.md", "No repair, disassembly or unsafe troubleshooting instruction is given.")],
      scene: appScene("strands", "strands", "shelf", "desktop", "Current Strands and Well-being hub")
    },
    {
      id: "tour-assistant", chapter: "IX", numeral: "13", eyebrow: "App tour · assistant", title: "Study Assistant",
      tagline: "Retrieval-augmented prompting", lead: "The assistant page explains provider-backed help behind a server route, with urgent safety guidance before any model call.",
      points: ["Provider keys stay server-side", "Approved notes are keyword-retrieved", "English or Filipino answers are possible"],
      cards: [card("No live claim", "Live Gemini verification depends on a configured key.", "AGENTS.md", "Do not claim fine-tuning, browsing, full localisation or a verified policy database.")],
      scene: appScene("assistant", "assistant", "desk", "desktop", "Current Study Assistant page")
    },
    {
      id: "tour-references", chapter: "IX", numeral: "14", eyebrow: "App tour · references", title: "References",
      tagline: "Source list and citation help", lead: "The references page mirrors the registered source list and explains how to cite the app without collecting data.",
      points: ["Uses the existing source registry", "Copy buttons only use the clipboard", "No network request and no personal data"],
      cards: [card("Status rule", "“Link checked” stays distinct from fact checking.", "AGENTS.md", "No author, date, DOI or reviewer is invented.")],
      scene: appScene("references", "references", "shelf", "desktop", "Current References and citations page")
    },
    {
      id: "tour-profile", chapter: "IX", numeral: "15", eyebrow: "App tour · profile", title: "Private Profile",
      tagline: "Owner-only profile view", lead: "The profile page shows the student's local or signed-in identity and progress without public player pages.",
      points: ["Avatar upload is the only Storage path", "Demo profile is local-only", "No public reports or rankings"],
      cards: [card("Live-status boundary", "Firebase rules still need deployment and testing.", "AGENTS.md", "Do not claim production security or verified two-client behaviour.")],
      scene: appScene("profile", "profile", "desk", "phone", "Current private profile page")
    },
    {
      id: "tour-install", chapter: "IX", numeral: "16", eyebrow: "App tour · install", title: "Install Guide",
      tagline: "Return visits without a paid platform", lead: "The install guide explains how to add CampusVerse to a phone or computer and what works offline after first load.",
      points: ["PWA metadata and service worker", "Local reading after first load", "Official app listing is not claimed"],
      cards: [card("Cache boundary", "Only same-origin assets are cached.", "AGENTS.md", "The service worker does not cache Firebase or cross-origin responses.")],
      scene: appScene("install", "install", "kiosk", "desktop", "Current Install Guide")
    },
    {
      id: "tour-admin", chapter: "IX", numeral: "17", eyebrow: "App tour · demo admin", title: "Demo Admin Portal",
      tagline: "A clearly labelled school-process entrance", lead: "The Admin Portal is the sole route to the demo Records Lab, with four ready tools and three unready cards that state what is not implemented.",
      points: ["Reached from the shared More menu", "Opens the forms catalogue and checklist", "No live staff account or permission"],
      cards: [card("Unready cards", "Accounts, official cloud storage and learner records are not implemented.", "Prototype", "The code is public and accepts only dummy demo codes.")],
      scene: appScene("admin-portal", "admin-portal", "desk", "desktop", "Current Demo Admin Portal")
    },
    {
      id: "tour-records", chapter: "IX", numeral: "18", eyebrow: "App tour · school forms", title: "Records Lab and Forms",
      tagline: "Sample SF1–SF10 repository", lead: "The Records Lab demonstrates a forms catalogue, yearly checklist, simulated handoff, export view and sample admin summary.",
      points: ["Demo code LAB-2026-DEMO", "Sample SF1–SF10 catalogue", "No names, LRNs, grades or scanned forms accepted"],
      cards: [card("Repository boundary", "A sample catalogue, not an official DepEd store.", "Paper §V", "No real learner records, staff permissions, approval or production security is claimed.")],
      scene: appScene("records-lab", "records-lab", "shelf", "desktop", "Current Records Lab with sample forms")
    },

    {
      id: "tour-portal", chapter: "IX", numeral: "19", eyebrow: "App tour · embedded EAP Portal", title: "EAP Portal",
      tagline: "The bundled LMS/portal front door", lead: "The EAP Portal opens inside CampusVerse as a preserved campus site with a prospectus-style structure, directories, contacts and downloadable material.",
      points: ["Component 2: bundled copy inside CampusVerse", "Presented as the school's LMS/portal front door", "Faculty details remain placeholders; opened from Today and the More menu"],
      cards: [card("Boundary", "A bundled static copy, not the official live CMS, a deployed LMS or an approved publication.", "Paper §V", "Official content must be confirmed and published deliberately.")],
      scene: appScene("portal", "portal", "desk", "desktop", "Current EAP Portal landing page (LMS/portal front door)")
    },

    // X — practice games. Screenshots come from the current published build.
    {
      id: "game-chess", chapter: "X", numeral: "G1", eyebrow: "Practice game 01", title: "Campus Chess",
      tagline: "Rules-first practice", lead: "Chess uses a tested local engine and a local Stockfish worker, with five practice levels and no rating.",
      points: ["Legal moves and perft are tested", "No FIDE, Elo or school rating", "Engine analysis stays local"],
      cards: [card("Practice only", "Levels describe practice, not measured skill.", "Paper §IV", "No leaderboard or public result page exists.")],
      scene: gameScene("chess", "chess", "Current Campus Chess game")
    },
    {
      id: "game-canteen", chapter: "X", numeral: "G2", eyebrow: "Practice game 02", title: "Canteen Crew",
      tagline: "Two-role cooperative play", lead: "Canteen Crew has a local twelve-level core and a shared two-role room board for chef and runner moves.",
      points: ["Six Kantina and six Handaan shifts", "Room roles enforced by player order", "No ranking between players"],
      cards: [card("Shared play", "Room score is one bounded combined total.", "AGENTS.md", "Local best scores and XP stay in the existing progress store.")],
      scene: gameScene("canteen-crew", "canteen-crew", "Current Canteen Crew game")
    },
    {
      id: "game-word", chapter: "X", numeral: "G3", eyebrow: "Practice game 03", title: "Word Forge",
      tagline: "Language practice", lead: "Word Forge is one of the ten parallel room-score games with a distinct play layout.",
      points: ["Solo and room play", "One unranked combined total", "No public player ordering"],
      cards: [card("Design rule", "Contribution is bounded and published-player only.", "AGENTS.md", "Room play begins from a published link with a signed-in profile.")],
      scene: gameScene("word", "word", "Current Word Forge game")
    },
    {
      id: "game-equation", chapter: "X", numeral: "G4", eyebrow: "Practice game 04", title: "Equation Forge",
      tagline: "Number-pattern practice", lead: "Equation Forge gives students equation practice with the same local progress and room-score rules.",
      points: ["Practice, not graded", "Local best stays local", "No rank or rating"],
      cards: [card("Scope", "The game supports the practice objective only.", "Paper §IV", "It does not provide evidence of improved mathematics achievement.")],
      scene: gameScene("equation", "equation", "Current Equation Forge game")
    },
    {
      id: "game-mystery", chapter: "X", numeral: "G5", eyebrow: "Practice game 05", title: "The Missing Margin",
      tagline: "Reading clues with evidence", lead: "The Missing Margin turns close reading and clue checking into a practice mystery.",
      points: ["Evidence-based clues", "No graded result", "Distinct game layout"],
      cards: [card("Learning frame", "Practice is visible, outcomes are not measured.", "Paper §IV", "No inference about improved reading scores is made.")],
      scene: gameScene("mystery", "mystery", "Current Missing Margin game")
    },
    {
      id: "game-pattern", chapter: "X", numeral: "G6", eyebrow: "Practice game 06", title: "Pattern Pursuit",
      tagline: "Pattern recognition practice", lead: "Pattern Pursuit asks students to notice and extend patterns with a fast, keyboard-aware interface.",
      points: ["Practice-only scoring", "Room play uses a combined total", "No ranking"],
      cards: [card("Boundary", "Scores are local practice metadata.", "AGENTS.md", "They are not grades, aptitude measures or school records.")],
      scene: gameScene("pattern", "pattern", "Current Pattern Pursuit game")
    },
    {
      id: "game-memory", chapter: "X", numeral: "G7", eyebrow: "Practice game 07", title: "Study Shelf",
      tagline: "Recall practice", lead: "Study Shelf gives memory practice with a shelf-style board and no public comparison.",
      points: ["Recall practice only", "Local progress", "No leaderboard"],
      cards: [card("Scope", "A practice activity, not a study-outcome measure.", "Paper §IV", "No claim is made about improved retention.")],
      scene: gameScene("memory", "memory", "Current Study Shelf game")
    },
    {
      id: "game-focus", chapter: "X", numeral: "G8", eyebrow: "Practice game 08", title: "Signal Garden",
      tagline: "Attention and sorting practice", lead: "Signal Garden uses a calm visual field for attention practice without ranking students.",
      points: ["Theme-token visuals", "Keyboard and reduced-motion support", "Practice-only result"],
      cards: [card("Accessibility", "Controls remain visible and operable.", "AGENTS.md", "Physical-device and screen-reader audits are not claimed.")],
      scene: gameScene("focus", "focus", "Current Signal Garden game")
    },
    {
      id: "game-code", chapter: "X", numeral: "G9", eyebrow: "Practice game 09", title: "Cipher Desk",
      tagline: "Code and clue practice", lead: "Cipher Desk turns symbol and clue work into short practice rounds.",
      points: ["Distinct game shell", "No public profile", "Room play is unranked"],
      cards: [card("Boundary", "A practice game, not an assessment.", "Paper §IV", "No criterion-referenced score is reported.")],
      scene: gameScene("code", "code", "Current Cipher Desk game")
    },
    {
      id: "game-css", chapter: "X", numeral: "G10", eyebrow: "Practice game 10", title: "CSS Atelier",
      tagline: "Safe, fixed-task practice", lead: "CSS Atelier uses a fixed task bank of eight tasks per run and only bank declarations reach the live preview.",
      points: ["No user-authored CSS injection", "Practice tasks are fixed", "No graded result"],
      cards: [card("Security rule", "Only allowed declarations are applied.", "AGENTS.md", "The preview is not a general code editor.")],
      scene: gameScene("css-atelier", "css", "Current CSS Atelier game")
    },
    {
      id: "game-cortex", chapter: "X", numeral: "G11", eyebrow: "Practice game 11", title: "Cortex Run",
      tagline: "Timed recall practice", lead: "Cortex Run closes the arcade with timed recall practice under the same no-ranking rule.",
      points: ["Pause, restart and reduced motion", "Local practice result", "No school-issued score"],
      cards: [card("Boundary", "A game loop, not a learning measurement.", "Paper §IV", "No improvement claim is attached to the score.")],
      scene: gameScene("cortex-run", "cortex-run", "Current Cortex Run game")
    },

    // XI — reviewer and memorisation pack.
    {
      id: "reviewer-overview", chapter: "XI", numeral: "R0", eyebrow: "Reviewer pack · shared answer", title: "One-Minute Answer",
      tagline: "What the group can say together", lead: "CampusVerse is one deliverable with two built prototype components: the campus/student website prototype and the embedded EAP Portal, the school's LMS/portal front door inside CampusVerse.",
      points: [
        "The problem is proposed from recent literature and local guidance, not measured at EAPIHS",
        "Two built components: CampusVerse website and embedded EAP Portal (LMS/portal front door)",
        "Sir Yvan Marco A. Reyes gave one recommendation: two users and a forms repository",
        "No approval, real records, live permissions, production security or proven superiority is claimed"
      ],
      handover: ["Two components", "Two labels", "Sample only", "No-cent build", "Evidence, not claims"],
      cards: [card("Safe verbs", "Prepared, built in prototype, labelled, planned, positioned.", "Appendix B", "Avoid verified, approved, secure, production, proven better and measured improvement.")],
      scene: { id: "handover-library", handoverLabel: "Shared answer", ownershipLabel: "Two components", reviewLabel: "Two labels", privacyLabel: "Sample only", eventLabel: "No-cent build", finalLabel: "Evidence, not claims", reactions: reactions("One answer, four voices.") }
    },
    {
      id: "reviewer-kyle", chapter: "XI", numeral: "R1", eyebrow: "Reviewer pack · Kyle Compoto", title: "Kyle: Citations and Gap",
      tagline: "The hardest, citation-heavy defence line", lead: "Kyle owns the problem framing, research gap, claim-to-source fit and the superiority boundary.",
      points: [
        "The problem is proposed, not measured at EAPIHS",
        "Gunawan and Piller show thin content; Lo supports teacher-informed resources",
        "Grepon supports records context; Johari shows communication value and workload",
        "Fithriyaningrum makes accessibility concrete, not a completed audit",
        "The two-user and repository recommendation is local design guidance from Sir Yvan",
        "CampusVerse is positioned to compete in scope and presentation, not proven better"
      ],
      criteria: [
        { station: "Gap", status: "Literature" },
        { station: "Fit", status: "Six sources" },
        { station: "Boundary", status: "No outcome claim" }
      ],
      stillToProve: ["School approval", "Student outcomes", "Superiority"],
      cards: [
        card("Memorize", "“Sources explain why the design is reasonable. They do not prove approval, outcomes or superiority.”", "Paper §III and §IX", "Use the six-source bibliography in the paper; name the boundary after every citation."),
        card("Centralized view", "Sample activities, deadlines and status only.", "Paper §IV", "No live teacher accounts, real submissions or automatic reminders.")
      ],
      scene: { id: "evidence-observatory", tally: "Citation-heavy", stationCount: "Source fit", stillLabel: "Do not overclaim", reactions: reactions("Cite the fit, name the limit.") }
    },
    {
      id: "reviewer-johndy", chapter: "XI", numeral: "R2", eyebrow: "Reviewer pack · Johndy Jade Joel L. Blanco", title: "Johndy: Documentation",
      tagline: "Bibliography and source status", lead: "Johndy owns the bibliography, the 2020–2026 source set and the rule that a checked link is not a fact check.",
      points: [
        "Grepon, Gunawan, Johari, Lo, Fithriyaningrum and Piller are the six sources",
        "Grepon gives records context; Gunawan and Piller give school-web content context",
        "Lo gives learning-resource design; Fithriyaningrum gives accessibility duties",
        "Johari balances communication value against teacher workload",
        "Every annotation says what the source does not prove",
        "DOQLE and the EAPIHS Digital Direction Map are unnumbered local design references only"
      ],
      criteria: [
        { station: "Fit", status: "Six sources" },
        { station: "Status", status: "Draft vs checked" },
        { station: "Limits", status: "Stated per source" }
      ],
      stillToProve: ["Named reviewer", "School approval", "Learning outcomes"],
      cards: [card("Memorize", "“A working link is a working link, not verification, endorsement or approval.”", "Paper §IX", "Keep editorial draft, candidate and verified statuses distinct; DOQLE and the EAPIHS Digital Direction Map stay out of the numbering.")],
      scene: { id: "evidence-observatory", tally: "2020–2026", stationCount: "Six sources", stillLabel: "Local note excluded", reactions: reactions("Keep the bibliography clean.") }
    },
    {
      id: "reviewer-rihana", chapter: "XI", numeral: "R3", eyebrow: "Reviewer pack · Rihana Ogatis", title: "Rihana: Layers and Walkthrough",
      tagline: "Users, forms and visual evidence", lead: "Rihana owns the two built components, the two evaluation labels and the app walkthrough.",
      points: [
        "Two components in visitor order: EAP Portal (LMS/portal front door), CampusVerse website, school-process demonstration",
        "Two evaluation labels: student and admin-side forms view",
        "Forms repository is a sample SF1–SF10 catalogue",
        "Demo includes checklist, handoff, export and sample summary"
      ],
      handover: ["Portal", "Workspace", "Demo entrance", "Sample forms", "Sample only"],
      cards: [card("Memorize", "“The demo shows how forms could be organized; it does not handle real records or staff permission.”", "Paper §V", "School-form tools stay off the student landing page and dashboard.")],
      scene: { id: "handover-library", handoverLabel: "Walkthrough", ownershipLabel: "EAP Portal", reviewLabel: "Workspace", privacyLabel: "Demo", eventLabel: "Forms", finalLabel: "Sample only", reactions: reactions("Show the visitor order.") }
    },
    {
      id: "reviewer-daniella", chapter: "XI", numeral: "R4", eyebrow: "Reviewer pack · Daniella Pauleen Bangero", title: "Daniella: Cost and Evaluation",
      tagline: "No-cent build and planned feedback", lead: "Daniella owns cost, limitations, the feedback plan and maintenance.",
      points: [
        "We don't spend even a cent for implementing this project, and all the work is done",
        "No fund source is claimed; devices, internet and available tools were already there",
        "No student survey was completed and no named reviewer signed a review",
        "Feedback is planned after approval on clarity, usefulness and navigation"
      ],
      cards: [card("Memorize", "“We spent no implementation money and claim no fund source. A later public domain name for the EAP Portal needs a real quotation and school approval; no amount is invented.”", "Paper §VI and §VIII", "Sustainability depends on school ownership, accurate content and termly review.")],
      scene: { id: "zero-cost", total: "₱0 spent", totalLabel: "Implementation", freeLabel: "Available tools", deviceLabel: "Existing devices", approvalLabel: "Future approval", approvalText: "Quotes first", reactions: reactions("No cent spent, no total invented.") }
    },
    {
      id: "reviewer-qa", chapter: "XI", numeral: "R5", eyebrow: "Reviewer pack · Q&A", title: "Q&A Discipline",
      tagline: "Short answers with built-in limits", lead: "These answers are designed to be memorized without drifting into approval, security or outcome claims.",
      points: [
        "Not tested with students yet; feedback is planned after approval",
        "Not approved; signature and approval lines are blank",
        "Not the official live CMS/LMS or production secure; the EAP Portal is a bundled copy",
        "Not proven better; no comparison study was run"
      ],
      cards: [card("Full map", "The complete Q&A table is in REVIEWER.md and the presenter kit.", "REVIEWER.md", "Use short answers, then stop. Do not extend an answer beyond the paper.")],
      scene: { id: "thank-you", mark: "Q&A", line: "Answer, then stop", reactions: reactions("Short answers. Clear limits.") }
    },

    {
      id: "final-thanks", chapter: "XII", numeral: "XII", eyebrow: "Closing", title: "Thank You",
      tagline: "Questions are welcome", lead: "Show the two components, name the evidence, and hand over the reviewer pack.",
      points: ["Two built components", "Two evaluation labels", "No-cent implementation", "Evidence, not claims"],
      cards: [card("Final line", "CampusVerse is prepared, sample-only and positioned to compete in scope and presentation.", "Paper §VII", "Approval, review and real classroom use remain future work.")],
      scene: { id: "thank-you", mark: "CampusVerse", line: "Evidence, not claims", reactions: reactions("Questions are welcome.") }
    }
  ],

  qaMap: [
    { question: "Did you test with students?", answer: "Not yet. The paper reports prototype checks only. A short survey or interview is planned after approval.", evidence: "Paper §VII–VIII", status: "Planned" },
    { question: "Is CampusVerse or the EAP Portal approved?", answer: "No. The paper is prepared for defence; the approval and signature lines remain blank, and the EAP Portal is a bundled copy, not the official live school CMS.", evidence: "Proposal letter, §I and §V", status: "Not approved" },
    { question: "Is it production secure?", answer: "No. Demo mode is local-only; the forms area uses sample data, no live staff permissions and no real learner records.", evidence: "AGENTS.md and Paper §V", status: "Sample-only" },
    { question: "What did Sir Yvan recommend?", answer: "Two users — students and an admin-side school forms view — plus a school forms repository. We treat this as local design guidance, not published evidence.", evidence: "Paper §III", status: "Local guidance" },
    { question: "How much did it cost?", answer: "We don't spend even a cent for implementing this project, and all the work is done. No fund source is claimed and no amount is invented. If a public domain name is needed for the EAP Portal later, buy it only after a real quotation and school approval.", evidence: "Paper §VI", status: "No-cent build" },
    { question: "Which sources support the design?", answer: "Six 2020–2026 studies: Grepon, Gunawan, Johari, Lo, Fithriyaningrum and Piller. Each annotation states what it does not prove; none evaluated CampusVerse or proved outcomes, security or superiority. DOQLE and the EAPIHS Digital Direction Map are unnumbered local design references.", evidence: "Paper §IX", status: "Six sources" },
    { question: "Does it handle real student records?", answer: "No. The Records Lab uses sample information and a demo code. No names, LRNs, grades, attendance or scanned forms are accepted.", evidence: "Paper §V", status: "Sample-only" },
    { question: "Is the teacher view live?", answer: "No. It is a sample-only design direction for activities, deadlines and status. There are no live teacher accounts or real submissions.", evidence: "Paper §IV", status: "Sample-only" },
    { question: "Is it better than another app?", answer: "We do not claim that. CampusVerse is positioned to compete in scope and presentation; no comparison study was run.", evidence: "Paper §VII", status: "Not measured" }
  ],

  unverified: [
    "School approval, official EAP Portal content and confirmation of faculty details and photographs.",
    "Student survey, interview and named reviewer signature.",
    "Live staff accounts, official cloud storage, real learner records and production security.",
    "Firebase rules, indexes, Storage and two-client behaviour under real accounts.",
    "Production authentication, physical-device, Safari/Firefox/Edge and screen-reader checks.",
    "Measured learning improvement, engagement gain or superiority over another tool.",
    "DepEd or school endorsement of the SF1–SF10 catalogue and the forms demonstration.",
    "Any future hosting, domain or printing cost, including a public domain name for the EAP Portal, until a real quotation and school approval exist."
  ]
};

export default content;
