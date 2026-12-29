/** Bilingual portfolio content. Case-study status describes evidence available at the time of this refresh, not a promise of live hosting. */
export type Lang = "en" | "mn";
export type T = Record<Lang, string>;
const tr = (en: string, mn: string): T => ({ en, mn });
export const asset = (path: string) => path.startsWith("/") ? (process.env.NEXT_PUBLIC_BASE_PATH || "") + path : path;

export const profile = {
  brand: "B. Unenbat",
  name: tr("Batbaatar Unenbat", "Батбаатарын Үнэнбат"),
  role: tr("Full-stack Developer", "Full-stack хөгжүүлэгч"),
  location: tr("Ulaanbaatar, Mongolia", "Улаанбаатар, Монгол"),
  availability: tr("Open to full-time, contract and remote roles", "Бүтэн цагийн, гэрээт болон зайнаас ажиллах боломжид нээлттэй"),
  email: "batbaatarunenbat20@gmail.com",
  photo: "/portrait.jpg",
  cv: tr("/resume.pdf", "/resume-mn.pdf"),
  calendly: "",
  socials: {
    github: "https://github.com/unenbat623",
    linkedin: "https://www.linkedin.com/in/b-unenbat-7a4b7823b/",
    x: "",
    facebook: "",
    instagram: "",
  },
};

export const nav = [
  { id: "experience", label: tr("Experience", "Туршлага") },
  { id: "work", label: tr("Projects", "Төсөл") },
  { id: "stack", label: tr("Skills", "Ур чадвар") },
  { id: "education", label: tr("Education", "Боловсрол") },
  { id: "contact", label: tr("Contact", "Холбоо барих") },
];

export const marquee = [
  tr("OPEN TO FULL-TIME · CONTRACT · REMOTE ROLES", "БҮТЭН ЦАГИЙН · ГЭРЭЭТ · ЗАЙНААС АЖИЛЛАХ БОЛОМЖИД НЭЭЛТТЭЙ"),
  tr("FULL-STACK DEVELOPMENT", "FULL-STACK ХӨГЖҮҮЛЭЛТ"),
  tr("REACT · NEXT.JS · TYPESCRIPT · NODE.JS · POSTGRESQL", "REACT · NEXT.JS · TYPESCRIPT · NODE.JS · POSTGRESQL"),
  tr("BASED IN ULAANBAATAR · UTC+8", "УЛААНБААТАР · UTC+8"),
];

export const hero = {
  greeting: tr("Hello, I'm", "Сайн байна уу, намайг"),
  subtitle: tr("Full-stack Developer", "Full-stack хөгжүүлэгч"),
  buildsPrefix: tr("I build", "Миний чиглэл"),
  builds: [
    tr("React & Next.js apps", "React ба Next.js апп"),
    tr("REST & GraphQL APIs", "REST ба GraphQL API"),
    tr("data-driven workflows", "Өгөгдөлд суурилсан систем"),
  ],
  description: tr(
    "I build web applications and business systems across the interface, API and database. My experience includes enterprise KPI reporting, tender workflow automation, multi-tenant SaaS and AI-assisted tools. I care about maintainable code, practical testing and usable interfaces.",
    "Вэб апп болон бизнесийн системийг интерфэйс, API, өгөгдлийн сангийн түвшинд хөгжүүлдэг. Байгууллагын KPI тайлагнал, тендерийн автоматжуулалт, олон байгууллага ашиглах SaaS болон AI хэрэгсэл дээр ажилласан. Цэгцтэй код, тест, ашиглахад хялбар интерфэйсийг чухалчилдаг."
  ),
  ctaPrimary: tr("Download résumé", "CV татах"),
  ctaSecondary: tr("View projects", "Төслүүдийг үзэх"),
  ctaTertiary: tr("Contact me", "Холбогдох"),
  badge: tr("Open to work", "Ажилд нээлттэй"),
  snippet: [
    "// product engineering",
    "type FullStack = {",
    '  frontend: "React / Next.js";',
    '  backend: "Node.js / FastAPI";',
    '  data: "PostgreSQL";',
    '  workflow: "Git + tests";',
    "};",
  ],
};

