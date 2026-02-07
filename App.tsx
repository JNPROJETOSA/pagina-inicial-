import React, { useEffect, useState, useRef } from 'react';
import {
   ArrowRight,
   Check,
   Play,
   MessageCircle,
   TrendingUp,
   Activity,
   Zap,
   Clock,
   LayoutDashboard,
   AlignLeft,
   ChevronRight,
   Maximize2,
   X,
   User
} from 'lucide-react';

// --- Boutique UI Components ---

interface FadeInProps {
   children?: React.ReactNode;
   delay?: number;
   className?: string;
}

const FadeIn: React.FC<FadeInProps> = ({ children, delay = 0, className = "" }) => {
   const ref = useRef<HTMLDivElement>(null);
   const [isVisible, setIsVisible] = useState(false);

   useEffect(() => {
      const observer = new IntersectionObserver(
         ([entry]) => {
            if (entry.isIntersecting) {
               setIsVisible(true);
               observer.unobserve(entry.target);
            }
         },
         { threshold: 0.1 }
      );

      if (ref.current) {
         observer.observe(ref.current);
      }

      return () => {
         if (ref.current) observer.unobserve(ref.current);
      };
   }, []);

   return (
      <div
         ref={ref}
         className={`transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) transform ${isVisible ? 'opacity-100 translate-y-0 filter-blur-0' : 'opacity-0 translate-y-8 blur-sm'
            } ${className}`}
         style={{ transitionDelay: `${delay}ms` }}
      >
         {children}
      </div>
   );
};

interface SectionProps {
   children?: React.ReactNode;
   className?: string;
   id?: string;
   borderTop?: boolean;
}

const Section: React.FC<SectionProps> = ({ children, className = "", id = "", borderTop = false }) => (
   <section id={id} className={`relative py-24 md:py-32 px-6 overflow-hidden ${borderTop ? 'border-t border-white/5' : ''} ${className}`}>
      <div className="max-w-7xl mx-auto relative z-10">
         {children}
      </div>
   </section>
);

interface ButtonProps {
   children?: React.ReactNode;
   primary?: boolean;
   icon?: React.ElementType;
   onClick?: () => void;
   className?: string;
}

const Button: React.FC<ButtonProps> = ({
   children,
   primary = true,
   icon: Icon,
   onClick,
   className = ""
}) => (
   <button
      onClick={onClick}
      className={`
      group relative flex items-center justify-center gap-3 px-8 py-4 rounded-full font-medium text-[14px] tracking-wide transition-all duration-500
      ${primary
            ? 'bg-brand-accent text-brand-dark hover:bg-[#20b8a5] hover:shadow-[0_0_40px_-10px_rgba(45,212,191,0.4)]'
            : 'bg-transparent border border-white/10 text-white hover:bg-white/5 hover:border-white/30'
         }
      ${className}
    `}
   >
      {children}
      {Icon && <Icon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />}
   </button>
);

