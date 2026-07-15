import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowUpRight, 
  MessageSquare, 
  Check, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronDown, 
  ChevronUp,
  X,
  FileText
} from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectCard } from '../components/ProjectCard';
import { BlogCard } from '../components/BlogCard';
import { 
  SERVICES, 
  DIFFERENTIALS, 
  PROJECTS, 
  TESTIMONIALS, 
  PRICING_PLANS, 
  FAQS, 
  BLOG_POSTS,
  Project,
  getIcon
} from '../utils/data';
import { sendContactMessage } from '../services/contact';

export const Home: React.FC = () => {
  // FAQ accordion state
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  // Portfolio details modal state
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Portfolio filter category state
  const [filterCategory, setFilterCategory] = useState<string>('Todos');

  // Contact form submission states
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    mensagem: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSuccessMessage, setFormSuccessMessage] = useState('');

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSubmitted(false);
    
    if (!formData.nome || !formData.email || !formData.mensagem) {
      setFormError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const response = await sendContactMessage(formData);
      if (response.success) {
        setFormSubmitted(true);
        setFormSuccessMessage(response.message);
        setFormData({ nome: '', email: '', telefone: '', mensagem: '' });
        setTimeout(() => setFormSubmitted(false), 6000);
      } else {
        setFormError(response.message);
      }
    } catch (err) {
      setFormError('Ocorreu um erro ao enviar sua mensagem. Tente novamente mais tarde.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const categories = ['Todos', 'Sites', 'Sistemas Web', 'Mobile', 'Inteligência Artificial', 'Automação', 'Cloud Computing'];
  const filteredProjects = filterCategory === 'Todos'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === filterCategory);

  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="relative bg-brand-dark">
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-100px] left-[10%] w-[350px] h-[350px] rounded-full bg-brand-purple/10 blur-[100px] animate-pulse-slow" />
        <div className="absolute top-[200px] right-[10%] w-[400px] h-[400px] rounded-full bg-brand-blue/10 blur-[120px] animate-pulse-slow" />
      </div>

      {/* 1. HERO SECTION */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 z-10 bg-grid-pattern">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          {/* Hero text */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-purple bg-brand-purple/10 border border-brand-purple/20 rounded-full w-fit">
              Transformação Digital Inteligente
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1] font-sans">
              Desenvolvemos o <br />
              <span className="text-gradient font-extrabold">Futuro da sua Empresa</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl leading-relaxed max-w-2xl">
              Na TechNova, criamos sites modernos, sistemas sob medida, aplicativos móveis e integrações com inteligência artificial para alavancar a produtividade do seu negócio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-2">
              <Button
                variant="primary"
                size="lg"
                onClick={() => handleScrollToSection('contato')}
              >
                Solicitar Orçamento
                <ArrowUpRight className="ml-2 w-5 h-5" />
              </Button>
              <a
                href="https://wa.me/5500000000000?text=Olá!%20Gostaria%20de%20solicitar%20um%20orçamento%20com%20a%20TechNova."
                target="_blank"
                rel="noreferrer"
              >
                <Button variant="whatsapp" size="lg" className="w-full">
                  <MessageSquare className="mr-2 w-5 h-5" />
                  Falar no WhatsApp
                </Button>
              </a>
            </div>
          </div>

          {/* Hero graphic mockup */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[420px] aspect-square rounded-2xl bg-gradient-to-tr from-slate-900 to-slate-950 border border-slate-800 shadow-[0_20px_50px_rgba(0,0,0,0.5)] p-6 overflow-hidden flex flex-col justify-between group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-purple/10 rounded-full blur-2xl group-hover:bg-brand-purple/20 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-blue/10 rounded-full blur-2xl group-hover:bg-brand-blue/20 transition-all duration-500" />
              
              {/* Graphic top bar */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-900">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">dashboard.technova.io</span>
              </div>
              
              {/* Graphic charts simulation */}
              <div className="flex-grow flex flex-col justify-center gap-6 py-6">
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Performance Operacional</span>
                    <span className="text-brand-cyan font-bold">98.4%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                    <div className="w-[98%] h-full bg-gradient-to-r from-brand-purple to-brand-cyan rounded-full" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-900 flex flex-col items-center gap-1">
                    <span className="text-[10px] text-slate-500">Projetos</span>
                    <span className="text-sm font-bold text-white">120+</span>
                  </div>
                  <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-900 flex flex-col items-center gap-1">
                    <span className="text-[10px] text-slate-500">Uptime</span>
                    <span className="text-sm font-bold text-emerald-400">99.9%</span>
                  </div>
                  <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-900 flex flex-col items-center gap-1">
                    <span className="text-[10px] text-slate-500">Satisfação</span>
                    <span className="text-sm font-bold text-brand-purple">5/5</span>
                  </div>
                </div>
              </div>

              {/* Graphic code overlay */}
              <div className="bg-slate-950 p-4 rounded-lg border border-slate-900 font-mono text-[11px] text-brand-cyan leading-relaxed">
                <span className="text-slate-500">// Inteligência Artificial Ativa</span> <br />
                <span className="text-brand-purple">const</span> techNova = <span className="text-white">new</span> <span className="text-yellow-400">InnovationHub</span>(); <br />
                techNova.<span className="text-brand-blue">optimizeProcess</span>();
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SOBRE A EMPRESA */}
      <section id="sobre" className="py-24 px-4 border-t border-slate-950 relative z-10">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="Quem Somos"
            title="Sua parceira de inovação digital"
            subtitle="Conheça a história e os valores que movem nossa empresa em direção à excelência tecnológica."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Story */}
            <div className="lg:col-span-7 flex flex-col justify-center gap-6">
              <h3 className="text-2xl font-bold text-white font-sans">Nossa História</h3>
              <p className="text-slate-400 leading-relaxed text-base md:text-lg">
                Fundada com a proposta de quebrar barreiras tecnológicas, a TechNova nasceu da paixão de engenheiros e designers que acreditavam na simplicidade do software moderno. Desde o primeiro dia, trabalhamos para traduzir desafios complexos de negócios em soluções limpas, rápidas e escaláveis.
              </p>
              <p className="text-slate-400 leading-relaxed text-base md:text-lg">
                Hoje, orgulhamo-nos de guiar startups e grandes corporações na jornada de digitalização, automatizando processos redundantes e criando experiências interativas de impacto.
              </p>
            </div>

            {/* Mission, Vision, Values tabs */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-6">
              <div className="bg-brand-card p-6 rounded-xl border border-slate-900 flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-brand-purple/10 flex items-center justify-center flex-shrink-0 text-brand-purple">
                  <Check className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-2 font-sans">Missão</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Acelerar e simplificar o desenvolvimento tecnológico corporativo, oferecendo produtos digitais robustos e focados em gerar valor contínuo para nossos parceiros.
                  </p>
                </div>
              </div>

              <div className="bg-brand-card p-6 rounded-xl border border-slate-900 flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-brand-blue/10 flex items-center justify-center flex-shrink-0 text-brand-blue">
                  <Check className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-2 font-sans">Visão</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Ser reconhecida globalmente como referência em engenharia de software e design de interfaces, impulsionando a transformação tecnológica de forma inclusiva e eficiente.
                  </p>
                </div>
              </div>

              <div className="bg-brand-card p-6 rounded-xl border border-slate-900 flex gap-4">
                <div className="w-12 h-12 rounded-lg bg-brand-cyan/10 flex items-center justify-center flex-shrink-0 text-brand-cyan">
                  <Check className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-2 font-sans">Valores</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Inovação com propósito, foco absoluto na experiência do cliente, transparência radical, segurança da informação e compromisso com o código limpo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVIÇOS */}
      <section id="servicos" className="py-24 px-4 bg-brand-darker border-t border-slate-950 relative z-10">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="Nossos Serviços"
            title="Soluções completas de ponta a ponta"
            subtitle="Temos a tecnologia certa para transformar suas ideias em projetos reais de alta performance."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => {
              const IconComponent = getIcon(service.iconName);
              return (
                <div 
                  key={service.id}
                  className="bg-brand-card/60 p-6 rounded-xl border border-slate-900 hover:border-slate-800 transition-all duration-300 flex flex-col gap-4 group hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-lg bg-brand-purple/10 text-brand-purple group-hover:bg-brand-purple group-hover:text-white transition-all duration-300 flex items-center justify-center flex-shrink-0">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2 font-sans">{service.title}</h3>
                    <p className="text-slate-400 text-xs leading-relaxed line-clamp-3 mb-4">
                      {service.description}
                    </p>
                  </div>
                  <ul className="mt-auto flex flex-col gap-1.5 pt-3 border-t border-slate-900/60">
                    {service.features.map((feat) => (
                      <li key={feat} className="text-[11px] text-slate-500 flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-brand-cyan flex-shrink-0" />
                        <span className="truncate">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. DIFERENCIAIS */}
      <section id="diferenciais" className="py-24 px-4 border-t border-slate-950 relative z-10">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="Diferenciais"
            title="Por que escolher a TechNova?"
            subtitle="Nosso comprometimento com a agilidade, suporte e segurança nos coloca à frente no mercado corporativo."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {DIFFERENTIALS.map((diff) => {
              const IconComponent = getIcon(diff.iconName);
              return (
                <div 
                  key={diff.id} 
                  className="bg-brand-card p-6 rounded-xl border border-slate-900 flex flex-col gap-4 text-center items-center hover:border-slate-800 transition-colors"
                >
                  <div className="w-14 h-14 rounded-full bg-brand-blue/10 text-brand-blue flex items-center justify-center">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base mb-1 font-sans">{diff.title}</h4>
                    <p className="text-slate-400 text-xs leading-relaxed">{diff.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. PORTFÓLIO */}
      <section id="portfolio" className="py-24 px-4 bg-brand-darker border-t border-slate-950 relative z-10">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="Portfólio"
            title="Histórias de sucesso recentes"
            subtitle="Conheça alguns dos projetos fictícios desenvolvidos sob medida pela nossa equipe técnica."
          />

          {/* Categories Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all duration-300 ${
                  filterCategory === cat
                    ? 'bg-brand-purple border-brand-purple text-white shadow-[0_0_10px_rgba(139,92,246,0.3)]'
                    : 'bg-slate-900/60 border-slate-800/80 text-slate-400 hover:text-white hover:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                onOpenDetails={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. DEPOIMENTOS */}
      <section id="depoimentos" className="py-24 px-4 border-t border-slate-950 relative z-10">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="Depoimentos"
            title="O que nossos parceiros dizem"
            subtitle="Parcerias reais baseadas em comprometimento técnico e respeito."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((test) => (
              <div 
                key={test.id} 
                className="bg-brand-card p-6 rounded-xl border border-slate-900 hover:border-slate-800 transition-colors flex flex-col gap-6 relative"
              >
                {/* Visual quote mark */}
                <span className="absolute top-4 right-6 text-6xl font-serif text-slate-800 pointer-events-none select-none">“</span>
                
                <p className="text-slate-350 text-sm leading-relaxed relative z-10 italic flex-grow">
                  "{test.comment}"
                </p>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-900/60">
                  <img
                    src={test.avatarUrl}
                    alt={test.name}
                    className="w-10 h-10 rounded-full object-cover bg-slate-950"
                  />
                  <div>
                    <h4 className="text-white font-bold text-sm font-sans">{test.name}</h4>
                    <p className="text-slate-500 text-[11px]">{test.role}, {test.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PLANOS E PREÇOS */}
      <section id="precos" className="py-24 px-4 bg-brand-darker border-t border-slate-950 relative z-10">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="Nossos Planos"
            title="Preços competitivos e escaláveis"
            subtitle="Selecione o plano ideal para dar o próximo passo tecnológico rumo à inovação do seu negócio."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`bg-brand-card rounded-2xl p-8 border flex flex-col gap-6 relative transition-all duration-350 hover:-translate-y-1 ${
                  plan.isPopular
                    ? 'border-brand-purple shadow-[0_0_20px_rgba(139,92,246,0.15)] bg-slate-900/50'
                    : 'border-slate-900'
                }`}
              >
                {plan.isPopular && (
                  <span className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-brand-purple text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
                    Mais Recomendado
                  </span>
                )}

                <div>
                  <h3 className="text-white font-bold text-xl mb-2 font-sans">{plan.name}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-4">{plan.description}</p>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-3xl md:text-4xl font-extrabold text-white font-sans">{plan.price}</span>
                    <span className="text-slate-500 text-xs">/ {plan.period}</span>
                  </div>
                </div>

                <div className="border-t border-slate-900/60 pt-4 flex-grow flex flex-col gap-4">
                  <ul className="flex flex-col gap-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="text-xs text-slate-350 flex items-center gap-2">
                        <Check className="w-4 h-4 text-brand-cyan flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant={plan.isPopular ? 'primary' : 'secondary'}
                  fullWidth
                  onClick={() => handleScrollToSection('contato')}
                >
                  {plan.ctaText}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section id="faq" className="py-24 px-4 border-t border-slate-950 relative z-10">
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            badge="Dúvidas Frequentes"
            title="Perguntas e Respostas"
            subtitle="Ficou com alguma dúvida? Confira as respostas para as perguntas mais comuns dos nossos clientes."
          />

          <div className="flex flex-col gap-4">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-brand-card/45 rounded-xl border border-slate-900/80 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-6 text-left flex items-center justify-between text-white font-semibold text-base font-sans"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <ChevronUp className="w-5 h-5 text-brand-purple" /> : <ChevronDown className="w-5 h-5 text-slate-500" />}
                  </button>
                  
                  {/* Collapsible panel with transitions */}
                  <div
                    className={`transition-all duration-300 ease-in-out ${
                      isOpen ? 'max-h-56 border-t border-slate-900/40 p-6' : 'max-h-0 pointer-events-none'
                    }`}
                  >
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. BLOG HIGHLIGHTS */}
      <section id="blog-section" className="py-24 px-4 bg-brand-darker border-t border-slate-950 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-purple bg-brand-purple/10 border border-brand-purple/20 rounded-full w-fit block mb-3">
                Blog
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-sans">
                Novidades e Conteúdo Técnico
              </h2>
            </div>
            <Link to="/blog">
              <Button variant="secondary">
                Ver todos os posts
                <ArrowUpRight className="ml-1.5 w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. CONTATO */}
      <section id="contato" className="py-24 px-4 border-t border-slate-950 relative z-10">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="Fale Conosco"
            title="Vamos criar algo incrível?"
            subtitle="Entre em contato hoje mesmo e agende uma conversa técnica com nossos especialistas."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Contact details */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-6">
                <h3 className="text-2xl font-bold text-white font-sans">Canais de Atendimento</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Estamos prontos para atender você de forma atenciosa. Escolha um dos canais abaixo ou preencha o formulário e responderemos em até 24 horas úteis.
                </p>

                <div className="flex flex-col gap-4 mt-2">
                  <div className="flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-lg bg-brand-purple/10 text-brand-purple flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">WhatsApp</span>
                      <a href="https://wa.me/5500000000000" className="text-white hover:text-brand-purple transition-colors text-sm font-semibold">
                        +55 (00) 00000-0000
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-lg bg-brand-blue/10 text-brand-blue flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">E-mail Comercial</span>
                      <a href="mailto:comercial@technova.io" className="text-white hover:text-brand-blue transition-colors text-sm font-semibold">
                        comercial@technova.io
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-lg bg-brand-cyan/10 text-brand-cyan flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Telefone Comercial</span>
                      <a href="tel:+550000000000" className="text-white hover:text-brand-cyan transition-colors text-sm font-semibold">
                        +55 (00) 0000-0000
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4 items-center">
                    <div className="w-10 h-10 rounded-lg bg-slate-900 text-slate-400 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-slate-500 block">Endereço</span>
                      <span className="text-white text-sm">
                        Av. Paulista, 1000 - Bela Vista, São Paulo/SP
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Google Maps placeholder */}
              <div className="h-48 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 relative flex items-center justify-center">
                <div className="absolute inset-0 bg-grid-pattern opacity-30" />
                <div className="text-center z-10 flex flex-col gap-2 items-center p-4">
                  <MapPin className="w-8 h-8 text-brand-purple animate-bounce" />
                  <span className="text-xs text-white font-bold">Localização no Google Maps</span>
                  <span className="text-[10px] text-slate-500 max-w-xs">Representação ilustrativa: Av. Paulista, 1000, São Paulo</span>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7 bg-brand-card p-8 rounded-2xl border border-slate-900 flex flex-col gap-6">
              <h3 className="text-xl font-bold text-white font-sans">Envie uma Mensagem</h3>
              
              <form onSubmit={handleContactSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="nome" className="text-xs font-semibold text-slate-400">Nome completo *</label>
                    <input
                      type="text"
                      id="nome"
                      name="nome"
                      value={formData.nome}
                      onChange={handleInputChange}
                      required
                      placeholder="Ex: João Silva"
                      className="bg-slate-950 border border-slate-850 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-purple transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-semibold text-slate-400">E-mail corporativo *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="Ex: joao@empresa.com"
                      className="bg-slate-950 border border-slate-850 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-purple transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="telefone" className="text-xs font-semibold text-slate-400">Telefone para contato</label>
                  <input
                    type="tel"
                    id="telefone"
                    name="telefone"
                    value={formData.telefone}
                    onChange={handleInputChange}
                    placeholder="Ex: (11) 99999-9999"
                    className="bg-slate-950 border border-slate-850 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-purple transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="mensagem" className="text-xs font-semibold text-slate-400">Como podemos ajudar? *</label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    value={formData.mensagem}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    placeholder="Descreva brevemente o seu projeto ou necessidade..."
                    className="bg-slate-950 border border-slate-850 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-purple transition-colors resize-none"
                  />
                </div>

                {formError && (
                  <span className="text-xs text-rose-500 font-semibold">{formError}</span>
                )}

                {formSubmitted && (
                  <span className="text-xs text-emerald-500 font-semibold animate-pulse">
                    {formSuccessMessage}
                  </span>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  className="mt-2"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO DETAILS MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-brand-dark/85 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          />
          <div className="relative bg-brand-card border border-slate-800 rounded-2xl max-w-lg w-full overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] z-10 flex flex-col max-h-[90vh]">
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-950/80 text-slate-400 hover:text-white hover:bg-slate-900 border border-slate-800 transition-colors z-25"
            >
              <X className="w-5 h-5" />
            </button>
            <img 
              src={selectedProject.imageUrl} 
              alt={selectedProject.title} 
              className="w-full aspect-video object-cover"
            />
            <div className="p-6 flex flex-col gap-4 overflow-y-auto">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-purple">{selectedProject.category}</span>
              <h3 className="text-2xl font-bold text-white font-sans">{selectedProject.title}</h3>
              <p className="text-slate-450 text-sm leading-relaxed">{selectedProject.description}</p>
              
              <div className="flex flex-wrap gap-2 pt-2">
                {selectedProject.tags.map((tag) => (
                  <span 
                    key={tag}
                    className="text-[10px] font-semibold text-slate-350 bg-slate-900 border border-slate-850 px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <Button 
                variant="primary" 
                className="mt-4"
                onClick={() => {
                  setSelectedProject(null);
                  handleScrollToSection('contato');
                }}
              >
                Solicitar orçamento para projeto similar
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
