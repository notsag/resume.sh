import type { Resume } from "#shared/types/resume";

/**
 * The resume: the only file to edit when something changes (CONTRIBUTING.md explains
 * each field; examples/resume.example.ts is a complete fictional one to start from).
 *
 * It renders the page, the terminal, the print/PDF layout, the schema.org data,
 * /resume.json (JSON Resume), /llms.txt, the sitemap and the social card. Keep the
 * wording ATS-friendly: action verbs, numbers, acronyms spelled out once.
 */
export const resume: Resume = {
  name: "Maxime Gaston",
  givenName: "Maxime",
  familyName: "Gaston",
  headline: "Engineering Manager · Site Reliability Engineering · Platform",
  role: "Engineering Manager",
  team: "Kubernetes Cluster Autoscaling",
  company: "Datadog",
  location: { city: "Paris", country: "France", countryCode: "FR" },
  email: "maxime@gaston.sh",
  url: "https://www.gaston.sh/",
  terminal: {
    user: "guest",
    logo: String.raw` __  __   ___
|  \/  | / __|
| |\/| || (_ |
|_|  |_| \___|`,
    shell: "go, bash, python",
    timeZone: "Europe/Paris",
    cardKeywords: ["Kubernetes", "Go", "SRE", "AWS", "SecNumCloud 3.2"],
  },
  profiles: [
    { network: "LinkedIn", username: "maximegaston", url: "https://www.linkedin.com/in/maximegaston/" },
    { network: "GitHub", username: "notsag", url: "https://github.com/notsag" },
  ],

  summary:
    "Engineering Manager with 15+ years in infrastructure, Site Reliability Engineering (SRE) and platform engineering, " +
    "currently leading the Kubernetes Cluster Autoscaling team at Datadog.",
  summaryPoints: [
    { label: "Leadership", text: "built and led SRE teams of up to 10 engineers; hiring, on-call, incident management." },
    { label: "Hands-on", text: "Kubernetes, Go, AWS, Azure, Terraform, CI/CD." },
    { label: "Compliance", text: "SecNumCloud 3.2, HDS, FDA 510(k), EU MDR." },
  ],

  stats: [
    { yearsSince: "2010-09", suffix: "+", label: "years in infrastructure & SRE", href: "#experience" },
    { yearsSince: "2022-09", suffix: "+", label: "years managing engineering teams (up to 10 engineers)", href: "#experience" },
    { value: 4, label: "compliance frameworks delivered: SecNumCloud 3.2, HDS, FDA 510(k), EU MDR", href: "#skills" },
    { value: "5k+", label: "members in the community I founded", href: "#volunteering" },
  ],

  work: [
    {
      title: "Engineering Manager, Kubernetes Cluster Autoscaling",
      org: "Datadog",
      location: "Paris, France",
      start: "2026-06",
      url: "https://docs.datadoghq.com/containers/autoscaling/cluster/",
      highlights: [
        "Lead a team of 5 engineers building [Datadog Kubernetes Cluster Autoscaling](https://docs.datadoghq.com/containers/autoscaling/cluster/), which scales Kubernetes nodes on AWS with Karpenter based on Datadog cost and usage recommendations.",
        "Work hands-on with Go (Golang) and Kubernetes across the autoscaling stack.",
      ],
      tech: ["Kubernetes", "Go", "Karpenter", "AWS", "Engineering management"],
      coreTech: ["Kubernetes", "Go"],
    },
    {
      title: "Engineering Manager, Site Reliability Engineering",
      org: "Numspot",
      location: "Paris, France",
      context: "sovereign cloud provider",
      start: "2025-01",
      end: "2026-05",
      highlights: [
        "Managed a team of 10 Site Reliability Engineers (SRE), improving the reliability and scalability of a sovereign cloud platform.",
        "Played a key role in the [SecNumCloud 3.2 initial qualification](https://numspot.com/2026/09/01/numspot-obtient-la-qualification-secnumcloud-pour-son-offre-iaas-et-rejoint-le-cercle-restreint-des-fournisseurs-dinfrastructures-cloud-qualifiees-par-lanssi/) of the IaaS offering by ANSSI (granted September 2026), driving regulatory and compliance work.",
        "Built a Kubernetes-based infrastructure platform with Go, meeting SecNumCloud and HDS (French health data hosting) requirements.",
        "Designed service management and operations processes with the Production team.",
        "Hired and onboarded Site Reliability and Platform Engineers.",
      ],
      tech: ["SecNumCloud 3.2", "Kubernetes", "Go", "HDS", "Hiring"],
      coreTech: ["SecNumCloud 3.2", "Kubernetes", "Go"],
    },
    {
      title: "Site Reliability Engineering Manager",
      org: "Philips",
      location: "Paris, France",
      context: "healthcare, medical devices",
      start: "2022-09",
      end: "2024-12",
      highlights: [
        "Managed a team of 6 Site Reliability Engineers and integrated Philips product security processes, reducing risk and strengthening compliance.",
        "Led the cloud migration from Microsoft Azure to Amazon Web Services (AWS), improving scalability and reducing cloud costs.",
        "Migrated CI/CD from Jenkins to GitHub Actions, accelerating releases and increasing automation.",
        "Partnered with Regulatory and Quality teams to maintain medical device compliance (FDA 510(k), EU MDR) and audit readiness.",
      ],
      tech: ["AWS", "Azure", "GitHub Actions", "Jenkins", "FDA 510(k)", "EU MDR"],
      coreTech: ["AWS", "GitHub Actions"],
    },
    {
      title: "Senior Site Reliability Engineer",
      org: "Cardiologs",
      location: "Paris, France",
      context: "AI cardiology, acquired by Philips",
      start: "2019-09",
      end: "2022-09",
      highlights: [
        "Joined as the first Site Reliability Engineer and shared CTO responsibilities during the initial product launch.",
        "Established the on-call program and incident response process; trained engineers, improving response times and accountability.",
        "Scaled cloud infrastructure to support rapid user growth; improved CI/CD pipelines and reliability practices.",
        "Mentored interns, contractors and engineers; participated in technical recruitment.",
      ],
      tech: ["On-call", "Incident management", "CI/CD", "Mentoring"],
      coreTech: ["On-call"],
    },
    {
      title: "Site Reliability Engineer",
      org: "LesFurets.com",
      location: "Paris, France",
      context: "insurance comparison",
      start: "2018-08",
      end: "2019-09",
      highlights: [
        "Implemented Infrastructure as Code (IaC) from scratch, automating provisioning and configuration management.",
        "Led the IT Service Management (ITSM) function and managed 1 intern.",
        "Supported technical recruitment for infrastructure and IT operations.",
      ],
      tech: ["Infrastructure as Code", "ITSM"],
      coreTech: ["Infrastructure as Code"],
    },
    {
      title: "Linux System Administrator",
      org: "Ubisoft",
      location: "Montreuil, France",
      context: "video games",
      start: "2015-10",
      end: "2018-08",
      highlights: [
        "Maintained game build transfer pipelines between international studios (Paris, Montreal, Shanghai).",
        "Served as subject-matter expert for the build transfer stack; implemented monitoring and alerting.",
      ],
      tech: ["Linux", "Build pipelines", "Monitoring"],
      coreTech: ["Linux"],
    },
    {
      title: "Linux Systems Engineer",
      org: "Université Paris Dauphine",
      location: "Paris, France",
      start: "2014-09",
      end: "2015-10",
      highlights: [
        "Administered on-premises Linux infrastructure and introduced Infrastructure as Code (IaC) practices.",
        "Served as ITSM technical lead for incident and change management.",
      ],
      tech: ["Linux", "ITSM"],
    },
    {
      title: "System Administrator (work-study)",
      org: "Videomuseum",
      location: "Paris, France",
      start: "2011-09",
      end: "2014-09",
      highlights: [
        "Implemented monitoring and alerting.",
        "Developed a Python/Django web application to manage OpenVZ containers (pre-Docker).",
      ],
      tech: ["Python", "Django", "OpenVZ"],
    },
    {
      title: "Software Developer (work-study)",
      org: "Soitec Specialty Electronics",
      location: "Villejust, France",
      start: "2010-09",
      end: "2011-09",
      highlights: [
        "Developed production monitoring tools and a semiconductor quality control application.",
        "Provided Level 1 technical support.",
      ],
    },
  ],

  volunteer: [
    {
      title: "Founder and President",
      org: "Club JDR",
      context: "tabletop role-playing games non-profit",
      start: "2020-01",
      highlights: [
        "Founded and lead a tabletop role-playing games community of 5,000+ members on Discord.",
        "Founded and preside over the non-profit association behind the community.",
        "Develop and maintain QuestMaster, the club's session booking web application.",
      ],
      tech: ["Python", "Flask", "Vue.js", "Nuxt", "PostgreSQL"],
    },
    {
      title: "First Aid Worker and Instructor",
      org: "French Red Cross",
      location: "Paris, France",
      start: "2010-01",
      end: "2020-07",
      highlights: [
        "Provided first-aid cover at sporting and cultural events, and alongside the SAMU (emergency medical service) and the BSPP (Paris Fire Brigade).",
        "Managed event coverage for the local unit.",
        "Taught public first aid (PSC1), child and infant first aid (IPSEN) and team radio procedures.",
      ],
    },
  ],

  education: [
    {
      title: "Master of Engineering, Computer Science",
      studyType: "Master of Engineering (Diplôme d'ingénieur)",
      area: "Computer Science",
      school: "EFREI",
      location: "Villejuif, France",
      note: "Diplôme d'ingénieur",
      start: "2011-09",
      end: "2014-09",
    },
    {
      title: "DUT Informatique, Computer Science",
      studyType: "DUT Informatique (two-year technical degree)",
      area: "Computer Science",
      school: "Université Paris-Sud",
      location: "Orsay, France",
      note: "two-year technical degree",
      start: "2009-09",
      end: "2011-09",
    },
  ],

  skills: [
    {
      name: "Cloud & Containers",
      short: "cloud",
      keywords: ["Kubernetes (K8s)", "Cluster autoscaling", "Karpenter", "Amazon Web Services (AWS)", "Microsoft Azure", "Google Cloud Platform (GCP)", "Docker", "Linux"],
      core: ["Kubernetes (K8s)", "Cluster autoscaling", "Amazon Web Services (AWS)"],
    },
    {
      name: "Programming & Data",
      short: "code",
      keywords: ["Go (Golang)", "Python", "Bash", "C#", "Java", "PostgreSQL", "MySQL", "Redis"],
      core: ["Go (Golang)", "Python", "Bash"],
    },
    {
      name: "Infrastructure as Code & CI/CD",
      short: "iac",
      keywords: ["Terraform", "Ansible", "Infrastructure as Code (IaC)", "GitHub Actions", "Jenkins"],
      core: ["Terraform", "Ansible"],
    },
    {
      name: "Reliability & Operations",
      short: "ops",
      keywords: ["Site Reliability Engineering (SRE)", "On-call", "Incident management", "Monitoring and alerting", "IT Service Management (ITSM)"],
      core: ["Site Reliability Engineering (SRE)", "On-call"],
    },
    {
      name: "Security & Compliance",
      short: "compliance",
      keywords: ["SecNumCloud 3.2", "HDS", "FDA 510(k)", "EU MDR", "Product security", "Audit readiness"],
      core: ["SecNumCloud 3.2", "HDS", "FDA 510(k)", "EU MDR"],
    },
    {
      name: "Leadership",
      short: "lead",
      keywords: ["Engineering management", "People management", "Hiring and onboarding", "Mentoring", "Agile (Scrum, Kanban)"],
      core: ["Engineering management", "People management"],
    },
  ],

  languages: [
    { name: "French", code: "fr", level: "Native" },
    { name: "English", code: "en", level: "Professional working proficiency" },
    { name: "Japanese", code: "ja", level: "Elementary" },
  ],

  interests: [
    { name: "Tabletop role-playing games", details: ["game master: D&D 5e", "Call of Cthulhu"] },
    { name: "Running", details: ["10 km to marathon", "Spartan races"] },
    { name: "Calisthenics", details: [] },
  ],

  updated: "2026-12-01",
};
