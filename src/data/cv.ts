// ─────────────────────────────────────────────────────────────
//  cv.ts  ·  everything on /experience.   source of truth: the cv pdf
//  (Shradha_Lakshman_CV_HPE_2026_final.pdf, kept at /public/shradha-lakshman-cv.pdf)
//  swap the pdf file whenever you have the 1-page version; the link stays the same.
// ─────────────────────────────────────────────────────────────

export const cvHref = "/shradha-lakshman-cv.pdf";

export const profile =
  "i'm a licensed dental hygienist (UBC, 2026) who also teaches and builds. i've worked on health-science curriculum, run oral-health workshops in the community, mentored students, and made an hiv education game. i like turning clinical evidence into things people actually want to use.";

export const strengths = [
  "teaching: co-taught motivational interviewing at UBC",
  "accessibility: audited course materials used by 2,000+ students",
  "research: scoping review on digital hiv education",
  "building: eureka: questscapes, contextomy, sitarify",
];

export const researchInterests = [
  "health professions education",
  "participatory, learner-centred design",
  "interprofessional education",
  "hiv and oral health education",
  "accessible, bilingual learning design",
  "digital and game-based learning",
];

export type Job = { role: string; org: string; when: string; status?: "current" | "completed"; bullets: string[]; /** the role links to its polaroid project page */ href?: string; /** underline the role in lilac (no link) */ underline?: boolean; /** e-portfolio posts that go with this role (keys from eportfolio.ts) */ posts?: string[] };

export const jobs: Job[] = [
  {
    role: "licensed dental hygienist (part-time)",
    underline: true,
    org: "Joyce Wu Dental, Richmond, BC",
    when: "aug 2026–present",
    status: "current",
    bullets: [
      "i provide preventive oral healthcare in a clinical dental setting, and explain to each patient what's going on in their mouth and what to do about it.",
      "i keep the clinical documentation and work with the rest of the dental team.",
    ],
  },
  {
    role: "operations executive, programs & events",
    org: "Vancouver Coworking Atelier Society (nonprofit)",
    when: "sep 2025–present",
    status: "current",
    posts: ["oralhealth-in-unexpected-spaces"],
    bullets: [
      "i plan the events: venues, schedules, merchandise, and program materials, and i write up what happened.",
      "i help run steam-focused networking events that are open to everyone.",
    ],
  },
  {
    role: "founder, eureka: questscapes— youth hiv and oral health education game",
    org: "independent project",
    when: "concept 2024–present",
    status: "current",
    posts: ["sel-hiv-oralhealth"],
    bullets: [
      "i'm designing a bilingual (English/French), top-down web game for ages 15–24 that teaches sexual health and oral health together. combat is trivia, and wrong answers get a short explanation.",
      "i write the learning content in English and French, and i'm designing to WCAG 2.2 AA accessibility standards, with accessibility and usability testing planned.",
      "it has raised more than $2,000 from the LetsStopAIDS bursary and the Marilyn Dionne Teed Memorial Award, plus my own income and savings.",
      "i led a rapid scoping review of digital hiv education interventions for youth (2025–26), which is the evidence base for the content and design.",
      "i turn academic research into plain language for young people, and try to keep it free of stigma.",
    ],
  },
  {
    role: "collaborative health education (che) project assistant",
    href: "/projects/che-project",
    org: "UBC Health, University of British Columbia",
    when: "may–aug 2025",
    status: "completed",
    bullets: [
      "i fixed accessibility problems in course materials used by 2,000+ learners across 14 health programs, and made them clearer and more consistent.",
      "i co-wrote the interprofessional education facilitator guide (3rd ed.) and helped with orientation materials.",
      "i designed a simplified, icon-based version of the CIHC competency framework and contributed to its French version (the référentiel).",
      "i designed interprofessional workshops on collaborative decision-making, health informatics, ethics, professionalism, and substance use.",
    ],
  },
  {
    role: "community-based dental hygiene practitioner (student)",
    org: "UBC · Union Gospel Mission · Pioneer Community Living Association · Elizabeth Fry Society",
    when: "jan 2024–apr 2026",
    status: "completed",
    posts: ["prevention-with-impact-ugm", "de-escalation-in-patient-care", "redefining-courage"],
    bullets: [
      "i did oral-health assessments, following standard protocols, with people who have trouble getting dental care.",
      "i explained health information in plain, trauma-informed terms, and worked with the care teams on referrals.",
    ],
  },
  {
    role: "oral health educator",
    org: "UBC · Skwo:wech Elementary School · S.U.C.C.E.S.S. Simon Ky Lee Care Home · Union Gospel Mission · Pioneer Community Living Association · Elizabeth Fry Society",
    when: "jan 2024–apr 2026",
    status: "completed",
    posts: ["ltc-raisingthebar", "oral-cancer-screening-clinic"],
    bullets: [
      "i taught oral health to different audiences, from kids to seniors, and changed the explanation to suit who was in the room while keeping to the guidelines.",
      "i helped at outreach clinics and free oral-cancer screenings by explaining what people could do next.",
    ],
  },
];

