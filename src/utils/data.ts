import { 
  Globe, 
  Cpu, 
  Smartphone, 
  Settings, 
  Cloud, 
  Shield, 
  Headphones, 
  HelpCircle,
  Clock,
  Users,
  Lightbulb,
  Code2
} from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface Differential {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  tags: string[];
  link: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  comment: string;
  avatarUrl: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular: boolean;
  ctaText: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  imageUrl: string;
}

export const SERVICES: Service[] = [
  {
    id: 'sites',
    title: 'Desenvolvimento de Sites',
    description: 'Criamos sites institucionais, landing pages e e-commerces rápidos, responsivos e otimizados para mecanismos de busca (SEO).',
    iconName: 'Globe',
    features: ['Design exclusivo', 'SEO integrado', 'Painel de gerenciamento', 'Suporte pós-lançamento']
  },
  {
    id: 'sistemas',
    title: 'Desenvolvimento de Sistemas',
    description: 'Sistemas web customizados sob medida para gerenciar os processos internos e fluxos de trabalho da sua empresa.',
    iconName: 'Code2',
    features: ['Arquitetura escalável', 'Integração via APIs', 'Painéis administrativos', 'Segurança avançada']
  },
  {
    id: 'mobile',
    title: 'Aplicativos Mobile',
    description: 'Desenvolvimento de aplicativos híbridos (iOS e Android) fluidos, modernos e com excelente experiência de usuário.',
    iconName: 'Smartphone',
    features: ['Publicação nas lojas', 'Modo offline', 'Notificações push', 'Geolocalização']
  },
  {
    id: 'ai',
    title: 'Inteligência Artificial',
    description: 'Integração de modelos de linguagem e soluções cognitivas para automatizar decisões e otimizar processos analíticos.',
    iconName: 'Cpu',
    features: ['Análise preditiva', 'Processamento de linguagem', 'Visão computacional', 'Machine Learning']
  },
  {
    id: 'automacao',
    title: 'Automação de Processos',
    description: 'Otimização de tarefas manuais e repetitivas através de fluxos de integração inteligentes e robótica de software (RPA).',
    iconName: 'Settings',
    features: ['Redução de erros', 'Integração de sistemas legados', 'Relatórios em tempo real', 'Agilidade operacional']
  },
  {
    id: 'cloud',
    title: 'Cloud Computing',
    description: 'Migração, configuração e gerenciamento de infraestrutura em nuvem segura, escalável e com alta disponibilidade.',
    iconName: 'Cloud',
    features: ['Migração de servidores', 'Backup em nuvem automático', 'Redução de custos', 'Monitoramento 24/7']
  },
  {
    id: 'consultoria',
    title: 'Consultoria em TI',
    description: 'Análise completa da sua infraestrutura e processos de TI para propor soluções tecnológicas alinhadas aos seus objetivos de negócio.',
    iconName: 'Lightbulb',
    features: ['Planejamento estratégico', 'Auditoria de segurança', 'Seleção de tecnologias', 'Análise de ROI']
  },
  {
    id: 'suporte',
    title: 'Suporte Técnico',
    description: 'Atendimento e suporte técnico especializado para garantir que a infraestrutura tecnológica de sua empresa nunca pare.',
    iconName: 'Headphones',
    features: ['Atendimento rápido', 'Manutenção preventiva', 'Resolução remota/presencial', 'Gestão de incidentes']
  }
];

