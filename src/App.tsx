/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  FlaskConical, 
  Shield, 
  Flame, 
  Waves, 
  Wind, 
  Mountain, 
  Scroll, 
  Mail, 
  Linkedin, 
  Github,
  ChevronDown,
  GraduationCap
} from 'lucide-react';

const Sigil = () => {
  const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 });

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX - window.innerWidth / 2) / 25;
      const y = (clientY - window.innerHeight / 2) / 25;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div 
      initial={{ scale: 0, rotate: -180, opacity: 0 }}
      animate={{ 
        scale: 1, 
        rotate: 0, 
        opacity: 1,
        x: mousePos.x,
        y: mousePos.y
      }}
      transition={{ 
        duration: 2, 
        ease: [0.22, 1, 0.36, 1],
        delay: 0.5,
        x: { type: "spring", stiffness: 50, damping: 20 },
        y: { type: "spring", stiffness: 50, damping: 20 }
      }}
      className="relative w-32 h-32 mx-auto mb-8 sigil-float"
    >
      <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 128 128">
        <motion.circle
          cx="64"
          cy="64"
          r="60"
          fill="transparent"
          stroke="#c5a059"
          strokeWidth="4"
          strokeDasharray="377"
          initial={{ strokeDashoffset: 377, opacity: 0 }}
          animate={{ strokeDashoffset: 0, opacity: 0.2 }}
          transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
        />
        <motion.circle
          cx="64"
          cy="64"
          r="54"
          fill="transparent"
          stroke="#c5a059"
          strokeWidth="2"
          strokeDasharray="340"
          initial={{ strokeDashoffset: 340, opacity: 0 }}
          animate={{ strokeDashoffset: 0, opacity: 0.4 }}
          transition={{ duration: 2, delay: 0.8, ease: "easeInOut" }}
        />
      </svg>
      <div className="flex items-center justify-center h-full relative z-10">
        <FlaskConical className="w-16 h-16 text-gold" strokeWidth={1} />
      </div>
    </motion.div>
  );
};

const OrnateFrame = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`relative p-1 got-border ${className}`}>
    {/* Decorative Corners */}
    <div className="absolute -top-3 -left-3 w-10 h-10 z-20 pointer-events-none">
      <svg viewBox="0 0 40 40" className="w-full h-full text-gold fill-current">
        <path d="M0 0 L40 0 L40 4 L4 4 L4 40 L0 40 Z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    </div>
    <div className="absolute -top-3 -right-3 w-10 h-10 z-20 pointer-events-none rotate-90">
      <svg viewBox="0 0 40 40" className="w-full h-full text-gold fill-current">
        <path d="M0 0 L40 0 L40 4 L4 4 L4 40 L0 40 Z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    </div>
    <div className="absolute -bottom-3 -left-3 w-10 h-10 z-20 pointer-events-none -rotate-90">
      <svg viewBox="0 0 40 40" className="w-full h-full text-gold fill-current">
        <path d="M0 0 L40 0 L40 4 L4 4 L4 40 L0 40 Z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    </div>
    <div className="absolute -bottom-3 -right-3 w-10 h-10 z-20 pointer-events-none rotate-180">
      <svg viewBox="0 0 40 40" className="w-full h-full text-gold fill-current">
        <path d="M0 0 L40 0 L40 4 L4 4 L4 40 L0 40 Z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    </div>
    <div className="relative overflow-hidden h-full w-full bg-night/20 p-2">
      <div className="relative overflow-hidden h-full w-full border border-gold/10">
        {children}
      </div>
    </div>
  </div>
);

const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="text-center mb-16 overflow-hidden">
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.h2 
        initial={{ letterSpacing: "0.5em" }}
        whileInView={{ letterSpacing: "0.2em" }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="text-3xl md:text-5xl text-gold mb-4 text-glow-gold"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p 
          initial={{ opacity: 0, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-gold/60 italic font-serif text-lg"
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: "6rem" }}
        transition={{ duration: 1, delay: 0.5 }}
        className="h-px bg-gold/30 mx-auto mt-6" 
      />
    </motion.div>
  </div>
);

