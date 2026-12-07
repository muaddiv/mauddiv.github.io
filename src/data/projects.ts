import type { ProjectItem } from '../types';

export const projects: ProjectItem[] = [
  {
    id: 'tweet-reflection',
    title: 'tweet-reflection',
    description:
      'Full-stack generative AI app that drafts, critiques, and rewrites tweets through a LangGraph draft–critique–revise loop. Each step streams to the UI via a Next.js SSE route, with a live SVG workflow diagram highlighting the active node.',
    date: '2026',
    technologies: ['LangGraph', 'Next.js', 'TypeScript', 'Groq LLM'],
    githubUrl: 'https://github.com/mauddiv/tweet-reflection',
    liveUrl: 'https://tweet-reflection.vercel.app',
    role: 'Full Stack Developer',
  },
  {
    id: 'rep',
    title: 'Rep',
    description:
      'Mobile app for practicing spoken conversation. Users talk to an AI character via the Gemini Live API (real-time audio over WebSocket) and receive feedback on goal achievement. Skill-based learning path with star mastery, SQLite progress storage, no accounts required.',
    date: '2026',
    technologies: ['React Native', 'Expo', 'TypeScript', 'Gemini Live API'],
    githubUrl: 'https://github.com/mauddiv/conversation-practice-app',
    role: 'Mobile Developer',
  },
  {
    id: 'shoppinglist',
    title: 'ShoppingList',
    description:
      'Full-stack MERN application with RESTful APIs for creating, editing, and deleting shopping list items stored in MongoDB.',
    date: '2020',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js'],
    githubUrl: 'https://github.com/mauddiv/mern_shoppinglist',
    role: 'Full Stack Developer',
  },
];