export const services = {
  eyebrow: tr("Capabilities", "Чиглэл"),
  title: tr("How I can contribute.", "Хэрхэн хувь нэмэр оруулах вэ."),
  intro: tr("Focused on practical engineering for teams and products.", "Баг болон бүтээгдэхүүнд хэрэгтэй бодит шийдэл хөгжүүлдэг."),
  meta: [
    tr("Ulaanbaatar · UTC+8", "Улаанбаатар · UTC+8"),
    tr("Full-time · contract · remote", "Бүтэн цаг · гэрээт · зайнаас"),
  ],
  items: [
    {
      title: tr("Full-stack web applications", "Full-stack вэб апп"),
      body: tr("Responsive user interfaces, authenticated workflows, APIs, relational data models and integration testing.", "Responsive интерфэйс, нэвтрэлттэй үйлдлүүд, API, холбоост өгөгдлийн загвар болон интеграцийн тест."),
      tags: ["Next.js", "React", "TypeScript", "PostgreSQL"],
    },
    {
      title: tr("Business systems & automation", "Бизнесийн систем ба автоматжуулалт"),
      body: tr("Operational dashboards, structured approval flows, reporting, integrations and workflow automation.", "Үйл ажиллагааны хяналтын самбар, баталгаажуулалтын урсгал, тайлан, интеграц болон процессын автоматжуулалт."),
      tags: ["REST", "FastAPI", "Node.js", "n8n"],
    },
    {
      title: tr("Reliable product delivery", "Найдвартай бүтээгдэхүүн хөгжүүлэлт"),
      body: tr("Git-based collaboration, version-controlled changes, validation, testing and deployment troubleshooting.", "Git дээрх багийн ажиллагаа, өөрчлөлтийн хувилбар хяналт, баталгаажуулалт, тест болон байршуулалтын асуудлыг шийдвэрлэх."),
      tags: ["Git", "GitLab", "Docker", "Testing"],
    },
  ],
  cta: tr("Get in touch", "Холбогдох"),
};

export const experience = {
  eyebrow: tr("Experience", "Туршлага"),
  title: tr("Professional experience.", "Мэргэжлийн туршлага."),
  intro: tr("Selected roles and concrete delivery outcomes.", "Ажлын байрууд болон бодитоор хүлээлгэн өгсөн үр дүн."),
  items: [
    {
      company: "Tavan Bogd Group",
      logo: "/img/company/company-tavanbogd.svg",
      role: tr("Full-stack developer · contract projects", "Full-stack хөгжүүлэгч · гэрээт төслүүд"),
      period: tr("2026", "2026 он"),
      body: tr("Delivered work across two enterprise systems during a two-month contract: KPI NextGen entered production, with GitLab-based performance scoring and reporting. TBON tender management core workflows were delivered to testing. Worked with GitLab merge requests, issue tracking and integration workflows.", "Хоёр сарын гэрээний хүрээнд байгууллагын хоёр систем дээр ажилласан. KPI NextGen нь GitLab-ийн өгөгдөлд суурилсан үнэлгээ, тайлангийн хамт production орчинд нэвтэрсэн. TBON тендерийн удирдлагын үндсэн урсгалыг тестийн шатанд хүлээлгэн өгсөн. GitLab merge request, issue tracking, интеграцийн ажлын урсгал ашигласан."),
      skills: ["React", "TypeScript", "PostgreSQL", "REST API", "GitLab", "Docker"],
    },
    {
      company: "Dev and Soft",
      logo: "/img/company/company-devandsoft.svg",
      role: tr("Full-stack developer", "Full-stack хөгжүүлэгч"),
      period: tr("Sep 2025 – Nov 2025", "2025.09–2025.11"),
      body: tr("Developed internal and client-facing web applications, working with React, GraphQL, Node.js, PostgreSQL and AWS deployment workflows.", "Дотоод болон захиалагчид зориулсан вэб апп хөгжүүлж, React, GraphQL, Node.js, PostgreSQL болон AWS байршуулалтын урсгалтай ажилласан."),
      skills: ["React", "GraphQL", "Node.js", "Tailwind CSS", "PostgreSQL", "AWS"],
    },
    {
      company: "Tixy Digital",
      logo: "/img/company/company-tixy.svg",
      role: tr("Full-stack developer", "Full-stack хөгжүүлэгч"),
      period: tr("Jun 2024 – Sep 2024", "2024.06–2024.09"),
      body: tr("Contributed to client web projects through responsive UI development, API integration, bug fixes and performance improvements.", "Захиалагчийн вэб төслүүдэд responsive UI хөгжүүлэлт, API интеграц, алдаа засвар, гүйцэтгэлийн сайжруулалтаар хувь нэмэр оруулсан."),
      skills: ["React", "TypeScript", "Node.js", "GraphQL", "Tailwind CSS"],
    },
  ],
};

export type ProjectCategory = "web app" | "enterprise" | "automation" | "game";
export type Project = {
  name: string;
  year: T;
  description: T;
  result: T;
  status: T;
  scope: T;
  tags: string[];
  image: string;
  imageAlt: T;
  evidence?: { image: string; alt: T }[];
  evidenceCaption?: T;
  category: ProjectCategory;
  href?: string;
  repo?: string;
  featured?: boolean;
};

