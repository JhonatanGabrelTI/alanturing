// ===== SERVICES DATA =====
export const services = [
  {
    icon: 'Brain',
    title: 'Automação com IA',
    description: 'Automatize processos com inteligência artificial de ponta.',
    features: ['Atendimento automático', 'Processos automatizados', 'Agentes inteligentes'],
    gradient: 'from-zinc-500 to-zinc-400',
  },
  {
    icon: 'Message',
    title: 'Automação de WhatsApp',
    description: 'Transforme seu WhatsApp em uma máquina de vendas 24h.',
    features: ['Atendimento 24 horas', 'Respostas instantâneas', 'Qualificação de leads', 'Agendamento automático'],
    gradient: 'from-zinc-400 to-zinc-500',
  },
  {
    icon: 'Globe',
    title: 'Desenvolvimento de Sites',
    description: 'Sites modernos e profissionais que convertem visitantes em clientes.',
    features: ['Sites institucionais', 'Landing pages', 'Lojas virtuais', 'Sistemas personalizados'],
    gradient: 'from-stone-500 to-stone-400',
  },
  {
    icon: 'Settings',
    title: 'Integrações Empresariais',
    description: 'Conecte todas as ferramentas da sua empresa de forma inteligente.',
    features: ['CRM', 'ERP', 'APIs', 'Fluxos automatizados'],
    gradient: 'from-neutral-400 to-neutral-500',
  },
  {
    icon: 'TrendingUp',
    title: 'Marketing e Conversão',
    description: 'Estratégias digitais que geram resultados mensuráveis.',
    features: ['Captação de leads', 'Automação comercial', 'Funis de vendas'],
    gradient: 'from-slate-400 to-slate-500',
  },
  {
    icon: 'BarChart',
    title: 'Dashboards Inteligentes',
    description: 'Visualize seus dados em tempo real e tome decisões estratégicas.',
    features: ['Relatórios em tempo real', 'Indicadores de desempenho', 'Análise de dados'],
    gradient: 'from-gray-500 to-gray-600',
  },
];

// ===== PROCESS STEPS =====
export const processSteps = [
  {
    step: 1,
    title: 'Diagnóstico',
    description: 'Analisamos profundamente sua empresa, processos e identificamos oportunidades de automação e melhoria.',
    icon: 'Search',
  },
  {
    step: 2,
    title: 'Planejamento',
    description: 'Desenhamos a solução ideal com arquitetura personalizada, cronograma detalhado e métricas de sucesso.',
    icon: 'ClipboardList',
  },
  {
    step: 3,
    title: 'Desenvolvimento',
    description: 'Nossa equipe desenvolve a solução utilizando as tecnologias mais avançadas do mercado.',
    icon: 'Code',
  },
  {
    step: 4,
    title: 'Implementação',
    description: 'Implantamos a solução com testes rigorosos, treinamento da equipe e acompanhamento total.',
    icon: 'Rocket',
  },
  {
    step: 5,
    title: 'Suporte Contínuo',
    description: 'Monitoramento 24/7, atualizações constantes e suporte técnico dedicado para sua operação.',
    icon: 'Shield',
  },
];

// ===== STATS =====
export const stats = [
  { value: 100, suffix: '+', label: 'Projetos Entregues', icon: 'Rocket' },
  { value: 50, suffix: '+', label: 'Empresas Atendidas', icon: 'Globe' },
  { value: 98, suffix: '%', label: 'Satisfação dos Clientes', icon: 'TrendingUp' },
  { value: 24, suffix: '/7', label: 'Atendimento Automatizado', icon: 'Brain' },
];

// ===== PORTFOLIO =====
export const portfolioCategories = ['Todos', 'Sites', 'Automações', 'IA'];

