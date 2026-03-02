import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Lightbulb, Briefcase, Rocket } from 'lucide-react';
import { personalInfo } from '../data';

const highlights = [
  { icon: Code2, label: 'Lines of Code', value: '10K+', color: 'from-blue-500 to-cyan-500' },
  { icon: Rocket, label: 'Projects Built', value: '10+', color: 'from-purple-500 to-pink-500' },
  { icon: Briefcase, label: 'Internships', value: '2', color: 'from-amber-500 to-orange-500' },
  { icon: Lightbulb, label: 'Hackathons', value: '3+', color: 'from-green-500 to-emerald-500' },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="py-24 lg:py-32 bg-bg-secondary" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-widest">About Me</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Bridging <span className="gradient-text">Theory</span> & Practice
          </h2>
          <div className="w-20 h-1 gradient-bg mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg text-text-secondary leading-relaxed mb-6">
              {personalInfo.bio}
            </p>
            <p className="text-lg text-text-secondary leading-relaxed mb-8">
              With 2 internships under my belt — from freelancing to getting promoted to Hiring Manager at Logicknots — I bring both hands-on development skills and leadership experience. I believe in the power of clean, maintainable code and user-centric design.
            </p>

            <div className="flex flex-wrap gap-3">
              {['Problem Solver', 'Open Source Enthusiast', 'Team Player', 'Quick Learner', 'Detail-Oriented'].map((trait) => (
                <span
                  key={trait}
                  className="px-4 py-2 rounded-full bg-accent-glow text-accent text-sm font-medium border border-accent/20"
                >
                  {trait}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="group relative bg-bg-card rounded-2xl p-6 border border-border hover:border-accent/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/5"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${item.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-text-primary mb-1">{item.value}</div>
                <div className="text-sm text-text-muted">{item.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