const SectionHeading = ({ children, subtitle, align = "left" }: { children?: React.ReactNode, subtitle?: string, align?: "left" | "center" }) => (
   <div className={`mb-20 max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {subtitle && (
         <div className={`flex items-center gap-2 mb-6 ${align === "center" ? "justify-center" : ""}`}>
            <div className="w-2 h-2 rounded-full bg-brand-accent"></div>
            <span className="text-brand-accent text-[10px] font-bold tracking-[0.25em] uppercase opacity-90">
               {subtitle}
            </span>
         </div>
      )}
      <h2 className="text-3xl md:text-5xl font-medium text-white leading-[1.05] tracking-tight">
         {children}
      </h2>
   </div>
);

// --- Abstract Visual Components ---

const GlowingOrb = ({ className = "" }: { className?: string }) => (
   <div className={`absolute rounded-full mix-blend-screen blur-[120px] pointer-events-none opacity-30 ${className}`} />
);

// --- Main App ---

export default function App() {
   const [scrolled, setScrolled] = useState(false);

   useEffect(() => {
      const handleScroll = () => setScrolled(window.scrollY > 50);
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
   }, []);

   const scrollToContact = () => {
      // WhatsApp format: +55 41 9222-3999
      window.open("https://wa.me/554192223999", "_blank");
   };

   const openStudentPortal = () => {
      window.open("https://www.mentoriaregisdencia.com.br/", "_blank");
   };

   return (
      <div className="bg-[#05080F] min-h-screen text-slate-200 selection:bg-brand-accent/20 selection:text-brand-accent">

         {/* Dynamic Background - Subtler */}
         <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            <GlowingOrb className="top-[-20%] left-[-10%] w-[80vw] h-[80vw] bg-brand-secondary/5 animate-pulse-slow" />
            <GlowingOrb className="bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-brand-accent/5" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.03]"></div>
         </div>

         {/* Navigation - Minimalist */}
         <nav className={`fixed top-0 w-full z-40 transition-all duration-700 ease-out ${scrolled ? 'bg-[#05080F]/90 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

               {/* LOGO AREA - REFINED */}
               <div className="flex items-center gap-3.5 group cursor-default select-none">

                  {/* Typographic Logo - Stacked */}
                  <div className="flex flex-col">
                     <span className="text-[10px] font-bold tracking-[0.25em] text-slate-400 leading-none mb-1 ml-0.5">MENTORIA</span>
                     <span className="text-xl font-black tracking-tight text-brand-accent leading-none font-sans">REGISDÊNCIA</span>
                  </div>
               </div>

               <div className="hidden md:flex items-center gap-8">
                  <button onClick={openStudentPortal} className="text-xs font-medium text-slate-300 hover:text-white transition-colors tracking-wide border-b border-transparent hover:border-white pb-0.5 uppercase">
                     Área do aluno
                  </button>
                  <button onClick={scrollToContact} className="text-xs font-medium bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-full transition-colors text-white uppercase">
                     Falar com consultor
                  </button>
               </div>
            </div>
         </nav>

         {/* 1. HERO SECTION - High Authority */}
         <section className="relative min-h-screen flex flex-col justify-center pt-20 pb-32 px-6 overflow-hidden">

            <div className="max-w-5xl mx-auto relative z-10 text-center">
               <FadeIn>
                  <div className="flex justify-center mb-8">
                     <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/[0.03] border border-white/5 backdrop-blur-sm">
                        <span className="flex h-2 w-2 relative">
                           <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                           <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
                        </span>
                        <span className="text-[11px] font-mono text-slate-400 tracking-wider uppercase">Inscrições Turma 2026</span>
                     </div>
                  </div>
               </FadeIn>

               <FadeIn delay={100}>
                  <h1 className="text-5xl md:text-8xl font-medium tracking-[-0.03em] mb-8 leading-[1] text-white">
                     Aprovação médica<br />
                     é uma ciência<span className="text-brand-accent">.</span>
                  </h1>
               </FadeIn>

               <FadeIn delay={200}>
                  <p className="text-lg md:text-xl text-slate-400 font-light max-w-2xl mx-auto mb-8 leading-relaxed tracking-wide antialiased">
                     Substitua a incerteza por um sistema operacional. Planejamento algorítmico, métricas de precisão e acompanhamento humano sênior.
                  </p>
               </FadeIn>

               <FadeIn delay={300}>
                  <div className="flex flex-col items-center">
                     <div className="relative flex flex-col sm:flex-row items-center gap-6">
                        <Button onClick={scrollToContact}>
                           Aplicar agora
                        </Button>
                        <div className="sm:absolute sm:left-full sm:ml-8 flex items-center gap-4 text-sm text-slate-500 font-medium whitespace-nowrap">
                           <div className="w-px h-8 bg-white/10 hidden sm:block"></div>
                           <span className="cursor-pointer hover:text-white transition-colors" onClick={scrollToContact}>Ver metodologia</span>
                        </div>
                     </div>
                  </div>
               </FadeIn>
            </div>

            {/* Bottom Ticker - Social Proof / Data */}
            <div className="absolute bottom-0 left-0 w-full border-t border-white/5 bg-[#05080F]/50 backdrop-blur-sm">
               <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-[10px] md:text-xs font-mono text-slate-500 tracking-widest uppercase gap-4">
                  <div className="flex items-center gap-2">
                     <Activity className="w-3 h-3 text-brand-accent" />
                     <span>Taxa de Aprovação: 82%</span>
                  </div>
                  <div className="hidden md:block w-px h-3 bg-white/10"></div>
                  <div>Residências: USP, Einstein, SUS-SP</div>
                  <div className="hidden md:block w-px h-3 bg-white/10"></div>
                  <div className="flex items-center gap-2 text-slate-300">
                     <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                     Sistema Operacional
                  </div>
               </div>
            </div>
         </section>

         {/* 2. THE DIAGNOSIS - Editorial Layout */}
         <Section borderTop>
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-start">
               <div className="lg:col-span-5 sticky top-32">
                  <FadeIn>
                     <div className="flex items-center gap-3 mb-6">
                        <div className="w-8 h-[1px] bg-brand-accent"></div>
                        <span className="text-brand-accent font-mono text-xs uppercase tracking-widest">O Diagnóstico</span>
                     </div>
                     <h2 className="text-3xl md:text-5xl font-medium mb-8 text-white tracking-tight leading-[1.1]">
                        O erro invisível <br />
                        do candidato <br />
                        dedicado.
                     </h2>
                     <p className="text-base text-slate-400 leading-relaxed font-light mb-8">
                        A maioria dos médicos reprova não por falta de estudo, mas por <strong className="text-white font-medium">ineficiência alocativa</strong>. Estudar o tema errado, na profundidade errada, no momento errado.
                     </p>

                     <div className="p-6 border border-white/5 bg-white/[0.02] rounded-lg">
                        <p className="font-mono text-[10px] text-brand-accent mb-2 uppercase tracking-wider">Insight de Dados</p>
                        <p className="text-sm text-slate-300 italic">"Candidatos que utilizam planejamento adaptativo aumentam sua retenção em 40% comparado ao estudo linear tradicional."</p>
                     </div>
                  </FadeIn>
               </div>

               <div className="lg:col-span-7 space-y-0 divide-y divide-white/5 border-t border-b border-white/5">
                  {[
                     { id: "01", title: "O mito do volume bruto", desc: "Passar 12 horas consumindo aulas passivas gera a ilusão de competência, mas baixa retenção real." },
                     { id: "02", title: "Ansiedade por cegueira", desc: "A sensação de 'não saber nada' é sintoma da falta de métricas. Sem dados, tudo é urgência." },
                     { id: "03", title: "Decisões emocionais", desc: "Acordar e decidir o que estudar baseado no que você 'gosta' é o caminho mais rápido para a reprovação." }
                  ].map((item, idx) => (
                     <FadeIn delay={idx * 150} key={idx}>
                        <div className="group py-12 hover:bg-white/[0.01] transition-colors cursor-default">
                           <div className="flex flex-col md:flex-row gap-6 md:gap-12 md:items-baseline">
                              <span className="font-mono text-xs text-brand-accent/50 group-hover:text-brand-accent transition-colors">ERR_{item.id}</span>
                              <div>
                                 <h3 className="text-xl font-medium text-white mb-3 group-hover:translate-x-1 transition-transform duration-300">{item.title}</h3>
                                 <p className="text-slate-500 font-light leading-relaxed text-sm max-w-md">{item.desc}</p>
                              </div>
                           </div>
                        </div>
                     </FadeIn>
                  ))}
               </div>
            </div>
         </Section>

         {/* 3. THE SOLUTION - Bento Grid Dashboard */}
         <Section className="bg-[#080c14]" borderTop>
            <SectionHeading subtitle="Arquitetura do Sistema" align="left">
               Controle total sobre <br />sua performance.
            </SectionHeading>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[280px]">

               {/* 1. Analytics - Heatmap Visual */}
               <FadeIn className="md:col-span-2 row-span-1 bg-[#0A0F1A] border border-white/5 p-8 relative overflow-hidden group hover:border-white/10 transition-colors">
                  <div className="flex justify-between items-start mb-8 relative z-10">
                     <div>
                        <h3 className="text-lg font-medium text-white">Métricas de Precisão</h3>
                        <p className="text-xs text-slate-500 mt-1 font-mono">ANALYTICS_CORE</p>
                     </div>
                     <TrendingUp className="w-5 h-5 text-brand-accent opacity-50" strokeWidth={1} />
                  </div>
                  <p className="text-slate-400 text-sm font-light relative z-10 max-w-xs">
                     Identifique gaps de conhecimento por micro-tópico. Saiba exatamente onde você ganha ou perde pontos.
                  </p>
                  {/* Abstract Heatmap */}
                  <div className="absolute bottom-6 right-6 flex gap-1 opacity-40 group-hover:opacity-60 transition-opacity">
                     {[1, 2, 3, 4, 5].map(col => (
                        <div key={col} className="flex flex-col gap-1">
                           {[1, 2, 3, 4].map(row => (
                              <div key={row} className={`w-3 h-3 rounded-sm ${Math.random() > 0.5 ? 'bg-brand-accent' : 'bg-white/10'}`} style={{ opacity: Math.random() * 0.5 + 0.2 }}></div>
                           ))}
                        </div>
                     ))}
                  </div>
               </FadeIn>

               {/* 2. Planning - Timeline Visual */}
               <FadeIn delay={100} className="md:col-span-2 row-span-1 bg-[#0A0F1A] border border-white/5 p-8 relative overflow-hidden group hover:border-white/10 transition-colors">
                  <div className="flex justify-between items-start mb-8 relative z-10">
                     <div>
                        <h3 className="text-lg font-medium text-white">Planejamento Adaptativo</h3>
                        <p className="text-xs text-slate-500 mt-1 font-mono">DYNAMIC_SCHEDULER</p>
                     </div>
                     <LayoutDashboard className="w-5 h-5 text-white opacity-20" strokeWidth={1} />
                  </div>
                  <p className="text-slate-400 text-sm font-light relative z-10 max-w-xs">
                     Seu cronograma se recalcula automaticamente se você atrasar. A vida real não para, seu estudo também não.
                  </p>
                  {/* Timeline Visual */}
                  <div className="absolute bottom-8 left-8 right-8 h-px bg-white/10 flex items-center justify-between">
                     {[1, 2, 3, 4].map((dot, i) => (
                        <div key={i} className={`w-2 h-2 rounded-full border border-[#0A0F1A] ${i === 2 ? 'bg-brand-accent scale-125 shadow-[0_0_10px_rgba(45,212,191,0.5)]' : 'bg-slate-700'}`}></div>
                     ))}
                  </div>
               </FadeIn>

               {/* 3. Mentorship - EXPANDED */}
               <FadeIn delay={200} className="md:col-span-2 row-span-1 bg-white/[0.02] border border-white/5 p-8 flex flex-col justify-between hover:bg-white/[0.04] transition-colors">
                  <div className="flex justify-between items-start mb-4">
                     <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white">
                        <MessageCircle className="w-3 h-3" strokeWidth={1.5} />
                     </div>
                     <span className="text-[10px] font-mono text-brand-accent tracking-widest uppercase">Human_Protocol</span>
                  </div>
                  <div>
                     <h3 className="text-lg font-medium text-white mb-2">Mentoria Individual Semanal</h3>
                     <ul className="space-y-2 mb-1">
                        <li className="flex gap-2 items-center text-xs text-slate-400">
                           <div className="w-1 h-1 bg-brand-accent rounded-full"></div>
                           <span>Reuniões 1:1 toda semana</span>
                        </li>
                        <li className="flex gap-2 items-center text-xs text-slate-400">
                           <div className="w-1 h-1 bg-brand-accent rounded-full"></div>
                           <span>Suporte emocional e estratégico</span>
                        </li>
                        <li className="flex gap-2 items-center text-xs text-slate-400">
                           <div className="w-1 h-1 bg-brand-accent rounded-full"></div>
                           <span>Monitoramento contínuo de performance</span>
                        </li>
                     </ul>
                  </div>
               </FadeIn>

               {/* 5. Agenda - Daily View */}
               <FadeIn delay={400} className="md:col-span-2 row-span-1 bg-[#0A0F1A] border border-white/5 p-8 relative overflow-hidden flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                     <h3 className="text-lg font-medium text-white">Gestão de Rotina</h3>
                     <div className="px-2 py-1 bg-white/5 rounded text-[10px] font-mono text-slate-400">24H VIEW</div>
                  </div>
                  <p className="text-slate-400 text-sm font-light max-w-xs">
                     Otimizamos pausas, plantões e sono. Performance sustentável para o ano todo.
                  </p>
                  {/* Daily Bar Visual */}
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden flex mt-4">
                     <div className="w-[30%] bg-brand-accent/20 h-full"></div>
                     <div className="w-[10%] bg-transparent h-full border-l border-white/5"></div>
                     <div className="w-[40%] bg-brand-secondary/20 h-full border-l border-white/5"></div>
                     <div className="w-[20%] bg-white/5 h-full border-l border-white/5"></div>
                  </div>
               </FadeIn>
            </div>
         </Section>

         {/* 4. THE INTERFACE - High Fidelity Mockup */}
         <Section className="py-0 md:py-0 overflow-visible border-b border-white/5">
            <FadeIn>
               <div className="relative max-w-6xl mx-auto h-[500px] md:h-[700px] flex items-center justify-center">

                  {/* Glow behind */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-brand-accent/5 blur-[120px] rounded-full pointer-events-none"></div>

                  {/* Content Wrapper for perfect alignment */}
                  <div className="relative w-[95%] md:w-[900px] h-[350px] md:h-[550px] z-10">

                     {/* Context Copy - Aligned relative to card wrapper */}
                     <div className="absolute -top-16 left-0 hidden md:block">
                        <p className="text-[10px] font-mono text-brand-accent uppercase tracking-widest mb-2">Interface do Aluno</p>
                        <p className="text-white text-sm font-medium max-w-[200px]">Dashboard central de controle de estudos.</p>
                     </div>

                     {/* Main Card */}
                     <div className="w-full h-full bg-[#0c1018] rounded-xl border border-white/10 shadow-2xl flex flex-col overflow-hidden relative">
                        {/* Header */}
                        <div className="h-10 border-b border-white/5 flex items-center justify-between px-4 bg-[#0A0F1A]">
                           <div className="flex gap-2">
                              <div className="w-2.5 h-2.5 rounded-full bg-white/10"></div>
                              <div className="w-2.5 h-2.5 rounded-full bg-white/10"></div>
                              <div className="w-2.5 h-2.5 rounded-full bg-white/10"></div>
                           </div>
                           <div className="h-4 w-32 bg-white/5 rounded-full"></div>
                           <div className="w-4 h-4 rounded-full border border-white/20"></div>
                        </div>

                        {/* App Body */}
                        <div className="flex-1 flex">
                           {/* Sidebar */}
                           <div className="w-16 md:w-64 border-r border-white/5 bg-[#0A0F1A]/50 p-6 hidden md:flex flex-col gap-6">
                              <div className="flex items-center gap-3 text-white/40">
                                 <LayoutDashboard size={14} /> <div className="h-2 w-20 bg-white/10 rounded"></div>
                              </div>
                              <div className="flex items-center gap-3 text-white/90">
                                 <Activity size={14} className="text-brand-accent" /> <div className="h-2 w-24 bg-white/20 rounded"></div>
                              </div>
                              <div className="flex items-center gap-3 text-white/40">
                                 <Clock size={14} /> <div className="h-2 w-16 bg-white/10 rounded"></div>
                              </div>
                              <div className="mt-auto h-32 w-full rounded bg-white/5 border border-white/5 p-4">
                                 <div className="h-2 w-12 bg-white/10 rounded mb-2"></div>
                                 <div className="h-1 w-full bg-brand-accent/50 rounded-full"></div>
                              </div>
                           </div>

                           {/* Content */}
                           <div className="flex-1 p-8 bg-gradient-to-br from-[#0c1018] to-[#05080F]">
                              <div className="flex justify-between items-end mb-12">
                                 <div>
                                    <p className="text-xs font-mono text-slate-500 mb-2">RESUMO SEMANAL</p>
                                    <h3 className="text-2xl text-white font-light">Performance Geral</h3>
                                 </div>
                                 <div className="flex gap-2">
                                    <div className="px-3 py-1 bg-white/5 border border-white/5 rounded text-xs text-slate-400">Semana 12</div>
                                    <div className="px-3 py-1 bg-brand-accent/10 border border-brand-accent/20 rounded text-xs text-brand-accent">Exportar PDF</div>
                                 </div>
                              </div>

                              <div className="grid grid-cols-3 gap-6 mb-8">
                                 {[1, 2, 3].map(i => (
                                    <div key={i} className="h-24 rounded-lg bg-white/[0.02] border border-white/5 p-4 flex flex-col justify-between">
                                       <div className="flex justify-between items-start">
                                          <div className="h-2 w-12 bg-white/10 rounded"></div>
                                          <div className="text-green-400 text-[10px]">+12%</div>
                                       </div>
                                       <div className="h-6 w-20 bg-white/20 rounded"></div>
                                    </div>
                                 ))}
                              </div>

                              <div className="h-40 w-full rounded-lg bg-white/[0.02] border border-white/5 p-6 relative overflow-hidden">
                                 <div className="absolute inset-0 flex items-center justify-center opacity-10">
                                    <TrendingUp className="w-full h-full text-brand-accent p-10" />
                                 </div>
                                 <div className="relative z-10 flex gap-1 items-end h-full pb-4 px-4 justify-between">
                                    {[...Array(20)].map((_, i) => (
                                       <div key={i} className="w-full mx-[2px] bg-brand-accent" style={{ height: `${Math.random() * 80 + 20}%`, opacity: 0.2 + (i / 20) * 0.8 }}></div>
                                    ))}
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>

                     {/* Context Floating Tag - Aligned relative to wrapper */}
                     <div className="absolute bottom-10 -right-12 bg-[#0A0F1A] border border-white/10 p-4 rounded-lg shadow-xl z-30 hidden md:block">
                        <div className="flex items-center gap-3 mb-2">
                           <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                           <span className="text-[10px] font-mono text-slate-400 uppercase">Status do Sistema</span>
                        </div>
                        <div className="text-sm text-white font-medium">Cronograma: Em dia</div>
                     </div>

                  </div>
               </div>
            </FadeIn>
         </Section>

         {/* 5. PRINCIPLES LIST - Minimalist Text */}
         <Section className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16">
               <div>
                  <SectionHeading subtitle="Filosofia">
                     Princípios da<br />Alta Performance.
                  </SectionHeading>
                  <p className="text-slate-400 font-light leading-relaxed">
                     Não acreditamos em milagres. Acreditamos em engenharia reversa das provas, consistência mensurável e eliminação de ruído.
                  </p>
               </div>

               <div className="space-y-6">
                  {[
                     { title: "Essentialism", desc: "Menos conteúdo, maior profundidade no que cai." },
                     { title: "Data-Driven", desc: "Sentimentos mentem. Números não." },
                     { title: "Anti-Fragile", desc: "O sistema fica melhor quanto mais você usa." },
                     { title: "Long-Term", desc: "Construção de base sólida, não decoreba." }
                  ].map((item, i) => (
                     <FadeIn delay={i * 100} key={i}>
                        <div className="flex items-center justify-between py-4 border-b border-white/5 group hover:pl-4 transition-all duration-300">
                           <h3 className="text-lg font-light text-white group-hover:text-brand-accent transition-colors">
                              {item.title}
                           </h3>
                           <p className="text-xs text-slate-500 text-right max-w-[200px]">
                              {item.desc}
                           </p>
                        </div>
                     </FadeIn>
                  ))}
               </div>
            </div>
         </Section>

         {/* 6. AUDIENCE - High Contrast */}
         <Section className="py-0 border-t border-white/5">
            <div className="grid md:grid-cols-2 min-h-[500px]">
               {/* Left: Who is it for */}
               <div className="p-12 md:p-24 border-b md:border-b-0 md:border-r border-white/5 bg-white/[0.01]">
                  <h3 className="text-3xl font-medium text-white mb-10">Para quem busca</h3>
                  <ul className="space-y-6">
                     {[
                        "Aprovação em instituições Tier-1 (USP, Unifesp, Einstein).",
                        "Metodologia clara e validada.",
                        "Acompanhamento profissional."
                     ].map((item, i) => (
                        <li key={i} className="flex gap-4 text-slate-300 items-baseline">
                           <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 shrink-0"></span>
                           <span className="font-light leading-relaxed">{item}</span>
                        </li>
                     ))}
                  </ul>
               </div>

               {/* Right: Who is it NOT for */}
               <div className="p-12 md:p-24 bg-[#030508] relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-24 opacity-[0.02] pointer-events-none">
                     <X size={200} />
                  </div>
                  <h3 className="text-3xl font-medium text-white mb-10 opacity-80">Não atendemos</h3>
                  <ul className="space-y-6">
                     {[
                        "Quem procura 'hacks' ou atalhos sem esforço.",
                        "Colecionadores de material.",
                        "Quem não respeita processos."
                     ].map((item, i) => (
                        <li key={i} className="flex gap-4 text-slate-500 items-baseline">
                           <span className="w-1.5 h-1.5 bg-red-900 rounded-full mt-2 shrink-0"></span>
                           <span className="font-light leading-relaxed">{item}</span>
                        </li>
                     ))}
                  </ul>
               </div>
            </div>
         </Section>

         {/* 7. CTA FINAL - Minimalist */}
         <Section className="text-center py-40">
            <FadeIn>
               <div className="mb-10 flex justify-center">
                  <div className="w-px h-20 bg-gradient-to-b from-transparent via-brand-accent to-transparent"></div>
               </div>
               <h2 className="text-4xl md:text-6xl font-medium mb-12 text-white tracking-tight max-w-3xl mx-auto leading-[1.1]">
                  A decisão lógica para<br />
                  sua carreira médica.
               </h2>

               <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                  <Button className="min-w-[240px]" onClick={scrollToContact}>
                     Iniciar aplicação
                  </Button>
                  <div className="text-sm text-slate-500">
                     <span className="block mb-1">Dúvidas sobre o método?</span>
                     <button onClick={scrollToContact} className="text-white hover:text-brand-accent underline underline-offset-4 decoration-white/20 hover:decoration-brand-accent transition-all">
                        Falar com consultor
                     </button>
                  </div>
               </div>
            </FadeIn>
         </Section>

         {/* FOOTER - Technical */}
         <footer className="border-t border-white/5 py-16 bg-[#030508] text-center md:text-left">
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
               <div>
                  <p className="text-white font-bold tracking-widest text-[10px] uppercase mb-4">Mentoria Regisdência</p>
                  <p className="text-slate-600 text-xs max-w-xs leading-relaxed mb-4">
                     Sistema de preparação de alta performance para residência médica. Tecnologia proprietária e metodologia baseada em dados.
                  </p>
                  <p className="text-slate-600 text-xs">Curitiba, PR</p>
               </div>
            </div>
            <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 flex justify-between items-center text-[10px] text-slate-700 font-mono uppercase">
               <span>© 2026 Regisdência Inc.</span>
               <span>All Systems Operational</span>
            </div>
         </footer>

         {/* STICKY WHATSAPP - Discrete */}
         <button
            onClick={scrollToContact}
            className="fixed bottom-8 right-8 z-50 group flex items-center gap-3 bg-white text-black pl-4 pr-2 py-2 rounded-full shadow-2xl hover:bg-slate-200 transition-colors"
            aria-label="Contato WhatsApp"
         >
            <span className="text-xs font-bold tracking-wide">SUPORTE</span>
            <div className="bg-black text-white p-2 rounded-full">
               <MessageCircle className="w-4 h-4" />
            </div>
         </button>

      </div>
   );
}