export const portfolioItems = [
  {
    id: 1,
    title: 'E-commerce Inteligente',
    category: 'Sites',
    description: 'Loja virtual com recomendações personalizadas por IA, chatbot de atendimento e automação de pós-venda.',
    tech: ['Next.js', 'Node.js', 'OpenAI', 'Stripe'],
    results: 'Aumento de 150% nas conversões',
    gradient: 'from-blue-600 to-cyan-500',
  },
  {
    id: 2,
    title: 'Chatbot WhatsApp Premium',
    category: 'Automações',
    description: 'Sistema de atendimento automatizado para rede de clínicas com agendamento, triagem e follow-up automático.',
    tech: ['WhatsApp API', 'Node.js', 'GPT-4', 'MongoDB'],
    results: 'Redução de 80% no tempo de resposta',
    gradient: 'from-green-500 to-emerald-400',
  },
  {
    id: 3,
    title: 'Agente de Vendas IA',
    category: 'IA',
    description: 'Agente autônomo de vendas que qualifica leads, envia propostas e agenda reuniões automaticamente.',
    tech: ['LangChain', 'GPT-4', 'Python', 'CRM API'],
    results: '300% mais leads qualificados',
    gradient: 'from-purple-600 to-pink-500',
  },
  {
    id: 4,
    title: 'Portal Corporativo',
    category: 'Sites',
    description: 'Site institucional premium para grupo empresarial com dashboard interno e área do cliente.',
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind'],
    results: '200% mais visitas orgânicas',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    id: 5,
    title: 'Automação Comercial',
    category: 'Automações',
    description: 'Pipeline de vendas automatizado com integração CRM, WhatsApp e e-mail marketing inteligente.',
    tech: ['n8n', 'HubSpot API', 'WhatsApp', 'GPT'],
    results: 'ROI de 500% em 3 meses',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    id: 6,
    title: 'Análise Preditiva',
    category: 'IA',
    description: 'Dashboard com IA preditiva para previsão de demanda e otimização de estoque em tempo real.',
    tech: ['Python', 'TensorFlow', 'React', 'AWS'],
    results: 'Redução de 40% nos custos',
    gradient: 'from-violet-500 to-indigo-600',
  },
];

// ===== TEAM =====
export const teamMembers = [
  {
    name: 'Flavio Casimiro',
    role: 'CEO e Fundador',
    specialty: 'Estratégia Digital & Negócios',
    bio: 'Visionário responsável por guiar a direção estratégica da empresa.',
    linkedin: '#',
    github: '#',
    twitter: '#',
  },
  {
    name: 'Geovane Rodrigues',
    role: 'CEO',
    specialty: 'Gestão e Operações',
    bio: 'Especialista em orquestrar operações e escalar infraestruturas.',
    linkedin: '#',
    github: '#',
    twitter: '#',
  },
  {
    name: 'Jhonatan Proença',
    role: 'Desenvolvedor Geral',
    specialty: 'Engenharia Full Stack',
    bio: 'Líder técnico focado no desenvolvimento do ecossistema central.',
    phone: '43999285823',
    linkedin: '#',
    github: '#',
    twitter: '#',
  },
];

// ===== TESTIMONIALS =====
export const testimonials = [
  {
    name: 'Ricardo Mendes',
    company: 'TechVida Solutions',
    role: 'CEO',
    text: 'A Alan Turing transformou completamente nosso atendimento. O chatbot de WhatsApp reduziu nosso tempo de resposta em 90% e aumentou nossas vendas em 200%. Investimento que se pagou no primeiro mês.',
    rating: 5,
  },
  {
    name: 'Fernanda Lima',
    company: 'Grupo Inovar',
    role: 'Diretora Comercial',
    text: 'O agente de IA que desenvolveram para nossa equipe comercial é impressionante. Ele qualifica leads, agenda reuniões e envia propostas automaticamente. Nossa produtividade triplicou.',
    rating: 5,
  },
  {
    name: 'Carlos Eduardo',
    company: 'MedClinic',
    role: 'Diretor de Operações',
    text: 'Automatizar o agendamento das nossas clínicas foi a melhor decisão que tomamos. Reduzimos 70% das faltas e aumentamos significativamente a satisfação dos pacientes.',
    rating: 5,
  },
  {
    name: 'Ana Paula Ferreira',
    company: 'StartUp Flow',
    role: 'Fundadora',
    text: 'O site que a Alan Turing desenvolveu para nós é simplesmente incrível. Moderno, rápido e otimizado. Nossas conversões aumentaram 180% desde o lançamento.',
    rating: 5,
  },
];