const SkillCard = ({ icon: Icon, title, description, index }: { icon: any; title: string; description: string; index: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 40, scale: 0.95, filter: "blur(8px)" }}
    whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
    viewport={{ once: false, amount: 0.2 }}
    transition={{ 
      duration: 1.2, 
      delay: index * 0.15, 
      ease: [0.22, 1, 0.36, 1] 
    }}
    whileHover={{ 
      y: -10, 
      scale: 1.03,
      transition: { duration: 0.4, ease: "easeOut" } 
    }}
    className="got-border p-8 parchment-bg group transition-all duration-500 hover:border-gold/60 transform-gpu"
  >
    <div className="mb-6">
      <Icon className="w-10 h-10 text-gold group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500" strokeWidth={1} />
    </div>
    <h3 className="text-xl text-gold mb-4 group-hover:text-glow-gold transition-all">{title}</h3>
    <p className="text-parchment/70 leading-relaxed font-serif group-hover:text-parchment transition-colors">{description}</p>
  </motion.div>
);

const ProjectCard = ({ title, role, description, image, index }: { title: string; role: string; description: string; image: string; index: number }) => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <motion.div 
      initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="grid md:grid-cols-2 gap-12 items-center mb-32 last:mb-0"
    >
      <div className={`${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
        <OrnateFrame className="aspect-video relative group">
          <motion.div style={{ y }} className="w-full h-[120%] absolute top-[-10%]">
            <img 
              src={image} 
              alt={title} 
              className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 brightness-75 group-hover:brightness-100"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="absolute inset-0 bg-night/40 group-hover:bg-transparent transition-colors duration-700" />
        </OrnateFrame>
      </div>
      <div className={`space-y-6 ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <h3 className="text-3xl text-gold mb-2">{title}</h3>
          <p className="text-gold/60 italic font-serif tracking-wider mb-6">{role}</p>
          <p className="text-parchment/80 leading-relaxed text-lg font-serif">
            {description}
          </p>
          <motion.button 
            whileHover={{ x: 10 }}
            className="mt-8 flex items-center gap-2 text-gold/60 hover:text-gold transition-colors font-display text-sm tracking-widest"
          >
            Explore Project <Scroll className="w-4 h-4" />
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};