export const education = {
  degree: "bachelor of dental sciences (dental hygiene)",
  school: "University of British Columbia, Faculty of Dentistry",
  when: "sep 2022–may 2026 · graduated",
  /** reflections written for coursework (e-portfolio posts) */
  posts: ["dh-chx-prescription-rights", "dh-epinephrine-prescription-rights", "my-first-ever-digital-scan", "ipe-2023-2024-reflection", "y2-patchwork-summary"],
  coursework: ["oral epidemiology", "health policy and advocacy", "preventive and community health", "professionalism", "social entrepreneurship"],
  licensure: "licensed dental hygienist, BC College of Oral Health Professionals (2026–present).",
  /** directed studies and research training (shown under education) */
  research: [
    "directed studies, final year (2025–26): a rapid scoping review of digital hiv education interventions for youth, supervised by Carrie Krekoski.",
    "research ethics training: course on research ethics (TCPS 2: CORE 2022), completed february 14, 2026.",
  ],
  awards: [
    {
      title: "Marilyn Dionne Teed Memorial Award",
      body: "honours the memory of Marilyn Dionne Teed and goes to a graduating dental hygiene student who shows outstanding integrity, dedication, loyalty, and perseverance. my award went toward funding eureka: questscapes.",
    },
    {
      title: "eureka: questscapes— project funding",
      body: "more than $2,000 combined from the LetsStopAIDS bursary ($800) and the Marilyn Dionne Teed Memorial Award, plus my own income and savings, to develop the platform.",
    },
    {
      title: "LetsStopAIDS bursary, $800",
      body: "went toward eureka: questscapes, which also placed second at the LetsStopAIDS pitch competition (2024).",
    },
    {
      title: "featured in Impressions magazine, UBC Faculty of Dentistry",
      body: "the 2026 edition ran a feature on eureka: questscapes, titled a new game plan for hiv/aids education (november 2026).",
      href: "https://www.dentistry.ubc.ca/a-new-game-plan-for-hiv-aids-education/",
    },
  ],
};

export const leadership = [
  { role: "academic dental careers fellowship program fellow", org: "American Dental Education Association (ADEA) · UBC Faculty of Dentistry · 2025–2026", posts: ["adea-adcfp", "mi-evidence-informed-dh-cc"], body: "delivered three teaching sessions (one lecture each to first- and second-year dental students, plus a guest lecture for senior dental hygiene students), and evaluated the motivational interviewing session with pre/post questionnaires (43 matched pairs; self-reported, descriptive data)." },
  { role: "dental hygiene representative", org: "2025 healthcare travelling roadshow · Northern BC", href: "/projects/roadshow", posts: ["decolonizing-success"], body: "represented dental hygiene and shared career pathways and oral-health education with youth across Northern BC." },
  { role: "inaugural dental hygiene representative", org: "Student Professionalism & Ethics Association in Dentistry, UBC · dec 2023–apr 2026", posts: ["ubc-spea-inaugural-dh-rep", "carrying-confidentiality-forward"], body: "contributed to equity-driven, ethics-informed student leadership." },
  { role: "peer mentor", org: "UBC Faculty of Dentistry", body: "mentored 53 junior students, mostly on how to study." },
  { role: "booth representative", org: "Canadian Society for Disability and Oral Health · Pacific Dental Conference · 5–7 march 2026", body: "talked with conference attendees about making care work for patients with disabilities." },
  { role: "conference volunteer", org: "UBC Health · Bridging Research and Action Conference · may 2025", body: "provided administrative and organizational support as a volunteer." },
  { role: "student volunteer dental hygienist", org: "Pacific Oral Health Centre · Surrey-Newton Rotary Club · 28 september 2025", body: "did intra- and extra-oral exams at a targeted oral cancer screening event, and counselled South Asian community members on betel leaf and quid use and its link to oropharyngeal and other cancers." },
];

export const talks = [
  { title: "Canadian Oral Health Summit", href: "/projects/adea-fellowship", posts: ["adea-adcfp"], role: "poster and oral presenter", body: "presented work evaluating fellowship activities and learner outcomes (20 june 2026, Saskatoon)." },
  { title: "gamification and digital hiv health education for youth", role: "research presenter (hybrid)", body: "presented my rapid scoping review in a session i hosted myself at UBC Health in Vancouver, to students and faculty from several health disciplines and universities, in person and on Zoom (31 march 2026)." },
  { title: "DHYG 410 guest lecture", role: "guest lecturer, senior dental hygiene course", body: "a 20-minute talk with discussion on how to run a scoping review, drawing on my gamified hiv education guided study." },
  { title: "Pacific Dental Conference", role: "booth representative, Canadian Society for Disability and Oral Health (5–7 march 2026)", body: "talked with conference attendees about making care work for patients with disabilities." },
  { title: "How to Be A Cunning Linguist", role: "workshop facilitator (8 june 2025)", body: "an interactive workshop, hosted by me at UBC Sauder (room 295), on the wonders and drawbacks of the international phonetic alphabet (ipa). we covered how speech sounds are made, what the ipa does well (standardized, precise, useful in speech therapy) and where it falls short (time-consuming, impractical, not inclusive of textual learners), then the methods i use instead for singing in other languages: immersion, mimicry and shadowing, and a four-step music analysis from original script to poetic translation. in the live demonstration we compared sounds across Tamil, Mandarin, Russian and Portuguese, volunteers from the audience made sounds they'd never made before, and i showed how i use the ipa in lyric analysis before performing a song in another language. the session closed with q&a." },
  { title: "mentorship panels", role: "panelist, year 2 and year 3 panels", body: "senior student mentorship panels at the UBC Faculty of Dentistry." },
];