const publicCode = (repo: string) => `https://github.com/unenbat623/${repo}`;
const screenshot = (file: string) => `/img/projects/${file}`;
const illustration = (name: string) => tr(`${name} architecture illustration (not a live screenshot)`, `${name} архитектурын дүрслэл (бодит интерфэйсийн зураг биш)`);
const preview = (name: string) => tr(`${name} project preview`, `${name} төслийн урьдчилсан зураг`);

export const work = {
  eyebrow: tr("Selected projects", "Сонгосон төслүүд"),
  title: tr("Production work and prototypes.", "Бодит ажил ба хөгжүүлэлтийн төслүүд."),
  intro: tr("A curated selection of enterprise, web and automation projects. Each card identifies its scope and delivery state. Public code is linked where available; internal client systems have no public demo.", "Байгууллагын систем, вэб болон автоматжуулалтын сонгосон ажлууд. Карт бүр төслийн хүрээ, хүргэлтийн төлөвийг харуулна. Нээлттэй кодын холбоосыг оруулсан; байгууллагын дотоод системийн демо нийтэд нээлттэй биш."),
  filters: [
    { id: "all", label: tr("All", "Бүгд") },
    { id: "enterprise", label: tr("Enterprise", "Байгууллагын систем") },
    { id: "web app", label: tr("Web apps", "Вэб апп") },
    { id: "automation", label: tr("Automation", "Автоматжуулалт") },
    { id: "game", label: tr("Game systems", "Тоглоомын систем") },
  ],
  showAll: tr("Show all projects", "Бүх төслийг үзэх"),
  showLess: tr("Show fewer projects", "Хураах"),
  cta: tr("Demo", "Демо"),
  repoCta: tr("Source code", "Эх код"),
  private: tr("No public demo or source", "Нээлттэй демо, эх код байхгүй"),
  resultLabel: tr("Delivery / evidence", "Хүргэлт / нотолгоо"),
  scopeLabel: tr("Project scope", "Төслийн хүрээ"),
  items: [
    {
      name: "KPI NextGen",
      year: tr("2026", "2026 он"),
      description: tr("Enterprise performance reporting for development teams: GitLab data integration, KPI groups and scoring, dashboards and period comparisons.", "Хөгжүүлэлтийн багийн гүйцэтгэлийг GitLab-ийн өгөгдлөөс нэгтгэж, KPI бүлэг, үнэлгээ, хяналтын самбар, хугацааны харьцуулалт гаргах систем."),
      result: tr("Entered production during the contract; no claim of current uptime. Internal source and data are not public.", "Гэрээний хугацаанд production-д нэвтэрсэн; одоогийн ажиллагааны төлөвийг баталгаажуулаагүй. Дотоод код, өгөгдөл нийтэд нээлттэй биш."),
      status: tr("Production delivery", "Production хүргэлт"),
      scope: tr("Enterprise contract", "Байгууллагын гэрээт ажил"),
      tags: ["GitLab", "TypeScript", "REST API", "PostgreSQL", "Reporting"],
      image: screenshot("kpi-case.svg"),
      imageAlt: illustration("KPI NextGen"),
      category: "enterprise",
      featured: true,
    },
    {
      name: "TBON · Tender management",
      year: tr("2026", "2026 он"),
      description: tr("Tender operations platform covering automated intake, search, assignment, document workflows, pricing support and three access-role levels.", "Тендерийн автомат бүртгэл, хайлт, хуваарилалт, баримт бичгийн урсгал, үнийн тооцоолол, гурван түвшний эрх бүхий систем."),
      result: tr("Core workflows delivered to testing; not represented as a live production release. Internal source and data are not public.", "Үндсэн урсгалыг тестийн шатанд хүлээлгэн өгсөн; production-д гарсан гэж үзүүлэхгүй. Дотоод код, өгөгдөл нийтэд нээлттэй биш."),
      status: tr("Delivered to testing", "Тестийн шатанд хүргэсэн"),
      scope: tr("Enterprise contract", "Байгууллагын гэрээт ажил"),
      tags: ["Next.js", "FastAPI", "PostgreSQL", "RBAC", "Automation"],
      image: screenshot("tbon-case.svg"),
      imageAlt: illustration("TBON"),
      category: "enterprise",
      featured: true,
    },
    {
      name: "Cafely · Restaurant & café SaaS",
      year: tr("2026", "2026 он"),
      description: tr("Multi-tenant restaurant website and QR menu platform with shop-scoped dashboards, themes, item management and reservations.", "Ресторан, кофешопын олон байгууллагад зориулсан вэб сайт ба QR цэсийн платформ. Дэлгүүр тус бүрийн самбар, загвар, бараа болон захиалгын удирдлагатай."),
      result: tr("Ordering-workflow PR #3 and Cloudflare release-automation PR #8 are merged into main. PR #3 passed CI and browser tests with fixture data; hosted production operation remains unverified.", "Захиалгын урсгалын PR #3 болон Cloudflare release автоматжуулалтын PR #8 нь main-д нэгтгэгдсэн. PR #3-ын CI, браузерийн тестүүд жишээ өгөгдөлтэй тэнцсэн; production орчны ажиллагааг хараахан баталгаажуулаагүй."),
      status: tr("Active development", "Хөгжүүлэлт үргэлжилж буй"),
      scope: tr("Personal SaaS project", "Хувийн SaaS төсөл"),
      tags: ["Next.js", "React", "TypeScript", "SQLite", "Multi-tenant SaaS"],
      image: screenshot("cafely.jpg"),
      imageAlt: preview("Cafely"),
      evidence: [
        { image: screenshot("cafely-browser-menu.png"), alt: tr("Cafely menu screenshot from a browser test", "Cafely цэсний браузерийн тестийн зураг") },
        { image: screenshot("cafely-browser-order.png"), alt: tr("Cafely mock order-ready screen from a browser test", "Cafely жишээ захиалга бэлэн болсон браузерийн тестийн зураг") },
      ],
      evidenceCaption: tr("PR #3 browser test · fixture data · not production", "PR #3 браузерийн тест · жишээ өгөгдөл · production биш"),
      category: "web app",
      repo: publicCode("cafely"),
      featured: true,
    },
    {
      name: "NOVA AI",
      year: tr("Dec 2026", "2026.12"),
      description: tr("Mongolian-language AI personal assistant prototype for calendar, contacts, email drafts and task workflows, using voice and n8n orchestration.", "Календарь, харилцагч, мэйл ноорог болон даалгаврын урсгалыг дуу хоолой, n8n ашиглан удирдах монгол хэлний AI туслахын прототип."),
      result: tr("Local production build; 12 Vitest and 3 Playwright checks passed, 8 n8n workflows imported. External service credentials and live voice quality remain unverified.", "Локал production build, Vitest 12, Playwright 3 шалгалт тэнцсэн, n8n-ийн 8 workflow импортлогдсон. Гадаад үйлчилгээний холболт болон шууд дууны чанарыг хараахан баталгаажаагүй."),
      status: tr("Locally tested prototype", "Локал тесттэй прототип"),
      scope: tr("University / personal project", "Сургалтын / хувийн төсөл"),
      tags: ["Next.js", "TypeScript", "n8n", "PostgreSQL", "Playwright"],
      image: screenshot("nova-case.svg"),
      imageAlt: illustration("NOVA AI"),
      category: "automation",
      featured: true,
    },
    {
      name: "Zity Shop",
      year: tr("Aug 2026", "2026.08"),
      description: tr("E-commerce application with Supabase auth, product catalog, cart, persistent order history and integrations designed for Chef and Odoo ERP.", "Supabase Auth нэвтрэлт, бүтээгдэхүүний каталог, сагс, хадгалагдах захиалгын түүх, Chef болон Odoo ERP интеграцтай цахим худалдааны апп."),
      result: tr("Public implementation includes explicit demo-mode guards. Real payment and ERP production connectivity not verified.", "Нээлттэй эх кодод демо горимыг ялгасан хамгаалалт бий. Бодит төлбөр, ERP production холболтыг баталгаажуулаагүй."),
      status: tr("Public implementation", "Нээлттэй хөгжүүлэлт"),
      scope: tr("E-commerce project", "Цахим худалдааны төсөл"),
      tags: ["React", "TypeScript", "Supabase", "Zustand", "Odoo ERP"],
      image: screenshot("zity-shop.jpg"),
      imageAlt: preview("Zity Shop"),
      category: "web app",
      repo: publicCode("zity-shop"),
      featured: true,
    },
    {
      name: "LifeReview",
      year: tr("2026", "2026 он"),
      description: tr("Universal review platform with category-specific catalogs, user profiles, ratings, review visibility, lists and social interaction.", "Ангилал тус бүрийн каталог, хэрэглэгчийн профайл, үнэлгээ, харагдацын эрх, жагсаалт болон сошиал харилцаатай нэгдсэн тойм бичих платформ."),
      result: tr("Public repository documents implementation and local setup for the web/API stack. Current hosted availability is not claimed.", "Нээлттэй эх кодод вэб/API бүтэц, ажиллуулах заавар, хөгжүүлэлт бий. Одоогийн байршуулалтын ажиллагааг баталгаажуулаагүй."),
      status: tr("Public implementation", "Нээлттэй хөгжүүлэлт"),
      scope: tr("Personal web product", "Хувийн вэб бүтээгдэхүүн"),
      tags: ["Next.js", "FastAPI", "SQLAlchemy", "PostgreSQL"],
      image: screenshot("review-case.svg"),
      imageAlt: illustration("LifeReview"),
      category: "web app",
      repo: publicCode("reviewer"),
      featured: true,
    },
    {
      name: "Document Studio · PDF Generator",
      year: tr("2026", "2026 он"),
      description: tr("Browser-based document editing, multi-format import, optional translation providers and PDF/Word export.", "Браузерт баримт бичиг засварлах, олон төрлийн файл импортлох, орчуулгын үйлчилгээ холбох, PDF/Word экспортлох хэрэгсэл."),
      result: tr("Public Node/Express implementation with Chromium PDF rendering. Hosted endpoint is not currently verified.", "Node/Express-ийн нээлттэй код, Chromium ашигласан PDF гаргалт. Байршуулсан үйлчилгээний ажиллагааг баталгаажуулаагүй."),
      status: tr("Public implementation", "Нээлттэй хөгжүүлэлт"),
      scope: tr("Document automation", "Баримт бичгийн автоматжуулалт"),
      tags: ["Node.js", "Express", "Chromium", "PDF", "DOCX"],
      image: screenshot("pdf-generate.png"),
      imageAlt: preview("Document Studio"),
      category: "automation",
      repo: publicCode("pdf-generate"),
    },
    {
      name: "Personal Life OS",
      year: tr("Aug 2026", "2026.08"),
      description: tr("Personal productivity platform scaffold using a Next.js frontend, FastAPI, PostgreSQL and Docker services. Includes an authenticated dashboard shell.", "Next.js frontend, FastAPI, PostgreSQL ба Docker үйлчилгээнд суурилсан хувийн бүтээмжийн платформын эхний бүтэц, нэвтрэлттэй самбар."),
      result: tr("Phase-one implementation documents 8/8 backend tests, registration, login and refresh sessions. Full life-management feature set remains a roadmap.", "Эхний шатны хөгжүүлэлтийн тайланд backend 8/8 тест, бүртгэл, нэвтрэлт, session шинэчлэлт туссан. Амьдралын удирдлагын бүрэн боломжууд нь хөгжүүлэлтийн төлөвлөгөөнд буй."),
      status: tr("Phase-one foundation", "Эхний шатны суурь"),
      scope: tr("Personal prototype", "Хувийн прототип"),
      tags: ["Next.js", "FastAPI", "SQLAlchemy", "PostgreSQL", "Docker"],
      image: screenshot("personal-lifestyle.png"),
      imageAlt: preview("Personal Life OS"),
      category: "web app",
      repo: publicCode("personal-lifestyle"),
    },
    {
      name: "JobPortal.mn",
      year: tr("Nov – Dec 2025", "2025.11–2025.12"),
      description: tr("Mongolian job portal project connecting job seekers and employers, with CV and applicant workflows.", "Ажил хайгч болон ажил олгогчийг CV, анкетын урсгалаар холбох Монголын ажлын зарын төсөл."),
      result: tr("Public code and project design documentation are available; current live deployment not verified.", "Эх код, төслийн загварын баримт бичиг нээлттэй; одоогийн production ажиллагааг баталгаажуулаагүй."),
      status: tr("Public project", "Нээлттэй төсөл"),
      scope: tr("Web application", "Вэб апп"),
      tags: ["React", "TypeScript", "ATS"],
      image: screenshot("jobportal.png"),
      imageAlt: preview("JobPortal.mn"),
      category: "web app",
      repo: publicCode("JobPortal.mn"),
    },
    {
      name: "Central Cinema",
      year: tr("Apr – Jun 2024", "2024.04–2024.06"),
      description: tr("Cinema customer-facing and administration interfaces for movie browsing, halls and showtime management.", "Кино үзэгчийн болон админы интерфэйс, кино, танхим, үзвэрийн цагийн хуваарь удирдах төсөл."),
      result: tr("Earlier portfolio and résumé project; public source ownership was not verified, so no code link is included.", "Өмнөх portfolio, CV-д багтсан төсөл; эх кодын эзэмшлийг баталгаажуулаагүй тул кодын холбоос оруулаагүй."),
      status: tr("Earlier project", "Өмнөх төсөл"),
      scope: tr("Web project", "Вэб төсөл"),
      tags: ["React", "TypeScript", "Node.js"],
      image: screenshot("cinema.png"),
      imageAlt: preview("Central Cinema"),
      category: "web app",
    },
    {
      name: "Food Delivery",
      year: tr("2024", "2024 он"),
      description: tr("Full-stack learning project exploring responsive food browsing and ordering workflows.", "Хоолны жагсаалт, responsive харагдац, захиалгын урсгал бүхий full-stack сургалтын төсөл."),
      result: tr("Public source repository retained as an example of early full-stack work.", "Full-stack хөгжүүлэлтийн эхний дадлагын жишээ болгон эх кодын нээлттэй санг үлдээсэн."),
      status: tr("Training project", "Сургалтын төсөл"),
      scope: tr("Pinecone Academy project", "Pinecone Academy-ийн төсөл"),
      tags: ["React", "TypeScript", "Node.js"],
      image: screenshot("food-case.svg"),
      imageAlt: illustration("Food Delivery"),
      category: "web app",
      repo: publicCode("food_delivery"),
    },
    {
      name: "LAST STATION",
      year: tr("2026", "2026 он"),
      description: tr("Roblox game engineering project focused on multiplayer round state, player progression, economy and game service architecture.", "Олон тоглогчийн тоглолтын төлөв, тоглогчийн ахиц, эдийн засаг, тоглоомын үйлчилгээний архитектурт төвлөрсөн Roblox төсөл."),
      result: tr("Studio implementation and structured source export documented publicly. Release audience and monetization not claimed.", "Studio-ийн хөгжүүлэлт, зохион байгуулалттай эх кодын экспорт нээлттэй тайлбартай. Хэрэглэгчийн тоо, орлого амлахгүй."),
      status: tr("Development project", "Хөгжүүлэлтийн төсөл"),
      scope: tr("Game systems", "Тоглоомын систем"),
      tags: ["Roblox Studio", "Luau", "State management"],
      image: screenshot("station-case.svg"),
      imageAlt: illustration("LAST STATION"),
      category: "game",
      repo: publicCode("last-station-roblox"),
    },
    {
      name: "Mongolian RP · Server foundation",
      year: tr("Dec 2026", "2026.12"),
      description: tr("Framework-independent roleplay server prototype for accounts, character records, virtual economy, inventory, jobs and administrative workflows.", "Бүртгэл, дүрийн мэдээлэл, тоглоомын эдийн засаг, бараа, ажил болон админы урсгал бүхий тодорхой framework-ээс үл хамаарах roleplay серверийн прототип."),
      result: tr("Local backend prototype; game-runtime adapter is a mock. No claimed GTA VI integration or public server release.", "Локал backend прототип; тоглоомын runtime адаптер mock төлөвтэй. GTA VI бодит интеграц болон нээлттэй серверийн release хийгдсэн гэж үзүүлэхгүй."),
      status: tr("Local prototype", "Локал прототип"),
      scope: tr("Personal backend project", "Хувийн backend төсөл"),
      tags: ["Node.js", "PostgreSQL", "Docker", "REST API"],
      image: screenshot("rp-case.svg"),
      imageAlt: illustration("Mongolian RP"),
      category: "game",
    },
  ] as Project[],
};