const Navbar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <>
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center bg-night/95 backdrop-blur-xl border-b border-gold/20 shadow-2xl"
      >
        <div 
          className="flex items-center gap-4 group cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="relative">
            <div className="absolute inset-0 border border-gold/40 rounded-full animate-spin-slow group-hover:border-gold transition-colors" />
            <div className="p-2">
              <FlaskConical className="w-6 h-6 text-gold group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500" strokeWidth={1.5} />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-gold font-display tracking-[0.15em] text-sm md:text-lg font-bold leading-none group-hover:text-glow-gold transition-all">
              Zulfikar Aulia Rahman
            </span>
            <span className="text-gold/50 font-serif italic text-[10px] md:text-xs tracking-wider">
              Chemical Engineering
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-3 md:gap-6">
          <div className="hidden lg:flex gap-6 items-center mr-4">
            {['About', 'Academic', 'Skills', 'Projects'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                whileHover={{ y: -2, color: '#c5a059' }}
                className="text-gold/40 font-display text-[10px] md:text-xs tracking-[0.2em] uppercase transition-colors"
              >
                {item}
              </motion.a>
            ))}
          </div>
          
          <div className="flex gap-3 md:gap-4">
            <motion.a 
              href="#contact"
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "rgba(197, 160, 89, 0.15)",
                boxShadow: "0 0 30px rgba(197, 160, 89, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              className="got-border px-4 md:px-6 py-2 text-[10px] md:text-xs text-gold font-display tracking-[0.2em] transition-all duration-300 uppercase relative overflow-hidden group"
            >
              <span className="relative z-10">Contact</span>
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/10 to-transparent -translate-x-full group-hover:animate-shimmer"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.8 }}
              />
            </motion.a>
          </div>
        </div>
      </motion.nav>
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gold z-[60] origin-left"
        style={{ scaleX }}
      />
    </>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const [cursorPos, setCursorPos] = React.useState({ x: 0, y: 0 });

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen selection:bg-gold/30 cursor-none">
      <Navbar />
      
      {/* Custom Cursor Glow */}
      <motion.div 
        className="fixed w-64 h-64 bg-gold/5 rounded-full blur-[100px] pointer-events-none z-[9999]"
        animate={{ 
          x: cursorPos.x - 128, 
          y: cursorPos.y - 128 
        }}
        transition={{ type: "spring", stiffness: 100, damping: 30, mass: 0.5 }}
      />
      <motion.div 
        className="fixed w-4 h-4 border border-gold/50 rounded-full pointer-events-none z-[9999]"
        animate={{ 
          x: cursorPos.x - 8, 
          y: cursorPos.y - 8 
        }}
        transition={{ type: "spring", stiffness: 250, damping: 20, mass: 0.1 }}
      />
      
      {/* Initial Entrance Curtain - Split Reveal */}
      <motion.div 
        initial={{ x: 0 }}
        animate={{ x: "-100%" }}
        transition={{ duration: 1.5, delay: 0.5, ease: [0.77, 0, 0.175, 1] }}
        className="fixed inset-y-0 left-0 w-1/2 z-[100] bg-night border-r border-gold/10 pointer-events-none"
      />
      <motion.div 
        initial={{ x: 0 }}
        animate={{ x: "100%" }}
        transition={{ duration: 1.5, delay: 0.5, ease: [0.77, 0, 0.175, 1] }}
        className="fixed inset-y-0 right-0 w-1/2 z-[100] bg-night border-l border-gold/10 pointer-events-none"
      />

      {/* Cinematic Background Overlay */}
      <motion.div 
        initial={{ scale: 1.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        style={{ scale: bgScale }}
        className="fixed inset-0 pointer-events-none z-0"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(197,160,89,0.08),transparent_70%)]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20" />
        
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 100 + "%", 
              y: Math.random() * 100 + "%", 
              opacity: 0,
              scale: Math.random() * 0.5 + 0.5
            }}
            animate={{ 
              y: [null, "-20%", "120%"],
              opacity: [0, 0.3, 0],
              x: [null, (Math.random() - 0.5) * 20 + "%"]
            }}
            transition={{ 
              duration: Math.random() * 10 + 10, 
              repeat: Infinity, 
              ease: "linear",
              delay: Math.random() * 5
            }}
            className="absolute w-1 h-1 bg-gold rounded-full blur-[1px]"
          />
        ))}
      </motion.div>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
          style={{ opacity, scale }} 
          className="z-10"
        >
          <Sigil />
          
          <div className="overflow-hidden mb-4">
            <motion.h1 
              className="text-4xl md:text-7xl font-black text-glow-gold uppercase tracking-[0.2em] flex flex-wrap justify-center"
            >
              {"Zulfikar Aulia Rahman".split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%", opacity: 0, rotateX: -90 }}
                  animate={{ 
                    y: 0, 
                    opacity: 1, 
                    rotateX: 0,
                    x: [0, -2, 2, -1, 1, 0],
                    textShadow: [
                      "0 0 0px rgba(197, 160, 89, 0)",
                      "0 0 20px rgba(197, 160, 89, 0.8)",
                      "0 0 0px rgba(197, 160, 89, 0)"
                    ]
                  }}
                  transition={{ 
                    y: { duration: 1, delay: 0.8 + (index * 0.05), ease: [0.22, 1, 0.36, 1] },
                    opacity: { duration: 1, delay: 0.8 + (index * 0.05) },
                    rotateX: { duration: 1, delay: 0.8 + (index * 0.05) },
                    x: { duration: 0.5, delay: 1.5 + (index * 0.05), repeat: 1 },
                    textShadow: { duration: 2, delay: 2 + (index * 0.1), repeat: Infinity, repeatDelay: 5 }
                  }}
                  className="inline-block"
                  style={{ whiteSpace: char === " " ? "pre" : "normal" }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.h1>
          </div>

          <div className="overflow-hidden mb-12">
            <motion.p 
              className="text-xl md:text-2xl text-gold/60 italic font-serif flex flex-wrap justify-center gap-x-2"
            >
              {"Chemical Engineering Graduate • Process Optimization • Safety Specialist".split(" ").map((word, index) => (
                <motion.span
                  key={index}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ 
                    delay: 1.5 + (index * 0.1), 
                    duration: 1, 
                    ease: [0.22, 1, 0.36, 1] 
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </motion.p>
          </div>
          
          <motion.div 
            className="flex gap-8 justify-center"
          >
            {[
              { href: "#about", icon: Scroll },
              { href: "https://linkedin.com", icon: Linkedin, target: "_blank" },
              { href: "mailto:zulfikar@example.com", icon: Mail }
            ].map((item, index) => (
              <motion.a 
                key={index}
                href={item.href}
                target={item.target}
                initial={{ opacity: 0, y: 20, scale: 0.5 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  delay: 2.2 + (index * 0.1), 
                  duration: 0.8, 
                  ease: "backOut" 
                }}
                whileHover={{ scale: 1.3, rotate: index % 2 === 0 ? 10 : -10, color: '#c5a059' }}
                className="text-gold/40 transition-colors"
              >
                <item.icon className="w-6 h-6" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 text-gold/30"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-32 px-4 max-w-5xl mx-auto">
        <SectionHeading title="The Engineer's Path" subtitle="A journey through the fires of engineering" />
        <div className="grid md:grid-cols-3 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-2 space-y-6 text-lg leading-relaxed font-serif text-parchment/80"
          >
            <p>
              I am a <span className="text-gold">Chemical Engineering graduate</span> with a strong foundation in process design, thermodynamics, and industrial safety. I am passionate about applying engineering principles to solve complex problems and improve efficiency in chemical processes.
            </p>
            <p>
              My academic background has equipped me with technical expertise in <span className="text-gold italic">Thermodynamics</span>, <span className="text-gold italic">Mass Transfer</span>, and <span className="text-gold italic">Reaction Kinetics</span>. I am dedicated to continuous learning and professional growth within the chemical and energy industries.
            </p>
            <p>
              I stand ready to contribute to technical projects, bringing a focus on precision, safety, and innovative problem-solving to every challenge I undertake.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50, rotateY: 20 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-1 perspective-1000"
          >
            <OrnateFrame className="aspect-[3/4] group">
              <img 
                src="https://www.spherion.com/s3fs-media/sph/public/styles/blog_article/public/2022-09/Chemical_engineer_workers_in_work_clothes_in_a_refinery_with_pipes_and_machinery_1600_x_1068_px.jpg?itok=7gp2Ap1f" 
                alt="Chemical Engineering" 
                className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </OrnateFrame>
          </motion.div>
        </div>
      </section>

      {/* Academic Section */}
      <section id="academic" className="relative py-32 px-4 max-w-5xl mx-auto">
        <SectionHeading title="Academic Background" subtitle="Education and professional qualifications" />
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <div className="got-border p-8 parchment-bg relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Scroll className="w-24 h-24 text-gold" />
               </div>
               <h3 className="text-2xl text-gold mb-2">Institut Teknologi Bandung</h3>
               <p className="text-gold/60 italic mb-6 uppercase tracking-widest text-sm">Bachelor of Chemical Engineering</p>
               <div className="space-y-4 text-parchment/80 font-serif leading-relaxed text-lg">
                  <p>Graduated from one of the most prestigious technical institutions in Indonesia, specializing in the transformation of raw materials into valuable industrial products.</p>
                  <p>Focused on the core principles of <span className="text-gold">Process Engineering</span>, <span className="text-gold">Plant Design</span>, and <span className="text-gold">Industrial Optimization</span> during my academic tenure at ITB.</p>
               </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 1 }}
            className="flex justify-center"
          >
            <OrnateFrame className="w-full max-w-sm aspect-[4/5] group">
               <img 
                 src="https://itb.ac.id/files/dokumentasi/1614323185-DSC_8353.JPG" 
                 alt="ITB Campus" 
                 className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                 referrerPolicy="no-referrer"
               />
            </OrnateFrame>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative py-32 px-4 bg-night/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Mastery of the Arts" subtitle="The tools of my trade" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <SkillCard 
              index={0}
              icon={Flame} 
              title="Thermodynamics" 
              description="Analysis of energy systems, phase equilibria, and chemical potential in industrial processes." 
            />
            <SkillCard 
              index={1}
              icon={Waves} 
              title="Fluid Mechanics" 
              description="Design and optimization of piping systems, pump selection, and fluid flow behavior analysis." 
            />
            <SkillCard 
              index={2}
              icon={FlaskConical} 
              title="Reaction Engineering" 
              description="Kinetics analysis, reactor design, and optimization of chemical conversion processes." 
            />
            <SkillCard 
              index={3}
              icon={Shield} 
              title="Process Safety" 
              description="Implementation of HAZOP, risk assessment, and safety protocols in chemical plant operations." 
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-32 px-4 max-w-6xl mx-auto">
        <SectionHeading title="The Great Chronicles" subtitle="Notable works and achievements" />
        <ProjectCard 
          index={0}
          title="Distillation Column Optimization"
          role="Process Engineering Project"
          description="Optimized a multi-component distillation column by adjusting reflux ratios and tray efficiencies, resulting in a 20% reduction in energy consumption while maintaining high product purity standards."
          image="https://savree-storage.s3.amazonaws.com/Articles/optimised/Refinery%20Distillation%20Columns.png"
        />
        <ProjectCard 
          index={1}
          title="Catalytic Conversion Research"
          role="Chemical Research Assistant"
          description="Conducted research on catalytic conversion processes for waste gas utilization, focusing on reaction kinetics and reactor stability under high-pressure conditions."
          image="https://scontent-sin11-1.xx.fbcdn.net/v/t1.15752-9/642756364_1610999166847864_4946177340835280431_n.png?_nc_cat=105&ccb=1-7&_nc_sid=0024fc&_nc_ohc=XuYC7GvD1PwQ7kNvwGuHeCX&_nc_oc=Adm-KY5wrAwO9gz51nRSXpaB_qQc2FF66JLHpLthgZCl-OvrOtrNhV9Wk5qHJx3w-CpkuXDCrEETisaCdumjiNUT&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=scontent-sin11-1.xx&_nc_ss=8&oh=03_Q7cD4wEoiO3FQUn5oyJ30C-LPbmOlqlOT97ZoiFNLr32EZMJ6g&oe=69CB2D77"
        />
        <ProjectCard 
          index={2}
          title="Industrial Plant HAZOP Study"
          role="HSE Engineering Intern"
          description="Led a comprehensive HAZOP study for a chemical processing unit, identifying potential hazards and implementing mitigation strategies to ensure operational safety and compliance."
          image="https://media.licdn.com/dms/image/v2/C5112AQHI68nu6vVmdg/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1540632718569?e=2147483647&t=JboUpKwk1Gcm88MC1ZEVvDi_l1m50Y0L8VjLUecNVcw&v=beta"
        />
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative py-32 px-4 text-center parchment-bg border-t border-gold/20 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mx-auto"
        >
          <SectionHeading title="Send a Raven" subtitle="Let us forge a new alliance" />
          <p className="text-xl font-serif text-parchment/70 mb-12">
            I am currently looking for opportunities to contribute to the chemical industry. Feel free to reach out for collaborations or professional inquiries.
          </p>
          
          <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
            <motion.a 
              href="mailto:zulfikar@example.com"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(197, 160, 89, 0.4)" }}
              className="got-border px-12 py-4 bg-gold text-night font-display tracking-widest hover:bg-gold/80 transition-all flex items-center gap-3"
            >
              <Mail className="w-5 h-5" /> Send Message
            </motion.a>
            <div className="flex gap-6">
              {[
                { href: "https://linkedin.com", icon: Linkedin },
                { href: "https://github.com", icon: Github }
              ].map((item, index) => (
                <motion.a 
                  key={index}
                  href={item.href} 
                  target="_blank"
                  whileHover={{ y: -5, scale: 1.1, color: '#c5a059' }}
                  className="p-4 got-border text-gold transition-all"
                >
                  <item.icon className="w-6 h-6" />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 1 }}
        className="py-12 px-4 text-center text-gold/30 font-display text-xs tracking-[0.3em] uppercase"
      >
        <p>© 2026 House Zulfikar • All Rights Reserved</p>
        <p className="mt-2">Winter is Coming • Engineering is Here</p>
      </motion.footer>
    </div>
  );
}
