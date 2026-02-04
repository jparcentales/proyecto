// HPI 1.7-V
import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BookOpen, Lightbulb, ScrollText, ArrowRight, Sprout, Map, Users, Trophy, Leaf, Wheat, ImageIcon } from 'lucide-react';

// --- Custom CSS for specific effects ---
const customStyles = `
  .grain-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 50;
    opacity: 0.15;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
  }
  
  .text-gradient {
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-image: linear-gradient(to right, #2D5016, #5A8C3A);
  }

  .clip-diagonal {
    clip-path: polygon(0 0, 100% 0, 100% 85%, 0 100%);
  }
  
  .field-pattern {
    background-image: repeating-linear-gradient(
      90deg,
      transparent,
      transparent 35px,
      rgba(90, 140, 58, 0.1) 35px,
      rgba(90, 140, 58, 0.1) 70px
    );
  }
`;

// --- Components ---

const Marquee = ({ text }: { text: string }) => {
  return (
    <div className="w-full overflow-hidden bg-primary py-3 flex whitespace-nowrap field-pattern">
      <motion.div
        className="flex gap-8 items-center"
        animate={{ x: [0, -1000] }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
      >
        {[...Array(8)].map((_, i) => (
          <span key={i} className="text-secondary font-heading text-xl md:text-3xl uppercase tracking-widest px-4">
            {text} <span className="text-earth-light mx-4">•</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const FeatureCard = ({ 
  to, 
  icon: Icon, 
  title, 
  description, 
  delay, 
  className 
}: { 
  to: string; 
  icon: any; 
  title: string; 
  description: string; 
  delay: number;
  className?: string;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      className={`group relative h-full ${className}`}
    >
      <Link to={to} className="block h-full">
        <div className="h-full bg-earth-light/40 backdrop-blur-md border border-primary/10 rounded-[2rem] p-8 md:p-10 transition-all duration-500 hover:bg-earth-light/60 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-4 group-hover:translate-x-0">
            <ArrowRight className="w-6 h-6 text-primary" />
          </div>
          
          <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
            <Icon className="w-8 h-8 text-white" />
          </div>
          
          <h3 className="font-heading text-2xl md:text-3xl text-primary mb-4 leading-tight">
            {title}
          </h3>
          <p className="font-paragraph text-primary/70 text-lg leading-relaxed">
            {description}
          </p>
          
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-secondary to-field-green transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
        </div>
      </Link>
    </motion.div>
  );
};

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  // Parallax transforms
  const yHero = useTransform(scrollYProgress, [0, 0.2], [0, 100]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scaleImage = useTransform(scrollYProgress, [0.1, 0.4], [1, 1.1]);
  
  // Mouse move effect for hero background
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-background text-primary font-paragraph selection:bg-primary selection:text-earth-light overflow-x-hidden">
      <style>{customStyles}</style>
      <div className="grain-overlay" />
      <Header />
      {/* --- HERO SECTION --- */}
      <section 
        className="relative w-full min-h-screen flex flex-col justify-between pt-24 md:pt-32 pb-12 px-6 md:px-12 lg:px-20 overflow-hidden"
        onMouseMove={handleMouseMove}
      >
        {/* Dynamic Background Mesh */}
        <div className="absolute inset-0 z-0 opacity-60">
          <motion.div 
            className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-secondary rounded-full blur-[120px]"
            animate={{ 
              x: [0, 50, 0], 
              y: [0, 30, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-earth-light rounded-full blur-[100px]"
            animate={{ 
              x: [0, -30, 0], 
              y: [0, -50, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
        </div>

        {/* Top Left Tag */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full shadow-xl shadow-primary/20">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="font-heading text-sm tracking-widest uppercase">Edición Ecuador</span>
          </div>
        </motion.div>

        {/* Center Headline */}
        <motion.div 
          style={{ y: yHero, opacity: opacityHero }}
          className="relative z-10 flex-1 flex items-center justify-center my-8 md:my-0"
        >
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl text-center leading-[0.9] tracking-tight text-primary max-w-[90rem]">
            <motion.span 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="block"
            >
              Monopolio
            </motion.span>
            <motion.span 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-leaf-green to-primary/70"
            >
              Agrícola
            </motion.span>
          </h1>
        </motion.div>

        {/* Bottom Layout */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
          {/* Bottom Left Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-xl"
          >
            <p className="font-paragraph text-lg md:text-xl text-primary/80 leading-relaxed">
              Descubre un juego único que celebra la riqueza agrícola de nuestro país. Aprende, juega y conecta con las tradiciones del campo ecuatoriano.
            </p>
          </motion.div>

          {/* Bottom Right Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex justify-start md:justify-end"
          >
            <Link to="/como-jugar">
              <Button className="group relative overflow-hidden bg-primary text-white hover:bg-primary/90 rounded-full px-8 py-6 text-base md:text-lg font-heading transition-all duration-300 hover:shadow-2xl hover:shadow-primary/30 hover:scale-105">
                <span className="relative z-10 flex items-center gap-3">
                  Comenzar a Jugar
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
      <Marquee text="Agricultura • Comercio • Estrategia • Ecuador • Tradición" />
      {/* --- MISSION SECTION --- */}
      <section className="relative w-full py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-earth-light">
        <div className="max-w-[100rem] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            
            {/* Sticky Title */}
            <div className="lg:col-span-4 relative">
              <div className="sticky top-32">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                >
                  <h2 className="font-heading text-5xl md:text-6xl text-primary mb-6 leading-tight">
                    Más que <br/>
                    <span className="text-primary/50 italic">un juego</span>
                  </h2>
                  <div className="w-20 h-1.5 bg-secondary rounded-full mb-8" />
                  <p className="font-paragraph text-primary/70 mb-10 text-base md:text-lg leading-relaxed">
                    Una experiencia educativa que conecta a jugadores de todas las edades con la diversidad de nuestra tierra y sus tradiciones.
                  </p>
                  
                  <div className="bg-secondary p-6 rounded-2xl inline-block">
                    <h4 className="font-heading text-3xl text-white mb-1">100%</h4>
                    <p className="text-sm text-white/90">Talento Ecuatoriano</p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Scrolling Content */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              {[
                {
                  icon: Sprout,
                  title: "Diversidad Agrícola",
                  text: "Desde las plantaciones de banano en la costa hasta los cultivos de papa en la sierra. Cada casilla representa un producto emblemático de nuestra región."
                },
                {
                  icon: Map,
                  title: "Recorrido Nacional",
                  text: "Viaja por todo el Ecuador a través del tablero. Conoce las provincias, sus climas y lo que hace única a cada zona productiva."
                },
                {
                  icon: Users,
                  title: "Conexión Familiar",
                  text: "Diseñado para reunir a la familia. Las reglas son intuitivas pero profundas, permitiendo que abuelos y nietos compartan historias sobre el campo."
                },
                {
                  icon: Trophy,
                  title: "Desafíos Reales",
                  text: "Enfrenta los retos del agricultor moderno: clima, mercado y logística. Aprende a valorar el trabajo detrás de cada alimento."
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group bg-white/40 hover:bg-white/60 transition-colors duration-500 p-8 md:p-10 rounded-2xl border border-primary/10"
                >
                  <div className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-heading text-2xl md:text-3xl text-primary mb-3">{item.title}</h3>
                  <p className="font-paragraph text-base md:text-lg text-primary/70">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* --- VISUAL BREATHER --- */}
      <section className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden flex items-center justify-center bg-gradient-to-b from-earth-dark to-primary">
        <motion.div 
          style={{ scale: scaleImage, y: useTransform(scrollYProgress, [0.4, 0.7], [-50, 50]) }}
          className="absolute inset-0 w-full h-[120%]"
        >
          <Image 
            src="https://static.wixstatic.com/media/ddbf12_3607b3414441406cb4d874f8532f6474~mv2.png?originWidth=1920&originHeight=832" 
            alt="Tablero de juego Monopolio Agrícola" 
            className="w-full h-full object-cover brightness-[0.75]"
            width={1920}
          />
        </motion.div>
        
        <div className="absolute inset-0 bg-primary/40 mix-blend-multiply" />
        
        <div className="relative z-10 text-center max-w-3xl px-6">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-6xl text-white mb-6 drop-shadow-lg"
          >
            La Tierra Llama
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/galeria">
              <Button variant="outline" className="bg-white/10 backdrop-blur-md border-white/40 text-white hover:bg-white hover:text-primary rounded-full px-8 py-5 text-base md:text-lg transition-all duration-300">
                Ver Galería Completa
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
      {/* --- FEATURES GRID --- */}
      <section className="w-full py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-background relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-[10%] right-[-5%] w-[25rem] h-[25rem] bg-secondary rounded-full blur-[80px] opacity-25" />
          <div className="absolute bottom-[10%] left-[-5%] w-[20rem] h-[20rem] bg-earth-light rounded-full blur-[80px] opacity-25" />
        </div>

        <div className="max-w-[100rem] mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 md:mb-20"
          >
            <h2 className="font-heading text-4xl md:text-5xl text-primary mb-4">Explora el Juego</h2>
            <p className="font-paragraph text-lg text-primary/60 max-w-2xl mx-auto">
              Todo lo que necesitas saber para convertirte en un experto agricultor ecuatoriano.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 auto-rows-[minmax(280px,auto)]">
            
            {/* Card 1: How to Play (Large) */}
            <div className="lg:col-span-2">
              <FeatureCard 
                to="/como-jugar"
                icon={BookOpen}
                title="Cómo Jugar"
                description="Instrucciones paso a paso para dominar el juego. Desde la preparación del tablero hasta la victoria final."
                delay={0.1}
                className="h-full"
              />
            </div>

            {/* Card 2: Rules (Tall) */}
            <div className="lg:row-span-2">
              <FeatureCard 
                to="/reglas"
                icon={ScrollText}
                title="Reglas Oficiales"
                description="Consulta el reglamento completo. Conoce las excepciones, los intercambios y las condiciones especiales de cada cultivo."
                delay={0.2}
                className="h-full bg-primary text-white"
              />
            </div>

            {/* Card 3: Creation */}
            <div className="">
              <FeatureCard 
                to="/creacion"
                icon={Lightbulb}
                title="Proceso Creativo"
                description="La historia detrás del proyecto y su desarrollo."
                delay={0.3}
              />
            </div>

            {/* Card 4: Gallery */}
            <div className="">
              <FeatureCard 
                to="/galeria"
                icon={ImageIcon}
                title="Galería Visual"
                description="Explora los detalles artísticos del tablero y fichas."
                delay={0.4}
              />
            </div>

          </div>
        </div>
      </section>
      {/* --- CTA SECTION --- */}
      <section className="w-full py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-gradient-to-r from-primary to-leaf-green text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 field-pattern" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-6xl mb-8 text-secondary"
          >
            ¿Listo para cultivar <br/> tu fortuna?
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col md:flex-row gap-4 justify-center items-center"
          >
            <Link to="/como-jugar">
              <Button size="lg" className="bg-secondary text-primary hover:bg-earth-light rounded-full px-10 py-6 text-lg font-heading min-w-[180px]">
                Empezar Ahora
              </Button>
            </Link>
            <Link to="/reglas">
              <Button size="lg" variant="outline" className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-primary rounded-full px-10 py-6 text-lg font-heading min-w-[180px] bg-transparent">
                Leer Reglas
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