export const numbers = {
  eyebrow: tr("Delivery snapshot", "Хүргэлтийн тойм"),
  title: tr("Evidence, not estimates.", "Бодит үр дүн."),
  items: [
    { value: 2, suffix: "", label: tr("enterprise contract systems", "байгууллагын гэрээт систем") },
    { value: work.items.length, suffix: "", label: tr("selected case studies", "сонгосон төслүүд") },
    { value: 12, suffix: "", label: tr("NOVA AI Vitest checks passed", "NOVA AI Vitest шалгалт тэнцсэн") },
    { value: 3, suffix: "", label: tr("NOVA AI browser tests passed", "NOVA AI браузерийн тест тэнцсэн") },
  ],
  footnote: tr("Based on the 2026 contract delivery report, the project list, and the NOVA AI local test report; not live performance metrics.", "2026 оны гэрээний тайлан, төслийн жагсаалт, NOVA AI локал тестийн тайлан. Шууд ажиллагааны хэмжүүр биш."),
};

export const stack = {
  eyebrow: tr("Skills", "Ур чадвар"),
  title: tr("Engineering toolkit.", "Хөгжүүлэлтийн технологи."),
  intro: tr("Core technologies used across the projects and roles above, grouped by area.", "Дээрх төсөл, ажлуудад ашигласан үндсэн технологийг чиглэлээр ангилав."),
  groups: [
    {
      label: tr("Frontend", "Фронтенд"),
      items: [
        { name: "React", logo: "/img/skills/react-js.svg" },
        { name: "Next.js", logo: "/img/skills/next-js.png" },
        { name: "TypeScript", logo: "/img/skills/typescript.svg" },
        { name: "JavaScript", logo: "/img/skills/javascript.svg" },
        { name: "Tailwind CSS", logo: "/img/skills/tailwindcss.webp" },
        { name: "HTML / CSS", logo: "/img/skills/html.png" },
      ],
    },
    {
      label: tr("Backend & data", "Бэкенд ба өгөгдөл"),
      items: [
        { name: "Node.js", logo: "/img/skills/node-js.svg" },
        { name: "Express", logo: "/img/skills/express-js.svg" },
        { name: "Python", logo: "/img/skills/python.svg" },
        { name: "SQL", logo: "" },
        { name: "FastAPI", logo: "" },
        { name: "REST API", logo: "/img/skills/rest-api.png" },
        { name: "GraphQL", logo: "/img/skills/graph-ql.svg" },
        { name: "API integration", logo: "" },
        { name: "RBAC", logo: "" },
        { name: "PostgreSQL", logo: "/img/skills/postgresql.png" },
        { name: "MongoDB", logo: "/img/skills/mongodb.svg" },
        { name: "SQLite", logo: "" },
        { name: "Redis", logo: "" },
        { name: "Database design", logo: "" },
        { name: "Prisma", logo: "/img/skills/prisma.svg" },
      ],
    },
    {
      label: tr("Delivery & quality", "Хүргэлт ба чанар"),
      items: [
        { name: "Git / GitHub", logo: "/img/skills/github.png" },
        { name: "GitLab", logo: "/img/skills/gitlab.svg" },
        { name: "Docker", logo: "/img/skills/docker.svg" },
        { name: "AWS", logo: "/img/skills/aws.svg" },
        { name: "GitHub Actions", logo: "" },
        { name: "GitLab CI/CD", logo: "" },
        { name: "Vitest", logo: "" },
        { name: "Playwright", logo: "" },
        { name: "Postman", logo: "/img/skills/postman.png" },
      ],
    },
    {
      label: tr("AI & automation", "AI ба автоматжуулалт"),
      items: [
        { name: "AI workflow automation", logo: "" },
        { name: "Google APIs", logo: "" },
        { name: "n8n", logo: "" },
      ],
    },
  ],
};