/** formal citations, in the site's voice: lowercase titles and roles; names and acronyms keep their capitals */
export const publications: { group: string; items: string[]; posts?: string[] }[] = [
  {
    group: "manuscripts and presentations",
    items: [
      "Lakshman S. retrospective evaluation of a dental teaching fellowship program [poster and oral presentation]. Canadian Oral Health Summit; 2026 Jun 20; Saskatoon, SK.",
      "Lakshman S. gamification and digital hiv health education for youth [research presentation, hybrid: in person and on Zoom]. self-hosted session; conference room, UBC Health building, Vancouver, BC; 2026 Mar 31. audience of students and faculty from several health disciplines and universities.",
      "Lakshman S, Krekoski C. rapid scoping review of digital hiv education interventions for youth [manuscript in preparation]. reported according to PRISMA-ScR.",
    ],
  },
  {
    group: "interprofessional education resources",
    items: [
      "Collaborative Health Education Enrichment Working Group (includes Lakshman S). interprofessional education (ipe) facilitator guide. 3rd ed. Vancouver (BC): University of British Columbia Health; 2025.",
    ],
  },
  {
    group: "national framework contributions (cihc)",
    items: [
      "Lakshman S, designer. Canadian Interprofessional Health Collaborative (CIHC). simplified competency framework for advancing collaboration [Internet]. Vancouver (BC): CIHC; 2025.",
      "Lakshman S, designer. Canadian Interprofessional Health Collaborative (CIHC). référentiel de compétences du CPIS pour l'avancement de la collaboration en santé et services sociaux— version simplifiée [Internet]. Vancouver (BC): CIHC; 2025.",
    ],
  },
  {
    group: "educational curriculum development",
    items: [
      "Lakshman S, designer. collaborative decision-making: interprofessional workshop [slide deck; internal educational resource]. Vancouver (BC): UBC Health, University of British Columbia; 2025.",
      "Lakshman S, designer. health informatics: interprofessional workshop [slide deck; internal educational resource]. Vancouver (BC): UBC Health, University of British Columbia; 2025.",
      "Lakshman S, designer. iEthics Q1: foundations of ethical practice [slide deck; internal educational resource]. Vancouver (BC): UBC Health, University of British Columbia; 2025.",
      "Lakshman S, designer. iEthics Q3: interprofessional ethical decision-making [slide deck; internal educational resource]. Vancouver (BC): UBC Health, University of British Columbia; 2025.",
      "Lakshman S, designer. substance use education: interprofessional workshop [slide deck; internal educational resource]. Vancouver (BC): UBC Health, University of British Columbia; 2025.",
      "Lakshman S, designer. professionalism: interprofessional workshop [slide deck; internal educational resource]. Vancouver (BC): UBC Health, University of British Columbia; 2025.",
    ],
  },
  {
    group: "teaching",
    posts: ["mi-evidence-informed-dh-cc"],
    items: [
      "Lakshman S, lecturer. interprofessional education & integrated curriculum orientation [lecture and slides]. Vancouver (BC): UBC Faculty of Dentistry, University of British Columbia; 2025.",
      "Lakshman S, lecturer. compassionate conversations… (motivational interviewing) [lecture and slides]. Vancouver (BC): UBC Faculty of Dentistry, University of British Columbia; 2026.",
    ],
  },
  {
    group: "media and knowledge translation",
    items: [
      "Lakshman S, student contributor. University of British Columbia, UBC Health. 2025 UBC Health ipe student orientation video [Internet]. Vancouver (BC): University of British Columbia; 2025. available from: https://learning.media.ubc.ca/media/2025+UBC+Health+Student+Orientation+Video/0_jhxo7u68",
    ],
  },
];

export const skills = {
  tools: ["Microsoft Office", "Google Workspace", "Figma", "RStudio", "ai-assisted / agentic coding tools (self-directed, small-project prototyping)"],
  certifications: ["Basic Life Support (BLS) for health care professionals (CPR)"],
  memberships: ["Canadian Dental Hygienists Association (CDHA)", "BC Dental Hygienists' Association (BCDHA)", "American Dental Education Association (ADEA)"],
};
