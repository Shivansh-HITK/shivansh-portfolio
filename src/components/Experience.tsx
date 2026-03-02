import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, TrendingUp, ArrowUpRight, Calendar, Building2 } from 'lucide-react';
import { experiences } from '../data';

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="py-24 lg:py-32" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-widest">Experience</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            My professional journey — from freelancing to leading teams.
          </p>
          <div className="w-20 h-1 gradient-bg mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="relative space-y-8">
          {/* Vertical connector line */}
          <div className="absolute left-6 lg:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-accent/50 to-transparent" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.2 }}
              className="relative pl-16 lg:pl-20"
            >
              {/* Timeline dot */}
              <div className="absolute left-6 lg:left-8 top-8 w-3 h-3 rounded-full gradient-bg shadow-lg shadow-accent/30 -translate-x-[5px] z-10 ring-4 ring-bg-primary" />

              <div className="bg-bg-card rounded-2xl p-6 sm:p-8 border border-border hover:border-accent/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 group">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-lg">
                        {exp.type === 'freelance' ? (
                          <ArrowUpRight className="w-5 h-5 text-white" />
                        ) : (
                          <Briefcase className="w-5 h-5 text-white" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-text-primary">{exp.role}</h3>
                        {exp.promotedRole && (
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <TrendingUp className="w-3.5 h-3.5 text-green-500" />
                            <span className="text-sm font-semibold text-green-500">
                              Promoted to {exp.promotedRole}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-start sm:items-end gap-1">
                    <div className="flex items-center gap-2 text-accent font-medium text-sm">
                      <Building2 className="w-4 h-4" />
                      {exp.company}
                    </div>
                    <div className="flex items-center gap-1.5 text-text-muted text-xs">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-text-secondary text-sm leading-relaxed mb-5">
                  {exp.description}
                </p>

                {/* Highlights */}
                <div className="space-y-2 mb-5">
                  {exp.highlights.map((highlight, j) => (
                    <div key={j} className="flex items-start gap-2 text-sm text-text-secondary">
                      <div className="w-1.5 h-1.5 rounded-full gradient-bg shrink-0 mt-2" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-lg bg-bg-tertiary text-text-secondary text-xs font-medium border border-border group-hover:border-accent/20 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