export const education = {
  eyebrow: tr("Education", "Боловсрол"),
  title: tr("Education & training.", "Боловсрол ба сургалт."),
  intro: tr("Formal education and practical engineering training.", "Ерөнхий боловсрол болон практик хөгжүүлэлтийн сургалт."),
  gradeLabel: tr("Credential", "Батламж"),
  items: [
    {
      school: tr("Pinecone Academy", "Pinecone Академи"),
      degree: tr("MERN / full-stack developer training", "MERN / full-stack хөгжүүлэгчийн сургалт"),
      period: tr("2023–2024", "2023–2024"),
      grade: tr("Certificate", "Гэрчилгээ"),
      body: tr("Hands-on React, Node.js, Express, MongoDB, APIs, responsive interfaces and team projects.", "React, Node.js, Express, MongoDB, API, responsive интерфэйс, багаар төсөл хөгжүүлэх дадлага."),
    },
    {
      school: tr("Ulaanbaatar No. 1 Secondary School", "Нийслэлийн ерөнхий боловсролын 1-р сургууль"),
      degree: tr("Secondary education", "Бүрэн дунд боловсрол"),
      period: tr("2011–2023", "2011–2023"),
      grade: tr("Graduated", "Төгссөн"),
      body: tr("Completed secondary education.", "Бүрэн дунд боловсрол эзэмшсэн."),
    },
  ],
};