export const DIFFERENTIALS: Differential[] = [
  {
    id: 'atendimento',
    title: 'Atendimento Rápido',
    description: 'Suporte humanizado e ágil, com tempo de resposta recorde para garantir que suas dúvidas e problemas sejam resolvidos sem demora.',
    iconName: 'Clock'
  },
  {
    id: 'seguranca',
    title: 'Segurança Máxima',
    description: 'Implementamos os padrões mais modernos de criptografia, conformidade com a LGPD e boas práticas de segurança cibernética.',
    iconName: 'Shield'
  },
  {
    id: 'equipe',
    title: 'Equipe Especializada',
    description: 'Desenvolvedores, engenheiros de nuvem e especialistas em IA seniores com vasta experiência de mercado.',
    iconName: 'Users'
  },
  {
    id: 'personalizacao',
    title: 'Projetos Personalizados',
    description: 'Não acreditamos em soluções genéricas. Cada detalhe do seu projeto é planejado e executado conforme a realidade de seu negócio.',
    iconName: 'Lightbulb'
  },
  {
    id: 'suporte24',
    title: 'Suporte 24 Horas',
    description: 'Monitoramento contínuo e suporte de emergência disponível a qualquer hora do dia ou da noite para serviços críticos.',
    iconName: 'Headphones'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj1',
    title: 'Fintech SparkPay',
    category: 'Sistemas Web',
    description: 'Plataforma completa de processamento de pagamentos, conciliação bancária e emissão de notas fiscais com alta performance.',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    link: '#detalhes'
  },
  {
    id: 'proj2',
    title: 'Portal Imobiliário LarModerno',
    category: 'Sites',
    description: 'Portal de listagem e venda de imóveis de luxo, com tour virtual 3D, chat em tempo real e busca inteligente geo-localizada.',
    imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    tags: ['Vite', 'React', 'Tailwind CSS', 'Firebase'],
    link: '#detalhes'
  },
  {
    id: 'proj3',
    title: 'App SaúdeConectada',
    category: 'Mobile',
    description: 'Aplicativo mobile de telemedicina conectando médicos e pacientes para consultas, receitas digitais e monitoramento de saúde.',
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    tags: ['React Native', 'TypeScript', 'GraphQL', 'Tailwind'],
    link: '#detalhes'
  },
  {
    id: 'proj4',
    title: 'IA de Recomendação de Produtos',
    category: 'Inteligência Artificial',
    description: 'Motor de Inteligência Artificial para e-commerce que analisa o comportamento do usuário e gera recomendações ultra-precisas.',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80',
    tags: ['Python', 'TensorFlow', 'FastAPI', 'Google Cloud'],
    link: '#detalhes'
  },
  {
    id: 'proj5',
    title: 'Logística Inteligente RotasExpress',
    category: 'Automação',
    description: 'Sistema automático de otimização de rotas e despacho de frotas reduzindo custos de transporte em até 25% utilizando algoritmos genéticos.',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    tags: ['Next.js', 'Go', 'Redis', 'Docker'],
    link: '#detalhes'
  },
  {
    id: 'proj6',
    title: 'Infraestrutura Cloud Escalonável',
    category: 'Cloud Computing',
    description: 'Migração completa de infraestrutura local legada para nuvem Kubernetes altamente escalável com pipelines CI/CD automatizados.',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    tags: ['Terraform', 'Kubernetes', 'GCP', 'GitHub Actions'],
    link: '#detalhes'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test1',
    name: 'Carlos Drummond',
    role: 'CTO',
    company: 'Fintech SparkPay',
    comment: 'A TechNova entregou nosso sistema de pagamento no prazo e com qualidade impecável. A equipe é incrivelmente profissional e atenta a detalhes.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 'test2',
    name: 'Mariana Silva',
    role: 'Fundadora',
    company: 'Portal LarModerno',
    comment: 'O novo site superou nossas expectativas de velocidade e conversão. Nossos clientes elogiam o design moderno constantemente.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 'test3',
    name: 'Dr. Roberto Santos',
    role: 'Diretor Médico',
    company: 'SaúdeConectada',
    comment: 'Lançar o aplicativo de telemedicina foi um marco para nós. A estabilidade técnica e segurança da informação garantidas pela TechNova foram essenciais.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'startup',
    name: 'Startup',
    price: 'R$ 2.900',
    period: 'único',
    description: 'Ideal para novas empresas que buscam marcar presença digital de forma profissional e elegante.',
    features: [
      'Site institucional de até 5 páginas',
      'Design responsivo e personalizado',
      'Configuração básica de SEO',
      'Integração com WhatsApp e redes sociais',
      'Hospedagem inclusa por 1 ano',
      'Suporte técnico de 30 dias'
    ],
    isPopular: false,
    ctaText: 'Escolher Startup'
  },
  {
    id: 'growth',
    name: 'Growth (Mais Popular)',
    price: 'R$ 5.900',
    period: 'único',
    description: 'Perfeito para empresas em expansão que precisam de ferramentas avançadas e automações de vendas.',
    features: [
      'Site completo com blog ou loja virtual',
      'Design premium com animações personalizadas',
      'Otimização avançada de SEO e velocidade',
      'Simulador de orçamentos e formulários complexos',
      'Integração com CRMs e ferramentas de e-mail marketing',
      'Suporte prioritário de 90 dias'
    ],
    isPopular: true,
    ctaText: 'Escolher Growth'
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Sob Consulta',
    period: 'mensal',
    description: 'Solução sob medida para corporações que exigem infraestrutura robusta, sistemas dedicados e suporte continuado.',
    features: [
      'Sistemas web ou aplicativos personalizados',
      'Desenvolvimento de IA dedicada ou RPA',
      'Infraestrutura em nuvem dedicada (Kubernetes/AWS)',
      'Auditoria de segurança e conformidade LGPD',
      'Contrato de Nível de Serviço (SLA 99.9%)',
      'Gerente de conta e suporte especializado 24/7'
    ],
    isPopular: false,
    ctaText: 'Falar com Especialista'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'Quanto tempo leva para desenvolver um site?',
    answer: 'O prazo varia dependendo da complexidade do projeto. Um site institucional simples (plano Startup) costuma levar de 15 a 20 dias úteis. Projetos mais robustos com sistemas integrados (plano Growth) levam de 30 a 45 dias úteis, e soluções Enterprise têm prazos definidos após o escopo técnico completo.'
  },
  {
    id: 'faq2',
    question: 'Os sites criados são compatíveis com celulares?',
    answer: 'Sim, absolutamente! Todos os nossos projetos são desenvolvidos sob a filosofia Mobile-First e Responsividade Total. O site se adaptará perfeitamente a computadores, notebooks, tablets e smartphones de todos os tamanhos.'
  },
  {
    id: 'faq3',
    question: 'A TechNova oferece hospedagem e domínio?',
    answer: 'Nós ajudamos em todo o processo de aquisição do domínio (.com.br) e contratação da hospedagem. Nos planos de entrada (Startup), incluímos a hospedagem por 1 ano em nossos servidores de alta performance. Para sistemas complexos, configuramos a infraestrutura em nuvem própria da sua empresa.'
  },
  {
    id: 'faq4',
    question: 'Como funciona o suporte técnico pós-lançamento?',
    answer: 'Após a entrega oficial do projeto, oferecemos um período de garantia e suporte gratuito (variando de 30 a 90 dias conforme o plano) para correções de eventuais bugs ou dúvidas. Também oferecemos planos mensais de manutenção preventiva, atualizações de segurança e monitoramento.'
  },
  {
    id: 'faq5',
    question: 'Vocês desenvolvem aplicativos para iPhone e Android?',
    answer: 'Sim! Desenvolvemos aplicativos utilizando tecnologias modernas como React Native e Flutter, o que permite criar um único código rodando com máxima performance e de forma nativa tanto no iOS (Apple) quanto no Android (Google).'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post1',
    title: 'Como a Inteligência Artificial pode reduzir custos operacionais em até 40%',
    excerpt: 'Descubra como pequenas e médias empresas estão utilizando automações com IA para processar dados de forma rápida e inteligente, economizando recursos preciosos.',
    content: 'A Inteligência Artificial (IA) deixou de ser ficção científica para se tornar um dos pilares mais importantes de eficiência operacional moderna. Empresas de todos os setores estão descobrindo que, ao automatizar processos manuais por meio de modelos inteligentes, conseguem acelerar entregas, minimizar erros humanos e realocar sua força de trabalho para tarefas estratégicas.\n\n### Onde a IA atua na redução de custos?\n\n1. **Atendimento ao Cliente:** Chatbots de IA conversacional conseguem responder até 80% das dúvidas comuns instantaneamente, reduzindo a fila de suporte humano.\n2. **Análise de Dados:** Algoritmos preditivos identificam tendências de vendas e prevêem gargalos no estoque de forma automatizada.\n3. **Processamento de Documentos:** Sistemas de visão computacional e OCR inteligente leem e extraem dados de notas fiscais e contratos em segundos, eliminando digitação manual.\n\nAo adotar essas tecnologias, empresas reportam economias médias de até 40% nas despesas operacionais em menos de 6 meses de uso.',
    category: 'Inteligência Artificial',
    date: '10 Julho 2026',
    author: 'Renato Mendes',
    readTime: '5 min de leitura',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'post2',
    title: 'Migração para Nuvem: Guia completo para transição segura',
    excerpt: 'Evite prejuízos e interrupções no serviço com o nosso guia passo a passo para migrar o banco de dados e sistemas legados de sua empresa para a nuvem de forma resiliente.',
    content: 'Migrar seus sistemas para a nuvem é um passo crucial para ganhar escalabilidade e reduzir custos com hardware físico. Porém, fazer isso sem planejamento pode causar perda de dados e downtime severo.\n\n### Etapas para uma migração de sucesso\n\n- **Inventário de Ativos:** Identifique todos os servidores, bancos de dados e dependências atuais.\n- **Escolha da Nuvem:** Avalie fornecedores como AWS, Google Cloud ou Azure de acordo com custos e serviços específicos.\n- **Estratégia de Migração:** Decida entre "Rehost" (apenas subir as máquinas virtuais) ou "Refactor" (adaptar a arquitetura dos sistemas para tirar proveito da nuvem de forma nativa).\n- **Plano de Backup:** Garanta réplicas completas atualizadas antes de iniciar qualquer desligamento local.\n\nA migração em etapas com testes piloto garante que a operação da empresa continue normal e segura durante todo o processo.',
    category: 'Cloud Computing',
    date: '05 Julho 2026',
    author: 'Amanda Carvalho',
    readTime: '7 min de leitura',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'post3',
    title: '5 boas práticas para o design de landing pages de alta conversão',
    excerpt: 'Confira as dicas de ouro de nossa equipe de design para estruturar sua página de vendas, focar na experiência do usuário e aumentar significativamente suas leads.',
    content: 'De nada adianta investir em tráfego pago se o seu site não consegue prender a atenção do visitante. O design de uma landing page deve ser estratégico para guiar a atenção do usuário diretamente para a ação desejada.\n\n### Fatores cruciais para a conversão:\n\n1. **Proposta de Valor Clara:** Em menos de 5 segundos o usuário precisa entender o que você oferece e qual dor você resolve.\n2. **Chamadas para Ação (CTAs) Evidentes:** Use botões de cores contrastantes com chamadas verbais ativas, como "Solicitar Orçamento Grátis".\n3. **Velocidade de Carregamento:** Páginas que demoram mais de 3 segundos para carregar perdem até 50% dos visitantes. Otimize imagens e reduza scripts desnecessários.\n4. **Prova Social:** Adicione depoimentos reais e logotipos de clientes parceiros para construir confiança imediata.\n5. **Formulários Curtos:** Solicite apenas as informações estritamente necessárias. Formulários longos afugentam clientes em potencial.',
    category: 'Design & Web',
    date: '28 Junho 2026',
    author: 'Roberta Freitas',
    readTime: '4 min de leitura',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'
  }
];

export function getIcon(name: string) {
  switch (name) {
    case 'Globe': return Globe;
    case 'Cpu': return Cpu;
    case 'Smartphone': return Smartphone;
    case 'Settings': return Settings;
    case 'Cloud': return Cloud;
    case 'Shield': return Shield;
    case 'Headphones': return Headphones;
    case 'HelpCircle': return HelpCircle;
    case 'Clock': return Clock;
    case 'Users': return Users;
    case 'Lightbulb': return Lightbulb;
    case 'Code2': return Code2;
    default: return HelpCircle;
  }
}
