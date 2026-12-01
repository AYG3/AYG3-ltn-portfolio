import { ltnCourses } from './ltn'
import type { Course, PageCopy, PageName, SiteSettings, TextItem } from './types'

export const defaultSettings: SiteSettings = {
  name: 'Gilbert Ayoku',
  role: 'Co-founder & CTO, LearnTechNow',
  founderIntro: 'I build the product and engineering systems behind LearnTechNow, where students turn what they learn into work they can show and a direction they can pursue.',
  partnerEmail: 'info@learn-tech-now.world',
}

export const defaultPages: Record<PageName, PageCopy> = {
  home: {
    heading: 'I build systems that turn learning into results.',
    intro: 'Co-founder & CTO of LearnTechNow, helping final-year students and fresh graduates gain practical skills, a professional brand, and a path to a career or business.',
    sectionHeading: 'What comes after the certificate?',
    sectionText: 'Many graduates finish school with a qualification and still face the same questions. What can I do in practice? How will people see my work? Where do I go from here?',
    secondaryHeading: 'Skills, visibility, and a direction.',
    secondaryText: 'LearnTechNow connects the work you do in class to what you can show and the opportunities you want to pursue.',
  },
  model: {
    heading: 'The LearnTechNow model',
    intro: 'Practical skills, a professional brand, and a pathway you can act on. The programme combines live classes and real projects with the tools to show your work and take the next step.',
    sectionHeading: 'How a cohort works',
    sectionText: 'Over 12–16 weeks, learners start with six to eight weeks of tutor-led classes, projects, and feedback. The final six to eight weeks focus on professional branding and a chosen pathway.',
    secondaryHeading: 'From the learner dashboard to a portfolio',
    secondaryText: 'I lead the product and engineering work behind the LTN platform. The learner dashboard connects class resources, project work, and feedback so learners can build evidence of what they can do.',
  },
  stories: {
    heading: 'Learner stories',
    intro: 'Meet the people behind the work. Explore what they built during LearnTechNow and where they took it next.',
  },
  about: {
    heading: 'I’m Gilbert Ayoku.',
    intro: 'I’m the Co-founder & CTO of LearnTechNow. I lead product and engineering for a programme that helps students and recent graduates make practical use of what they learn.',
    sectionHeading: 'Why I built LearnTechNow',
    sectionText: 'I graduated with a First Class degree in Computer Science and saw how much of the transition into work happens beyond the classroom. I wanted to make room for practical projects, a professional presence, and a clearer route into employment or entrepreneurship.',
    secondaryHeading: 'Work with me',
    secondaryText: 'I take on a limited amount of product and engineering work, from clarifying what to build to guiding a team through delivery.',
    items: [
      { title: 'Product', text: 'I own the work from discovery and product requirements through delivery.' },
      { title: 'Engineering', text: 'I design the platform architecture and lead the engineering team.' },
      { title: 'People', text: 'I recruit the people LTN needs to build and run the programme.' },
    ],
    timeline: [
      { title: 'Developer', text: 'Started in software development, building the technical foundation I use in product work today.' },
      { title: 'Assistant Product Manager · Market!n', text: 'Managed campaigns, metrics, and affiliate payments for a two-sided platform.' },
      { title: 'IDT intern · SPDC', text: 'Gained experience in an enterprise information and digital technology team.' },
      { title: 'Co-founder & CTO · LearnTechNow', text: 'Lead product and engineering for the learner platform and programme.' },
    ],
  },
  writing: {
    heading: 'Writing',
    intro: 'Field notes on building LearnTechNow, learning beyond school, and working as a founder and CTO.',
  },
  partner: {
    heading: 'Partner with LearnTechNow',
    intro: 'We help final-year students and fresh graduates build practical skills, show their work, and take a step toward a career or business. We work with partners who can extend access to training and open up real opportunities for learners.',
    sectionHeading: 'Where partners can help',
    sectionText: 'We welcome conversations about reaching more learners, improving the platform, supporting tutors and mentors, and connecting graduates to internships and other opportunities.',
    secondaryHeading: 'Make an introduction or start a conversation',
    secondaryText: 'Share what you have in mind and how we can reach you.',
    items: [
      { title: 'Refer students', text: 'Introduce LearnTechNow to a campus, student group, or community.' },
      { title: 'Host a workshop', text: 'Bring practical training or career guidance to your audience.' },
      { title: 'Offer mentorship', text: 'Help learners make decisions about their work, portfolio, or business.' },
      { title: 'Share opportunities', text: 'Connect learners with internships, roles, or projects where they can apply their skills.' },
    ],
  },
}

export const modelSteps: TextItem[] = [
  { title: 'Build a practical skill', text: 'Learn with a tutor, receive feedback, and apply each lesson to a project you can show.' },
  { title: 'Make your work visible', text: 'Build a portfolio, strengthen your CV and LinkedIn profile, and learn how to talk about your work.' },
  { title: 'Choose your pathway', text: 'Prepare for employment or use your skills to validate and develop a business idea.' },
]

export const pathways = [
  {
    title: 'Employment',
    text: 'Prepare for the job search with an ATS-ready CV, real portfolio work, and interview practice.',
  },
  {
    title: 'Entrepreneurship',
    text: 'Validate a business idea, get guidance on registration, and develop a plan to earn revenue.',
  },
]

export const defaultCourses: Course[] = [
  { _id: 'data-analysis', title: 'Data Analysis', description: 'Build confidence working with data, making sense of it, and presenting what you find.', url: ltnCourses },
  { _id: 'virtual-assistant', title: 'Virtual Assistant', description: 'Develop practical skills in communication, organisation, and digital tools.', url: ltnCourses },
  { _id: 'design', title: 'UI/UX & Graphics', description: 'Explore the principles behind useful interfaces and clear visual communication.', url: ltnCourses },
]
