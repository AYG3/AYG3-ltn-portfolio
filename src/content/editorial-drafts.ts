const drafts = [
  {
    id: 'writing-school',
    title: 'Why school didn’t prepare me the way I expected',
    slug: 'why-school-didnt-prepare-me-the-way-i-expected',
    tag: 'Learning beyond school',
    summary: 'What a degree gives you and what you still have to learn as you build a career.',
    paragraphs: [
      'My Computer Science degree gave me a foundation I rely on. The transition into work asked a different set of questions. Could I explain a decision to someone outside my field? Could I show a completed piece of work and say what I contributed? Could I turn the next problem into a project?',
      'That gap helped shape LearnTechNow. Each stretch of skills training gives learners a chance to finish and show a project. The branding work helps them explain what they built. The employment and entrepreneurship pathways give that work a direction.',
      'If you are in your final year, pick a project you can finish and document what you did. Show one significant choice, what you tried, and what you would do next. That gives someone a concrete place to start a conversation with you.',
    ],
  },
  {
    id: 'writing-cohort',
    title: 'What our first cohort taught us',
    slug: 'what-our-first-cohort-taught-us',
    tag: 'Building LTN',
    summary: 'How to tell whether a cohort helped learners do something useful with a new skill.',
    paragraphs: [
      'A cohort review starts with the questions we hoped the programme would answer. What did learners build? Which learners completed the work? What did they have in hand when they left?',
      'A completion rate needs a definition and a denominator. It answers one question about the cohort. An approved learner story can answer another by showing the work someone did and how they used it afterward.',
      'At LearnTechNow, the programme connects classwork and feedback to a public portfolio and a choice of pathway. That sequence gives us several points to look for evidence, from a submitted project to a published piece of work to the steps learners take toward employment or a business.',
    ],
  },
  {
    id: 'writing-platform',
    title: 'How we built LTN’s platform',
    slug: 'how-we-built-ltns-platform',
    tag: 'Lessons as a founder-CTO',
    summary: 'The learner workflow that shaped the decisions behind the platform.',
    paragraphs: [
      'The platform starts with a question about the learner’s next step. They need to find their class, revisit the recording, work on a project, and use feedback to improve it.',
      'I lead product and engineering at LearnTechNow. We use the student dashboard as the home for that learning experience. The programme also uses live classes and community support, so the product has to help learners move between those parts of the experience.',
      'A portfolio is where the work becomes visible. One way to judge the product is to follow a learner from their first class to something they can point to and explain.',
    ],
  },
]

export const writingTemplates = drafts.map(({ id, title, slug, tag, summary, paragraphs }) => ({
  id,
  title: `Draft · ${title}`,
  schemaType: 'post',
  value: () => ({
    title,
    summary,
    slug: { _type: 'slug', current: slug },
    publishedAt: new Date().toISOString(),
    tags: [tag],
    body: paragraphs.map((text, index) => ({
      _type: 'block', _key: `paragraph-${index + 1}`, style: 'normal', markDefs: [],
      children: [{ _type: 'span', _key: `text-${index + 1}`, marks: [], text }],
    })),
  }),
}))
