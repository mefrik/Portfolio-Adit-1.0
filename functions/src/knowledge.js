// Replace/extend this with verified public professional information.
// Do not add sensitive personal data or claim unverified achievements.
export const knowledge = [
  {
    id: 'profile',
    category: 'profile',
    text: 'Aditya Rachman presents his professional profile around Business Analysis, AI Prompter work, and Full-Stack Development. His interests connect business requirements, analytical thinking, and technology.'
  },
  {
    id: 'education',
    category: 'education',
    text: 'Aditya completed a Bachelor degree in Telecommunications Engineering at IT Telkom Purwokerto in 2019, with a reported GPA of 3.53.'
  },
  {
    id: 'ai-office',
    category: 'project',
    text: 'Aditya has been developing an experimental local AI office using Ollama, Docker, Open WebUI, n8n, and PostgreSQL. This is a personal development project; do not describe it as a completed commercial deployment.'
  },
  {
    id: 'web-projects',
    category: 'project',
    text: 'Aditya has worked on React and Firebase website projects, including a web presence for Kost Putri Hikmah and his personal portfolio.'
  },
  {
    id: 'skills',
    category: 'skills',
    text: 'Technologies and areas represented in the portfolio include React, JavaScript, Firebase, Docker, Ollama, n8n, PostgreSQL, business analysis, workflow automation, and TradingView Pine Script.'
  }
]

export function retrieveKnowledge(question) {
  const terms = question.toLowerCase().split(/[^a-z0-9]+/).filter(x => x.length > 2)
  const ranked = knowledge.map(item => {
    const haystack = `${item.category} ${item.text}`.toLowerCase()
    const score = terms.reduce((n, term) => n + (haystack.includes(term) ? 1 : 0), 0)
    return { ...item, score }
  }).filter(item => item.score > 0).sort((a, b) => b.score - a.score)
  return (ranked.length ? ranked : knowledge.slice(0, 3)).slice(0, 4)
}
