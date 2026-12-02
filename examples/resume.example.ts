import type { Resume } from "#shared/types/resume";

/**
 * A complete, fictional resume to start your own site from:
 *
 *   cp examples/resume.example.ts shared/resume.ts
 *
 * Every person, company and link here is made up (example.com, example.org). The tests run
 * against this file too, so it doubles as the reference for each field; CONTRIBUTING.md
 * explains them one by one.
 */
export const resume: Resume = {
  name: "Sam Rivera",
  givenName: "Sam",
  familyName: "Rivera",
  headline: "Senior Platform Engineer · Kubernetes · Developer Experience",
  role: "Senior Platform Engineer",
  team: "Developer Platform",
  company: "Acme Cloud",
  location: { city: "Lyon", country: "France", countryCode: "FR" },
  email: "sam@example.com",
  url: "https://www.example.com/",
  terminal: {
    user: "guest",
    // your initials in figlet (https://patorjk.com/software/taag/, font "Standard");
    // a line ending in "\" needs a trailing space, or it escapes the closing backtick
    logo: String.raw` ____  ____
/ ___||  _ \
\___ \| |_) |
 ___) |  _ <
|____/|_| \_\ `,
    shell: "go, bash",
    timeZone: "Europe/Paris",
    cardKeywords: ["Kubernetes", "Go", "Terraform", "Developer Experience"],
  },
  profiles: [
    { network: "LinkedIn", username: "sam-rivera-example", url: "https://www.linkedin.com/in/sam-rivera-example/" },
    { network: "GitHub", username: "sam-rivera-example", url: "https://github.com/sam-rivera-example" },
  ],

  // One or two sentences, then three short "Label: text" points.
  summary:
    "Senior Platform Engineer with 9+ years in infrastructure and developer tooling, " +
    "currently building the internal developer platform at Acme Cloud.",
  summaryPoints: [
    { label: "Platform", text: "self-service Kubernetes for 40 product teams; golden paths, templates, paved roads." },
    { label: "Hands-on", text: "Go, Kubernetes, Terraform, GitHub Actions, Argo CD." },
    { label: "Reliability", text: "SLOs, on-call, incident reviews, capacity planning." },
  ],

  // Four figures, each linking to the section that backs it.
  stats: [
    { yearsSince: "2017-09", suffix: "+", label: "years in infrastructure & platform engineering", href: "#experience" },
    { value: 40, label: "product teams on the platform I build", href: "#experience" },
    { value: 12, suffix: " min", label: "from commit to production, down from 2 hours", href: "#experience" },
    { value: "300+", label: "learners in the meetup I co-organise", href: "#volunteering" },
  ],

  // Newest first. Present tense for the current job, past tense before; numbers wherever true.
  work: [
    {
      title: "Senior Platform Engineer, Developer Platform",
      org: "Acme Cloud",
      location: "Lyon, France",
      context: "cloud infrastructure provider",
      start: "2023-03",
      highlights: [
        "Build the [internal developer platform](https://www.example.com/platform) used by 40 product teams, on Kubernetes and Argo CD.",
        "Cut the median time from commit to production from 2 hours to 12 minutes with standard CI/CD templates.",
        "Lead the platform on-call rotation and run blameless incident reviews.",
      ],
      tech: ["Kubernetes", "Go", "Argo CD", "Terraform", "GitHub Actions"],
      coreTech: ["Kubernetes", "Go"],
    },
    {
      title: "Site Reliability Engineer",
      org: "Globex",
      location: "Paris, France",
      context: "e-commerce",
      start: "2020-01",
      end: "2023-02",
      highlights: [
        "Defined service level objectives (SLOs) for 25 services and the alerting built on them.",
        "Migrated 60 services from virtual machines to Kubernetes with zero customer-facing downtime.",
        "Reduced the cloud bill by 30% through rightsizing and reserved capacity.",
      ],
      tech: ["Kubernetes", "Prometheus", "Terraform", "AWS"],
      coreTech: ["Kubernetes", "Prometheus"],
    },
    {
      title: "Systems Engineer",
      org: "Initech",
      location: "Lyon, France",
      start: "2017-09",
      end: "2019-12",
      highlights: [
        "Automated server provisioning with Ansible, from two days to one hour per server.",
        "Built the monitoring stack and the first on-call rotation.",
      ],
      tech: ["Linux", "Ansible", "Grafana"],
    },
  ],

  volunteer: [
    {
      title: "Co-organiser",
      org: "Lyon Cloud Native Meetup",
      context: "community meetup",
      start: "2019-05",
      highlights: [
        "Co-organise monthly talks for a community of 300+ engineers.",
        "Mentor first-time speakers.",
      ],
    },
  ],

  education: [
    {
      title: "Master of Science, Computer Science",
      studyType: "Master of Science",
      area: "Computer Science",
      school: "Example University",
      location: "Lyon, France",
      note: "distributed systems",
      start: "2015-09",
      end: "2017-06",
    },
  ],

  // `short` labels the group in the terminals; `core` keywords get the accent border.
  skills: [
    {
      name: "Cloud & Containers",
      short: "cloud",
      keywords: ["Kubernetes (K8s)", "Amazon Web Services (AWS)", "Docker", "Linux"],
      core: ["Kubernetes (K8s)", "Amazon Web Services (AWS)"],
    },
    {
      name: "Programming",
      short: "code",
      keywords: ["Go (Golang)", "Python", "Bash"],
      core: ["Go (Golang)"],
    },
    {
      name: "Infrastructure as Code & CI/CD",
      short: "iac",
      keywords: ["Terraform", "Ansible", "GitHub Actions", "Argo CD"],
      core: ["Terraform", "Argo CD"],
    },
    {
      name: "Reliability",
      short: "ops",
      keywords: ["Site Reliability Engineering (SRE)", "Service level objectives (SLOs)", "Prometheus", "Incident management"],
      core: ["Service level objectives (SLOs)"],
    },
  ],

  languages: [
    { name: "French", code: "fr", level: "Native" },
    { name: "English", code: "en", level: "Professional working proficiency (C1)" },
  ],

  interests: [
    { name: "Climbing", details: ["bouldering"] },
    { name: "Board games", details: [] },
  ],

  updated: "2026-12-01",
};
