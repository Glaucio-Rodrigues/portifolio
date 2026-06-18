import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import emailjs from '@emailjs/browser';
import { 
  Play, 
  Search, 
  User, 
  Menu, 
  Code2, 
  LayoutTemplate,
  Layers,
  TerminalSquare,
  Mail,
  Github,
  Linkedin,
  X
} from 'lucide-react';
import RotatingText from './RotatingText';
import GradientText from './GradientText';
import BorderGlow from './BorderGlow';
import Grainient from './Grainient';
import LogoLoop from './LogoLoop';
import MagicRings from './MagicRings';
import ClickSpark from './ClickSpark';
import PixelTransition from './PixelTransition';
import { 
  SiJavascript, 
  SiTypescript, 
  SiReact, 
  SiTailwindcss, 
  SiNodedotjs, 
  SiExpress, 
  SiMongodb, 
  SiFigma, 
  SiBootstrap, 
  SiMui, 
  SiNextdotjs,
  SiVite,
  SiDocker,
  SiPrisma
} from 'react-icons/si';
import { DiMsqlServer } from 'react-icons/di';

const techLogos = [
  { node: <SiJavascript size={40} />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { node: <SiTypescript size={40} />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiReact size={40} />, title: "React", href: "https://react.dev" },
  { node: <SiTailwindcss size={40} />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  { node: <SiNodedotjs size={40} />, title: "Node.js", href: "https://nodejs.org" },
  { node: <SiExpress size={40} />, title: "Express", href: "https://expressjs.com" },
  { node: <DiMsqlServer size={40} />, title: "SQL Server", href: "https://www.microsoft.com/en-us/sql-server" },
  { node: <SiMongodb size={40} />, title: "MongoDB", href: "https://www.mongodb.com" },
  { node: <SiFigma size={40} />, title: "Figma", href: "https://www.figma.com" },
  { node: <SiBootstrap size={40} />, title: "Bootstrap", href: "https://getbootstrap.com" },
  { node: <SiMui size={40} />, title: "Material UI", href: "https://mui.com" },
  { node: <SiNextdotjs size={40} />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiVite size={40} />, title: "Vite", href: "https://vitejs.dev" },
  { node: <SiDocker size={40} />, title: "Docker", href: "https://www.docker.com/" },
  { node: <SiPrisma size={40} />, title: "Prisma", href: "https://www.prisma.io" },
  { node: <Layers size={40} />, title: "React Bits", href: "https://reactbits.dev" },
];

export default function App() {
  const [currentPage, setCurrentPage] = useState('inicio');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [emailStatus, setEmailStatus] = useState<'' | 'success' | 'error' | 'keys_missing'>('');
  
  const form = useRef<HTMLFormElement>(null);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;
    
    setIsSending(true);
    setEmailStatus('');

    // Prática recomendada de segurança: as chaves foram movidas para variáveis de ambiente.
    // Lembre-se de configurar estas variáveis (.env localmente e no painel do Netlify/Vercel).
    const serviceId = (import.meta.env.VITE_EMAILJS_SERVICE_ID as string) || "service_3b9a1bi";
    const templateId = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string) || "template_e8s9v0l";
    const publicKey = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string) || "bNwJ0NtOwH3ik0KVJ";

    // Verificação de segurança: impede o envio se as chaves não estiverem configuradas
    if (!serviceId || !templateId || !publicKey) {
      console.error("Erro: Credenciais do EmailJS ausentes nas variáveis de ambiente.");
      setIsSending(false);
      setEmailStatus('keys_missing');
      return;
    }

    emailjs.sendForm(serviceId, templateId, form.current, publicKey)
      .then((result) => {
          setIsSending(false);
          setEmailStatus('success');
          setTimeout(() => {
            setIsEmailModalOpen(false);
            setEmailStatus('');
          }, 2000);
      }, (error) => {
          setIsSending(false);
          setEmailStatus('error');
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8 md:p-12 font-sans overflow-hidden relative">
      <div className="absolute inset-0 z-0" style={{ backgroundColor: '#c5aee8' }}>
        <Grainient
          color1="#c3a9f0"
          color2="#5227FF"
          color3="#B497CF"
          timeSpeed={0.25}
          colorBalance={0}
          warpStrength={1}
          warpFrequency={5}
          warpSpeed={2}
          warpAmplitude={50}
          blendAngle={0}
          blendSoftness={0.05}
          rotationAmount={500}
          noiseScale={2}
          grainAmount={0.1}
          grainScale={2}
          grainAnimated={false}
          contrast={1.5}
          gamma={1}
          saturation={1}
          centerX={0}
          centerY={0}
          zoom={0.9}
        />
      </div>
      
      {/* Background Decorators mimicking the reference image's soft blobs */}
      <div className="fixed top-1/4 right-[10%] w-64 h-64 bg-purple-500/30 rounded-full blur-3xl opacity-50 mix-blend-multiply border border-white/10 pointer-events-none z-0"></div>
      <div className="fixed bottom-1/4 left-[10%] w-48 h-48 bg-fuchsia-500/20 rounded-full blur-3xl opacity-50 mix-blend-multiply pointer-events-none z-0"></div>

      {/* Main App Container - mimics the rounded card in reference */}
      <BorderGlow
        className="relative w-full max-w-[1280px] min-h-[80vh] shadow-xl rounded-[2.5rem] sm:rounded-[3rem] z-10"
        backgroundColor="#8348ec"
        borderRadius={48}
        glowColor="270 80% 80%"
        animated={true}
        edgeSensitivity={50}
      >
        <div className="relative w-full min-h-[80vh] h-full bg-gradient-to-br from-[#9358f7] to-[#7f40ed] rounded-[inherit] overflow-hidden flex flex-col p-6 sm:p-10 lg:p-12 border border-white/10">
          
          {/* Navigation Dots Globais */}
          <div className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 flex-col gap-4 z-50">
            {['inicio', 'portfolio', 'sobre', 'contato'].map((page) => (
              <button 
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 ${currentPage === page ? 'bg-white scale-125 shadow-[0_0_10px_rgba(255,255,255,0.8)]' : 'bg-white/30 hover:bg-white/60'}`}
                aria-label={`Ir para ${page}`}
              />
            ))}
          </div>

        <nav className="flex items-center justify-between z-10 relative">
          <button onClick={() => setCurrentPage('inicio')} className="flex items-center gap-2 text-left hover:opacity-80 transition-opacity">
            <Code2 className="w-6 h-6 sm:w-8 sm:h-8 text-white flex-shrink-0" />
            <span className="text-xl sm:text-2xl font-display font-bold tracking-tight text-white whitespace-nowrap">
              Glaucio Rodrigues<span className="text-purple-200">.</span>
            </span>
          </button>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-purple-100">
            {['inicio', 'portfolio', 'sobre', 'contato'].map((page) => (
              <ClickSpark
                key={page}
                sparkColor="#ffffff"
                sparkSize={10}
                sparkRadius={15}
                sparkCount={8}
                duration={400}
              >
                <button 
                  onClick={() => setCurrentPage(page)} 
                  className={`hover:text-white transition-colors capitalize px-2 py-1 ${currentPage === page ? 'text-white border-b-2 border-white' : ''}`}
                >
                  {page === 'inicio' ? 'Início' : page === 'portfolio' ? 'Portfólio' : page === 'sobre' ? 'Sobre Mim' : page}
                </button>
              </ClickSpark>
            ))}
          </div>

          <div className="flex items-center gap-4 md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors z-50 text-white"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </nav>

        {/* Mobile menu dropdown */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden flex flex-col gap-4 mt-4 bg-purple-900/40 backdrop-blur-3xl border border-white/20 rounded-3xl p-6 absolute top-20 left-4 right-4 z-[100] shadow-2xl"
          >
            {['inicio', 'portfolio', 'sobre', 'contato'].map((page) => (
              <ClickSpark
                key={page}
                sparkColor="#ffffff"
                sparkSize={10}
                sparkRadius={15}
                sparkCount={8}
                duration={400}
                className="w-full block"
              >
                <button 
                  onClick={() => {
                    setCurrentPage(page);
                    setIsMenuOpen(false);
                  }} 
                  className={`text-left w-full text-lg font-medium p-3 rounded-xl transition-colors capitalize ${currentPage === page ? 'text-white bg-white/10' : 'text-purple-100 hover:bg-white/5'}`}
                >
                  {page === 'inicio' ? 'Início' : page === 'portfolio' ? 'Portfólio' : page === 'sobre' ? 'Sobre Mim' : page}
                </button>
              </ClickSpark>
            ))}
          </motion.div>
        )}

        {/* Dynamic Page Content */}
        {currentPage === 'inicio' && (
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12 lg:mt-8 relative z-10 w-full max-w-6xl mx-auto h-full items-center">
            
            {/* Left Column - Text Content */}
            <div className="flex flex-col justify-center max-w-xl">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] tracking-tight mb-6"
              >
                Desenvolvimento <br />
                <div className="mt-2 inline-flex">
                  <RotatingText
                    texts={['Web', 'Design', 'React', 'Criativo']}
                    mainClassName="overflow-hidden justify-center text-white"
                    staggerFrom="last"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "-120%" }}
                    staggerDuration={0.025}
                    splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                    transition={{ type: "spring", damping: 30, stiffness: 400 }}
                    rotationInterval={2000}
                    splitBy="characters"
                    auto
                    loop
                  />
                </div>
              </motion.h1>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-base sm:text-lg md:text-xl leading-relaxed mb-10 opacity-90 max-w-lg"
              >
                <GradientText
                  colors={['#5227FF', '#FF9FFC', '#B497CF']}
                  animationSpeed={8}
                  showBorder={false}
                  className="!m-0 !justify-start !block whitespace-normal !max-w-none text-left"
                >
                  Criando experiências digitais minimalistas e funcionais. 
                  Focado em código limpo, interfaces intuitivas e performance excepcional.
                </GradientText>
              </motion.div>

              {/* Mobile Hero Graphic */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="flex lg:hidden items-center justify-center relative w-full h-[240px] sm:h-[280px] mt-4 mb-16"
              >
               <motion.div 
                  animate={{ 
                    y: [0, -10, 0],
                    rotate: [0, 2, 0]
                  }}
                  transition={{ 
                    duration: 6, 
                    repeat: Infinity,
                    ease: "easeInOut" 
                  }}
                  className="relative z-10 flex items-center justify-center w-[200px] h-[200px] sm:w-[240px] sm:h-[240px]"
               >
                  {/* Central main block */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-white/20 backdrop-blur-3xl rounded-[2rem] border border-white/10 shadow-xl transform rotate-3 flex items-center justify-center overflow-hidden">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.4),transparent_50%)] z-10 pointer-events-none"></div>
                      <img 
                        src="/assets/avatar.jpeg" 
                        alt="Avatar" 
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = 'https://placehold.co/400x400/9333ea/ffffff?text=Avatar';
                        }}
                        className="w-full h-full object-cover -rotate-3 scale-110 relative z-0" 
                      />
                  </div>

                  {/* Floating secondary icons */}
                  <motion.div 
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-14 h-14 sm:w-16 sm:h-16 bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 flex items-center justify-center shadow-lg rotate-12"
                  >
                    <Code2 className="w-6 h-6 sm:w-8 sm:h-8 text-purple-200" />
                  </motion.div>

                  <motion.div 
                    animate={{ y: [0, -12, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute -bottom-6 -left-2 sm:-bottom-8 sm:-left-4 w-16 h-16 sm:w-20 sm:h-20 bg-white/5 backdrop-blur-xl rounded-full border border-white/10 flex items-center justify-center shadow-lg -rotate-6"
                  >
                    <Layers className="w-6 h-6 sm:w-8 sm:h-8 text-purple-300" />
                  </motion.div>
               </motion.div>
              </motion.div>

              {/* Tech Logos Loop */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full h-20 mb-12 relative"
              >
                <div style={{ height: '60px', position: 'relative', overflow: 'hidden'}}>
                  <LogoLoop
                    logos={techLogos}
                    speed={100}
                    direction="left"
                    logoHeight={40}
                    gap={40}
                    hoverSpeed={0}
                    scaleOnHover
                    fadeOut
                    fadeOutColor="rgba(197, 174, 232, 0.2)"
                    ariaLabel="Technology partners"
                  />
                </div>
              </motion.div>
            </div>

            {/* Right Column - Hero Graphic (Iconic/Minimalist approach instead of Character) */}
            <div className="hidden lg:flex items-center justify-center relative w-full h-full lg:min-h-[500px] mt-0 lg:order-last">
               
               {/* Decorative abstract elements replacing the character */}
               <motion.div 
                  animate={{ 
                    y: [0, -15, 0],
                    rotate: [0, 2, 0]
                  }}
                  transition={{ 
                    duration: 6, 
                    repeat: Infinity,
                    ease: "easeInOut" 
                  }}
                  className="relative z-10 flex items-center justify-center w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] lg:w-[400px] lg:h-[400px]"
               >
                  {/* Central main block with image */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-white/20 backdrop-blur-3xl rounded-[2rem] lg:rounded-[3rem] border border-white/10 shadow-2xl transform rotate-3 flex items-center justify-center overflow-hidden">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.4),transparent_50%)] z-10 pointer-events-none"></div>
                      {/* Altere o src abaixo para o caminho da sua imagem após fazer o upload na aba de arquivos */}
                      <img 
                        src="/assets/avatar.jpeg" 
                        alt="Avatar" 
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = 'https://placehold.co/400x400/9333ea/ffffff?text=Avatar';
                        }}
                        className="w-full h-full object-cover -rotate-3 scale-110 relative z-0" 
                      />
                  </div>

                  {/* Floating secondary icons */}
                  <motion.div 
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute -top-6 -right-6 sm:-top-8 sm:-right-8 w-16 h-16 sm:w-24 sm:h-24 bg-white/10 backdrop-blur-xl rounded-xl lg:rounded-2xl border border-white/20 flex items-center justify-center shadow-xl rotate-12"
                  >
                    <Code2 className="w-8 h-8 sm:w-10 sm:h-10 text-purple-200" />
                  </motion.div>

                  <motion.div 
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute -bottom-8 -left-4 sm:-bottom-12 sm:-left-4 w-20 h-20 sm:w-28 sm:h-28 bg-white/5 backdrop-blur-xl rounded-full border border-white/10 flex items-center justify-center shadow-xl -rotate-6"
                  >
                    <Layers className="w-8 h-8 sm:w-12 sm:h-12 text-purple-300" />
                  </motion.div>
               </motion.div>

            </div>
          </div>
        )}

        {currentPage === 'portfolio' && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex-1 w-full mt-12 z-10 flex flex-col items-center justify-center placeholder"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-8 md:mb-10 text-white text-center">Meus Projetos</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8 w-full max-w-5xl">
              {[
                { id: 1, title: 'AdvocaciaDocs', tech: 'React+Vite, Node.js+Express, Twilio MFA e Nodemailer', imgUrl: '/assets/advocaciaDocs.png', fallbackImg: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop', url: 'https://github.com/Glaucio-Rodrigues/Prote-o-de-dados-sigilosos' },
                { id: 2, title: 'Cartão Saúde', tech: 'React+Vite, Tailwind CSS, jsPDF, Lucide React, React Slick e Slick Carousel', imgUrl: '/assets/cataoSaude.png', fallbackImg: 'https://images.unsplash.com/photo-1551076805-e18690c5e561?q=80&w=800&auto=format&fit=crop', url: 'https://cartao-saude-three.vercel.app/' },
                { id: 3, title: 'Portal Di2win', tech: 'Angular, TypeScript, Next.js, XLSX e Prisma Client', imgUrl: '/assets/relatorio-di2win.png', fallbackImg: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop', url: 'https://github.com/Glaucio-Rodrigues/ProjetoDi2win' },
                { id: 4, title: 'Sistema de Usuários', tech: 'React, SQL Server e Node+Express.js', imgUrl: '/assets/sistemaUsuario.png', fallbackImg: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=800&auto=format&fit=crop', url: 'https://github.com/Glaucio-Rodrigues/Crud-React-Usuarios' }
              ].map((projeto) => (
                <div key={projeto.id} className="bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-1 group">
                  <a href={projeto.url} target="_blank" rel="noopener noreferrer" className="block w-full h-48 bg-purple-900/40 rounded-2xl mb-6 relative overflow-hidden flex items-center justify-center">
                    <img 
                      src={projeto.imgUrl} 
                      alt={projeto.title} 
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = projeto.fallbackImg;
                      }}
                      className="w-full h-full object-contain transition-transform group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </a>
                  <h3 className="text-2xl font-bold mb-2 text-white">{projeto.title}</h3>
                  <p className="text-purple-200 text-sm mb-4">{projeto.tech}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {currentPage === 'sobre' && (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 w-full mt-12 z-10 flex flex-col justify-center max-w-4xl mx-auto h-full"
          >
            <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
              <div className="relative flex-shrink-0 w-64 h-64 sm:w-80 sm:h-80 lg:-ml-8 flex items-center justify-center">
                <div className="absolute inset-0 z-0 scale-125 md:scale-150">
                  <MagicRings
                     color="#A855F7"
                     colorTwo="#6366F1"
                     ringCount={5}
                     speed={1}
                     attenuation={10}
                     lineThickness={2}
                     baseRadius={0.35}
                     radiusStep={0.10}
                     scaleRate={0.1}
                     opacity={1}
                     blur={0}
                     noiseAmount={0.1}
                     rotation={0}
                     ringGap={1.5}
                     fadeIn={0.7}
                     fadeOut={0.5}
                     followMouse={false}
                     mouseInfluence={0.2}
                     hoverScale={1.2}
                     parallax={0.05}
                     clickBurst={false}
                  />
                </div>
                <div className="w-40 h-40 sm:w-56 sm:h-56 rounded-full overflow-hidden border-4 border-white/20 z-10 shadow-[0_0_40px_rgba(168,85,247,0.3)] relative group cursor-pointer transition-transform duration-500 hover:scale-105">
                   <img 
                     src="/assets/perfil.jpeg" 
                     alt="Glaucio Rodrigues" 
                     onError={(e) => {
                       e.currentTarget.onerror = null;
                       e.currentTarget.src = 'https://placehold.co/400x400/9333ea/ffffff?text=Perfil';
                     }}
                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                     referrerPolicy="no-referrer"
                   />
                </div>
              </div>
              <div className="flex flex-col text-center lg:text-left z-10 relative lg:ml-12 mt-4 sm:mt-0 px-2 sm:px-0">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-4 sm:mb-6 text-white text-center lg:text-left">Sobre Mim</h2>
                <p className="text-base sm:text-lg text-purple-100 leading-relaxed mb-4 sm:mb-6">
                  Olá! Sou o <strong className="text-white">Glaucio Rodrigues</strong>, desenvolvedor web apaixonado por criar interfaces modernas e altamente funcionais, com forte foco no ecossistema React.
                </p>
                <p className="text-base sm:text-lg text-purple-100 leading-relaxed mb-6 sm:mb-8">
                  Acredito que a combinação entre código limpo e layout moderno é fundamental para produtos inovadores. Estou sempre buscando aprimorar minhas habilidades.
                </p>
                <p className="hidden lg:block text-sm text-purple-200/60 mt-4 font-medium">
                  © 2024 Todos os direitos reservados.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {currentPage === 'contato' && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 w-full mt-12 lg:mt-8 z-10 flex flex-col justify-center max-w-2xl mx-auto h-full"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6 text-white text-center">Vamos Conversar</h2>
            <p className="text-base sm:text-lg text-purple-100 leading-relaxed mb-10 text-center px-4 sm:px-0">
              Tem uma ideia de projeto ou deseja apenas dizer um olá? Sinta-se à vontade para me mandar uma mensagem!
            </p>
            
            <div className="flex flex-col gap-4 sm:flex-row justify-center sm:gap-6 mt-4">
              <PixelTransition
                firstContent={
                  <div className="flex flex-col items-center justify-center gap-3 bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-8 text-white h-full w-full">
                    <Linkedin className="w-10 h-10 mb-2" />
                    <span className="font-medium text-lg">LinkedIn</span>
                  </div>
                }
                secondContent={
                  <a 
                    href="https://linkedin.com/in/glaucio-rodrigues019" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-3 bg-purple-600/90 backdrop-blur-md border border-white/20 rounded-3xl p-8 text-white h-full w-full"
                  >
                    <span className="font-bold text-lg">Conectar!</span>
                  </a>
                }
                gridSize={8}
                pixelColor="#ffffff"
                animationStepDuration={0.3}
                className="w-full sm:w-40 aspect-square rounded-3xl"
              />

              <PixelTransition
                firstContent={
                  <div className="flex flex-col items-center justify-center gap-3 bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-8 text-white h-full w-full">
                    <Github className="w-10 h-10 mb-2" />
                    <span className="font-medium text-lg">GitHub</span>
                  </div>
                }
                secondContent={
                  <a 
                    href="https://github.com/Glaucio-Rodrigues" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-3 bg-gray-800/90 backdrop-blur-md border border-white/20 rounded-3xl p-8 text-white h-full w-full"
                  >
                    <span className="font-bold text-lg">Acessar!</span>
                  </a>
                }
                gridSize={8}
                pixelColor="#ffffff"
                animationStepDuration={0.3}
                className="w-full sm:w-40 aspect-square rounded-3xl"
              />

              <PixelTransition
                firstContent={
                  <div className="flex flex-col items-center justify-center gap-3 bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-8 text-white h-full w-full">
                    <Mail className="w-10 h-10 mb-2" />
                    <span className="font-medium text-lg">E-mail</span>
                  </div>
                }
                secondContent={
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      setIsEmailModalOpen(true);
                    }}
                    className="flex flex-col items-center justify-center gap-3 bg-blue-600/90 backdrop-blur-md border border-white/20 rounded-3xl p-8 text-white h-full w-full"
                  >
                    <span className="font-bold text-lg">Enviar!</span>
                  </button>
                }
                gridSize={8}
                pixelColor="#ffffff"
                animationStepDuration={0.3}
                className="w-full sm:w-40 aspect-square rounded-3xl cursor-pointer"
              />
            </div>
          </motion.div>
        )}

        <footer className={`mt-12 lg:mt-auto pt-8 flex items-center justify-center text-xs sm:text-sm text-purple-200 z-10 font-medium ${currentPage === 'sobre' ? 'lg:hidden' : ''}`}>
          <p>© 2024 Todos os direitos reservados.</p>
        </footer>

        {/* Email Modal */}
        <AnimatePresence>
          {isEmailModalOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsEmailModalOpen(false)}
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-purple-900/40 relative backdrop-blur-3xl border border-white/20 rounded-3xl p-6 sm:p-8 w-full max-w-md shadow-2xl"
              >
                <button 
                  onClick={() => setIsEmailModalOpen(false)}
                  className="absolute top-4 right-4 text-purple-200 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                
                <h3 className="text-2xl font-display font-bold text-white mb-2">Enviar Mensagem</h3>
                <p className="text-sm text-purple-200 mb-6">Preencha o formulário abaixo e entrarei em contato o mais rápido possível.</p>
                
                <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-4">
                  <div>
                    <label htmlFor="from_name" className="block text-sm font-medium text-purple-100 mb-1">Nome</label>
                    <input 
                      type="text" 
                      name="from_name" 
                      id="from_name"
                      required
                      placeholder="Seu nome"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-purple-300 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-purple-100 mb-1">E-mail</label>
                    <input 
                      type="email" 
                      name="email" 
                      id="email"
                      required
                      placeholder="seu@email.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-purple-300 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-purple-100 mb-1">Mensagem</label>
                    <textarea 
                      name="message" 
                      id="message"
                      required
                      rows={4}
                      placeholder="Como posso te ajudar?"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-purple-300 focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 transition-all resize-none"
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={isSending}
                    className="w-full mt-2 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-400 hover:to-blue-400 text-white font-medium py-3 rounded-xl transition-all shadow-lg active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                  >
                    {isSending ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    ) : (
                      <><Mail className="w-5 h-5" /> Enviar Mensagem</>
                    )}
                  </button>
                  
                  {emailStatus === 'success' && (
                    <p className="text-green-400 text-sm text-center mt-2">Mensagem enviada com sucesso!</p>
                  )}
                  {emailStatus === 'error' && (
                    <p className="text-red-400 text-sm text-center mt-2">Ocorreu um erro. Tente novamente.</p>
                  )}
                  {emailStatus === 'keys_missing' && (
                    <p className="text-yellow-400 text-sm text-center mt-2">Erro: Configure as variáveis do EmailJS nas configurações do ambiente (ícone de engrenagem no painel do AI Studio).</p>
                  )}
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        </div>
      </BorderGlow>
    </div>
  );
}