export const faq = {
  eyebrow: tr("Questions", "Асуултууд"),
  title: tr("Working together.", "Хамтран ажиллах."),
  items: [
    {
      q: tr("What roles are you looking for?", "Ямар ажлын байр сонирхож байгаа вэ?"),
      a: tr("Full-stack development is my primary focus, including frontend, APIs and business applications. I am open to full-time, contract and remote opportunities.", "Full-stack хөгжүүлэлт, frontend, API болон бизнесийн системийн чиглэл гол сонирхол. Бүтэн цагийн, гэрээт болон зайнаас ажиллах боломжид нээлттэй."),
    },
    {
      q: tr("How can I review your code?", "Эх кодыг хэрхэн үзэх вэ?"),
      a: tr("Selected public repositories are linked in the project cards. Internal enterprise code and data are not published. I can discuss relevant approaches and tradeoffs in an interview without sharing confidential material.", "Сонгосон нээлттэй эх кодын санг төслийн картад холбоосоор оруулсан. Дотоод код, өгөгдлийг нийтлэхгүй. Ярилцлагын үеэр нууц мэдээлэлгүйгээр шийдлийн арга барил, сонголтыг тайлбарлах боломжтой."),
    },
    {
      q: tr("How do we get in touch?", "Хэрхэн холбоо барих вэ?"),
      a: tr("Email me or connect through LinkedIn. You can download an English or Mongolian résumé from the header.", "Мэйл эсвэл LinkedIn-ээр холбоо барина уу. Дээд хэсгээс англи, монгол хувилбарын CV татах боломжтой."),
    },
  ],
};

