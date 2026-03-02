import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Twitter, FileText, MapPin, Sparkles } from 'lucide-react';
import { personalInfo } from '../data';
import Dither from './Dither';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Dither Background — full screen behind everything */}
      <div className="absolute inset-0 z-0">
        <Dither
          waveColor={[0.5, 0.5, 0.5]}
          disableAnimation={false}
          enableMouseInteraction
          mouseRadius={0.3}
          colorNum={4}
          waveAmplitude={0.3}
          waveFrequency={3}
          waveSpeed={0.05}
        />
      </div>

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 z-[1] bg-bg-primary/60 backdrop-blur-[2px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-glow border border-accent/20 text-accent text-sm font-medium mb-6"
            >
              <Sparkles className="w-4 h-4" />
              Open to opportunities
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight mb-4"
            >
              Hi, I'm{' '}
              <span className="gradient-text">{personalInfo.name.split(' ')[0]}</span>
              <br />
              <span className="text-text-secondary text-3xl sm:text-4xl lg:text-5xl font-semibold">
                {personalInfo.title}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg sm:text-xl text-text-secondary max-w-xl mx-auto lg:mx-0 mb-4"
            >
              {personalInfo.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex items-center justify-center lg:justify-start gap-2 text-text-muted text-sm mb-8"
            >
              <MapPin className="w-4 h-4" />
              <span>{personalInfo.location}</span>
              <span className="mx-2">•</span>
              <span>2nd Year CSE @ HITK</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8"
            >
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="group relative px-8 py-3.5 rounded-xl gradient-bg text-white font-semibold text-base shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30 transition-all duration-300 hover:-translate-y-0.5"
              >
                View My Work
                <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="px-8 py-3.5 rounded-xl border border-border text-text-primary font-semibold text-base hover:bg-bg-tertiary hover:border-accent/30 transition-all duration-300 hover:-translate-y-0.5 bg-bg-primary/50"
              >
                Get in Touch
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex items-center justify-center lg:justify-start gap-4"
            >
              {[
                { icon: Github, href: personalInfo.github, label: 'GitHub' },
                { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
                { icon: Twitter, href: personalInfo.twitter, label: 'Twitter' },
                { icon: FileText, href: personalInfo.resumeLink, label: 'Resume' },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 rounded-xl bg-bg-tertiary/80 border border-border flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent/30 hover:bg-accent-glow transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Avatar / Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative flex-shrink-0"
          >
            <div className="relative">
              {/* Outer ring */}
              <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-full gradient-bg p-1 animate-pulse-glow">
                <div className="w-full h-full rounded-full bg-bg-primary flex items-center justify-center">
                  <div className="w-[calc(100%-16px)] h-[calc(100%-16px)] rounded-full bg-gradient-to-br from-bg-secondary to-bg-tertiary flex items-center justify-center">
                    <span className="text-6xl sm:text-8xl font-bold gradient-text select-none">
                      {personalInfo.avatar}
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute -top-2 -right-2 px-3 py-1.5 rounded-lg bg-bg-card/90 border border-border shadow-lg text-sm font-medium backdrop-blur-sm"
              >
                <span className="gradient-text">React</span>
              </motion.div>

              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-2 -left-2 px-3 py-1.5 rounded-lg bg-bg-card/90 border border-border shadow-lg text-sm font-medium backdrop-blur-sm"
              >
                <span className="gradient-text">JavaScript</span>
              </motion.div>

              <motion.div
                animate={{ y: [-3, 7, -3] }}
                transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 2 }}
                className="absolute top-1/2 -right-8 px-3 py-1.5 rounded-lg bg-bg-card/90 border border-border shadow-lg text-sm font-medium backdrop-blur-sm"
              >
                <span className="gradient-text">Express</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ArrowDown className="w-5 h-5 text-text-muted" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
