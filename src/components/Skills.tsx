import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills, skillCategories } from '../data';

const categoryColors: Record<string, string> = {
  Languages: 'from-blue-500 to-indigo-600',
  Frameworks: 'from-purple-500 to-pink-600',
  Tools: 'from-amber-500 to-orange-600',
  Databases: 'from-green-500 to-emerald-600',
};

const categoryIcons: Record<string, string> = {
  Languages: '{ }',
  Frameworks: '⚛',
  Tools: '🔧',
  Databases: '🗄',
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('Languages');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const filteredSkills = skills.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-widest">Tech Stack</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Skills & <span className="gradient-text">Proficiencies</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            A comprehensive toolkit built through hands-on projects, competitive programming, and continuous learning.
          </p>
          <div className="w-20 h-1 gradient-bg mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {skillCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? 'text-white shadow-lg'
                  : 'bg-bg-tertiary text-text-secondary hover:text-text-primary hover:bg-bg-card border border-border'
              }`}
            >
              {activeCategory === cat && (
                <motion.div
                  layoutId="activeSkillTab"
                  className={`absolute inset-0 rounded-xl bg-gradient-to-r ${categoryColors[cat]}`}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <span>{categoryIcons[cat]}</span>
                {cat}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filteredSkills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group bg-bg-card rounded-2xl p-5 border border-border hover:border-accent/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/5"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${categoryColors[skill.category]} flex items-center justify-center shadow-lg shrink-0`}>
                    <span className="text-white text-sm font-bold">{skill.icon}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-text-primary truncate">{skill.name}</h3>
                    <p className="text-xs text-text-muted">{skill.category}</p>
                  </div>
                  <span className="text-sm font-bold text-accent">{skill.level}%</span>
                </div>

                {/* Progress bar */}
                <div className="h-2 bg-bg-tertiary rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.05, ease: 'easeOut' }}
                    className={`h-full rounded-full bg-gradient-to-r ${categoryColors[skill.category]}`}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