export const contact = {
  eyebrow: tr("Contact", "Холбоо барих"),
  title: tr("Let's talk about your team.", "Танай багийн боломжийн талаар ярилцъя."),
  body: tr("Recruiting for a developer or looking for help with a web product? Send me the role or a short project description.", "Хөгжүүлэгч хайж байгаа эсвэл вэб бүтээгдэхүүн дээр хамтрах уу? Ажлын байр эсвэл төслийн товч танилцуулга илгээнэ үү."),
  cta: tr("Email me", "Мэйл илгээх"),
  ctaCall: tr("Book a call", "Уулзалт товлох"),
  form: {
    name: tr("Your name", "Таны нэр"),
    email: tr("Your email", "Таны мэйл"),
    subject: tr("Subject", "Гарчиг"),
    message: tr("Message", "Мессеж"),
    send: tr("Send message", "Мессеж илгээх"),
    compose: tr("Prepare email", "Мэйл бэлтгэх"),
    sending: tr("Sending…", "Илгээж байна…"),
    sent: tr("Message sent. Thank you!", "Мессеж илгээгдлээ. Баярлалаа!"),
    error: tr("The form could not send your message.", "Формоор мессеж илгээж чадсангүй."),
    ready: tr("Your email draft is ready. No message has been sent yet.", "Мэйлийн ноорог бэлэн. Мессеж хараахан илгээгдээгүй."),
    fallback: tr("Open in your email app", "Мэйл програмаар нээх"),
    direct: tr("You can also email me directly.", "Мөн мэйл хаягаар шууд холбогдож болно."),
  },
};