// ===== FAQ =====
export const faqItems = [
  {
    question: 'Quanto tempo leva para implementar uma automação?',
    answer: 'O prazo varia conforme a complexidade do projeto. Automações simples de WhatsApp podem ser entregues em 7 a 14 dias. Projetos mais complexos com IA e integrações múltiplas levam de 30 a 60 dias. Cada projeto recebe um cronograma detalhado na fase de planejamento.',
  },
  {
    question: 'Qual o investimento necessário para começar?',
    answer: 'Nossos projetos são personalizados para cada cliente. Oferecemos planos que se adaptam ao tamanho da sua empresa, desde pequenos negócios até grandes corporações. Agende uma consultoria gratuita para receber uma proposta personalizada.',
  },
  {
    question: 'Vocês oferecem suporte após a implementação?',
    answer: 'Sim! Oferecemos suporte contínuo com monitoramento 24/7, atualizações regulares e atendimento técnico dedicado. Nossos planos de suporte incluem manutenção preventiva e otimizações contínuas.',
  },
  {
    question: 'A automação de WhatsApp é segura e autorizada?',
    answer: 'Absolutamente. Utilizamos a API oficial do WhatsApp Business, garantindo total conformidade com as políticas da Meta. Seus dados são criptografados e protegidos seguindo os mais altos padrões de segurança.',
  },
  {
    question: 'Posso integrar com ferramentas que já uso?',
    answer: 'Sim! Nossas soluções se integram com CRMs (HubSpot, Salesforce, RD Station), ERPs, ferramentas de e-mail marketing, sistemas de pagamento e muito mais. Se usa uma ferramenta específica, provavelmente temos uma integração para ela.',
  },
  {
    question: 'Como funciona o processo de desenvolvimento de sites?',
    answer: 'Seguimos uma metodologia ágil: briefing detalhado, wireframes e protótipos para aprovação, desenvolvimento com tecnologias modernas (Next.js, React), testes rigorosos e lançamento. Você acompanha cada etapa em tempo real.',
  },
  {
    question: 'Os chatbots de IA realmente entendem os clientes?',
    answer: 'Nossos chatbots utilizam modelos avançados de linguagem natural (GPT-4 e similares) treinados especificamente para o seu negócio. Eles entendem contexto, intenção e até emoções, oferecendo respostas naturais e precisas.',
  },
];

// ===== BLOG POSTS =====
export const blogPosts = [
  {
    id: 1,
    title: 'Como a IA está Revolucionando o Atendimento ao Cliente em 2025',
    excerpt: 'Descubra como empresas estão usando inteligência artificial para transformar a experiência do cliente e aumentar a satisfação.',
    category: 'Inteligência Artificial',
    date: '20 Jun 2025',
    readTime: '8 min',
    gradient: 'from-blue-600 to-cyan-500',
  },
  {
    id: 2,
    title: '5 Automações de WhatsApp que Todo Negócio Deveria Ter',
    excerpt: 'Conheça as automações essenciais que podem transformar seu WhatsApp em uma poderosa ferramenta de vendas.',
    category: 'Automação',
    date: '15 Jun 2025',
    readTime: '6 min',
    gradient: 'from-green-500 to-emerald-400',
  },
  {
    id: 3,
    title: 'O Guia Definitivo de Sites que Convertem em 2025',
    excerpt: 'Aprenda os princípios de design e tecnologia que fazem um site profissional converter visitantes em clientes.',
    category: 'Sites',
    date: '10 Jun 2025',
    readTime: '10 min',
    gradient: 'from-purple-500 to-pink-500',
  },
];

// ===== COMPANY INFO =====
export const companyInfo = {
  name: 'Alan Turing',
  tagline: 'Inteligência Artificial & Automação Empresarial',
  email: 'contato@alanturing.com.br',
  phone: '(43) 99928-5823',
  whatsapp: '5543999285823',
  address: 'Rua Nilo sampaio, 23, Ibaiti PR CEP 84900-000',
  social: {
    instagram: '#',
    linkedin: '#',
    youtube: '#',
    github: '#',
  },
};

// ===== NAVIGATION =====
export const navLinks = [
  { label: 'Início', href: '#hero' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Como Funciona', href: '#como-funciona' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contato', href: '#contato' },
];
