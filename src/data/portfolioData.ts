export type ProjectCategory = 'All' | 'AI Video & Ads' | 'Web & Next.js' | 'Python & Streamlit';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  platform: string;
  description: string;
  url: string;
  image?: string;
  visualType?: 'timer' | 'number' | 'security' | 'converter';
  featured?: boolean;
}

export interface VideoReelItem {
  id: string;
  title: string;
  platform: string;
  durationLabel: string;
  description: string;
  highlights: string[];
  url: string;
  image: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'film' | 'cpu' | 'globe';
  items: string[];
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  turnaround: string;
  deliverables: string[];
  ctaLabel: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  current?: boolean;
}

export const PROFILE = {
  name: 'ANEELA ISRAR',
  title: 'AI Video Editor | AI Website Builder | Promotion Ads Specialist',
  location: 'Karachi, Pakistan',
  email: 'aneelaisrar125@gmail.com',
  phone: '+92 315 2867683',
  whatsappUrl: 'https://wa.me/923152867683',
  githubUrl: 'https://github.com/aneelaisrar',
  instagramUrl: 'https://www.instagram.com/ummehani_dairy',
  youtubeUrl: 'https://youtube.com/shorts/naZhZaDCWNw',
  heroHeading: 'I Create Cinematic AI Ads That Stop The Scroll',
  aboutCopy:
    'I create Cinematic Promotion Ads, AI Videos and Websites with the help of AI Tools. I learned Applied AI & Web Development from Governor House IT Initiative. I have built 15+ Websites and many AI Cinematic Ads. I have 4 years experience as Computer Operator in Sindh Secretariat and 10 years experience in Sales.',
  heroImage: '/src/assets/images/hero_studio_reel_1797547169911.jpg',
  aboutImage: '/src/assets/images/aneela_studio_crest_1797547172045.jpg',
};

export const HERO_METRICS = [
  { value: '15+', label: 'Websites Built & Deployed' },
  { value: '24 Hours', label: 'Ad & Website Turnaround' },
  { value: '4 Years', label: 'Sindh Secretariat Operations' },
  { value: '10 Years', label: 'Sales & Conversion Strategy' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'video-ads',
    title: 'AI Video & Ads',
    subtitle: 'High-retention commercial storytelling & motion craft',
    iconName: 'film',
    items: [
      'AI Cinematic Trailers',
      'Promotion Ads',
      'Product Ads',
      'Social Media Reels',
      'Premiere Pro',
      'CapCut',
      'HeyGen',
      'Google Flow',
      'Seedance',
    ],
  },
  {
    id: 'ai-engineering',
    title: 'AI',
    subtitle: 'Generative workflows & precision creative prompting',
    iconName: 'cpu',
    items: [
      'Prompt Engineering',
      'Generative AI',
      'ChatGPT',
      'Claude',
      'Antigravity',
    ],
  },
  {
    id: 'web-development',
    title: 'Website',
    subtitle: 'Modern full-stack interfaces & rapid cloud shipping',
    iconName: 'globe',
    items: [
      'Next.js',
      'React.js',
      'Tailwind CSS',
      'TypeScript',
      'Python',
      'HTML/CSS',
      'Streamlit',
      'VS Code',
      'Vercel',
    ],
  },
];