export const footer = {
  pages: tr("Pages", "Хуудсууд"),
  elsewhere: tr("Contact", "Холбоо барих"),
  builtWith: tr("Built with Next.js, Tailwind CSS and Framer Motion.", "Next.js, Tailwind CSS, Framer Motion ашиглан бүтээв."),
  rights: tr("All rights reserved.", "Бүх эрх хуулиар хамгаалагдсан."),
};

export const ui = {
  menu: tr("Menu", "Цэс"),
  close: tr("Close", "Хаах"),
  backToTop: tr("Back to top", "Дээш буцах"),
  copied: tr("Copied", "Хуулагдлаа"),
  copyEmail: tr("Copy email", "Мэйл хуулах"),
};

export const brief = {
  eyebrow: tr("BRIEF.md", "BRIEF.md"),
  title: tr("Share a role or project brief.", "Ажлын байр, төслийн товч мэдээлэл."),
  body: tr("Use this template when reaching out about a role or a project. It helps me understand your problem and constraints.", "Ажлын байр эсвэл төслийн талаар холбогдохдоо энэхүү загварыг ашиглаж болно."),
  filename: "BRIEF.md",
  copy: tr("COPY", "ХУУЛАХ"),
  copied: tr("COPIED", "ХУУЛСАН"),
  content: tr(
    "# Opportunity / project brief\n\nRole or problem:\nTeam / organisation:\nDesired outcome:\nCurrent stack:\nLocation / collaboration:\nTimeline:\n\nContact: batbaatarunenbat20@gmail.com",
    "# Ажлын байр / төслийн товч\n\nҮүрэг эсвэл асуудал:\nБаг / байгууллага:\nХүсэж буй үр дүн:\nОдоогийн технологи:\nАжлын байр / хамтын ажиллагаа:\nХугацаа:\n\nХолбоо: batbaatarunenbat20@gmail.com"
  ),
};

export const footerExtra = {
  products: tr("Resources", "Материал"),
  socials: tr("Professional links", "Ажлын холбоос"),
  productLinks: [
    { label: tr("GitHub", "GitHub"), href: tr(profile.socials.github, profile.socials.github) },
    { label: tr("Download CV", "CV татах"), href: profile.cv },
    { label: tr("Email", "Мэйл"), href: tr(`mailto:${profile.email}`, `mailto:${profile.email}`) },
  ],
  credits: tr("Built with Next.js · Tailwind · Three.js · Framer Motion", "Next.js · Tailwind · Three.js · Framer Motion ашиглав"),
};