export const VIDEO_REELS: VideoReelItem[] = [
  {
    id: 'yacht-blast-ad',
    title: 'AI Cinematic Promotion Ad',
    platform: 'Instagram Reel',
    durationLabel: 'Commercial Showreel',
    description:
      'AI Generated Cinematic Ad - Action, Yacht Blast, Helicopter Chase. Crafted with dynamic pacing, dramatic lighting, and high-impact commercial sound design.',
    highlights: ['Action Cinematography', 'Yacht Blast VFX', 'Helicopter Pursuit'],
    url: 'https://www.instagram.com/reel/DgPan8HISJe/',
    image: '/src/assets/images/project_yacht_ad_1797547170011.jpg',
  },
  {
    id: 'youtube-shorts-ai',
    title: 'AI Video - YouTube Shorts',
    platform: 'YouTube Shorts',
    durationLabel: 'Vertical Cinema',
    description:
      'Fast-paced vertical AI video edit engineered to capture immediate attention within the first 2 seconds and sustain viewer retention across mobile feeds.',
    highlights: ['Scroll-Stopping Hook', 'AI Motion Flow', 'Rhythmic Sound Sync'],
    url: 'https://youtube.com/shorts/naZhZaDCWNw',
    image: '/src/assets/images/project_shorts_reel_1797547171148.jpg',
  },
];

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-yacht-ad',
    title: 'AI Cinematic Promotion Ad',
    category: 'AI Video & Ads',
    platform: 'Instagram Reel',
    description: 'AI Generated Cinematic Ad - Action, Yacht Blast, Helicopter Chase',
    url: 'https://www.instagram.com/reel/DgPan8HISJe/',
    image: '/src/assets/images/project_yacht_ad_1797547170011.jpg',
    featured: true,
  },
  {
    id: 'proj-youtube-shorts',
    title: 'AI Video - YouTube Shorts',
    category: 'AI Video & Ads',
    platform: 'YouTube Shorts',
    description: 'Vertical AI cinematic showcase engineered for high social engagement and crisp visual storytelling.',
    url: 'https://youtube.com/shorts/naZhZaDCWNw',
    image: '/src/assets/images/project_shorts_reel_1797547171148.jpg',
    featured: true,
  },
  {
    id: 'proj-hackathon-template',
    title: 'Hackathon Template',
    category: 'Web & Next.js',
    platform: 'Vercel Live Web App',
    description: 'High-contrast modern digital storefront and agency web template built for speed and responsive precision.',
    url: 'https://complete-hackthon-templet4-mls4.vercel.app/',
    image: '/src/assets/images/project_hackathon_web_1797547171156.jpg',
    featured: true,
  },
  {
    id: 'proj-countdown-timer',
    title: 'Countdown Timer',
    category: 'Python & Streamlit',
    platform: 'Streamlit Cloud App',
    description: 'Interactive Python countdown timer with responsive session controls and clean status feedback.',
    url: 'https://countdown-timer-in-python-oq86dubszqq5zq7erk6hu4.streamlit.app/',
    image: '/src/assets/images/project_python_apps_1797547171346.jpg',
    visualType: 'timer',
  },
  {
    id: 'proj-guess-number',
    title: 'Guess Number Game',
    category: 'Python & Streamlit',
    platform: 'Streamlit Cloud App',
    description: 'Interactive Python logic game featuring dynamic hint feedback, attempt tracking, and instant reset.',
    url: 'https://guess-number-game-python-125.streamlit.app/',
    visualType: 'number',
  },
  {
    id: 'proj-password-strength',
    title: 'Password Strength App',
    category: 'Python & Streamlit',
    platform: 'Streamlit Cloud App',
    description: 'Real-time credential security analyzer evaluating character diversity, length entropy, and actionable tips.',
    url: 'https://password-strength-app-125.streamlit.app/',
    visualType: 'security',
  },
  {
    id: 'proj-unit-converter',
    title: 'Unit Converter',
    category: 'Python & Streamlit',
    platform: 'Streamlit Cloud App',
    description: 'Instant multi-category unit conversion calculator built in Python for accurate everyday and technical metrics.',
    url: 'https://unit-converter-app-125.streamlit.app/',
    visualType: 'converter',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'service-promotion-ads',
    index: '01',
    title: 'Promotion Ads',
    tagline: 'I will create a Cinematic AI Ad for your business in 1 day',
    turnaround: '24-Hour Delivery',
    deliverables: [
      'Conversion-focused ad script & hook',
      'Cinematic AI visuals & product staging',
      'Voiceover, SFX & background score',
      'Ready for Instagram, TikTok & YouTube',
    ],
    ctaLabel: 'Book Promotion Ad',
  },
  {
    id: 'service-ai-video',
    index: '02',
    title: 'AI Video Editing',
    tagline: 'Reels, Shorts, Trailers',
    turnaround: 'Fast Social Turnaround',
    deliverables: [
      'Scroll-stopping opening 3-second hook',
      'Premiere Pro & CapCut rhythmic cuts',
      'AI avatar & motion enhancement (HeyGen / Flow)',
      'Color grading & dynamic captions',
    ],
    ctaLabel: 'Book Video Edit',
  },
  {
    id: 'service-website-building',
    index: '03',
    title: 'Website Building',
    tagline: 'Complete website in 1 day with AI',
    turnaround: '1-Day Launch',
    deliverables: [
      'Modern Next.js / React + Tailwind UI',
      'Mobile-first responsive architecture',
      'Smooth animations & contact workflows',
      'Live Vercel deployment & domain setup',
    ],
    ctaLabel: 'Build My Website',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'exp-video-ads',
    role: 'AI Video Editor & Promotion Ads Creator',
    organization: 'Freelance',
    period: '2023 to Present',
    summary:
      'Producing cinematic AI promotional commercials, product trailers, and high-retention social media Reels and Shorts for brands and digital creators.',
    current: true,
  },
  {
    id: 'exp-web-builder',
    role: 'AI Website Builder',
    organization: 'Freelance',
    period: '2023 to Present',
    summary:
      'Designing and shipping 15+ modern websites, interactive Python/Streamlit applications, and responsive React/Next.js frontends deployed on Vercel.',
    current: true,
  },
  {
    id: 'exp-sindh-secretariat',
    role: 'Computer Operator',
    organization: 'Govt. Sindh Secretariat',
    period: 'Mar 2020 to Dec 2024',
    summary:
      'Managed high-accuracy digital records, official documentation workflows, and administrative computing systems across 4+ years of public sector service.',
  },
  {
    id: 'exp-efu-life',
    role: 'Sales Executive',
    organization: 'EFU Life',
    period: '2001 to 2007',
    summary:
      'Built strong persuasive communication, client relationship management, and conversion-driven sales discipline—the foundation behind every promotional ad today.',
  },
];
