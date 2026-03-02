import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Award, Calendar } from 'lucide-react';
import { timeline } from '../data';

export default function Education() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="education" className="py-24 lg:py-32" ref={ref}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-medium text-sm uppercase tracking-widest">Education</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Academic <span className="gradient-text">Timeline</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            My educational journey and key milestones at Heritage Institute of Technology, Kolkata.
          </p>
          <div className="w-20 h-1 gradient-bg mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-accent/50 to-transparent lg:-translate-x-px" />

          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              className={`relative flex flex-col lg:flex-row gap-6 lg:gap-12 mb-12 last:mb-0 ${
                i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-6 lg:left-1/2 top-0 w-3 h-3 rounded-full gradient-bg shadow-lg shadow-accent/30 -translate-x-[5px] lg:-translate-x-1.5 z-10 ring-4 ring-bg-primary" />

              {/* Content */}
              <div className={`flex-1 pl-16 lg:pl-0 ${i % 2 === 0 ? 'lg:pr-16 lg:text-right' : 'lg:pl-16'}`}>
                <div className="bg-bg-card rounded-2xl p-6 sm:p-8 border border-border hover:border-accent/30 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5">
                  <div className={`flex items-center gap-3 mb-4 ${i % 2 === 0 ? 'lg:justify-end' : ''}`}>
                    <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-lg">
                      <GraduationCap className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex items-center gap-2 text-sm text-text-muted">
                      <Calendar className="w-4 h-4" />
                      {item.year}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-text-primary mb-1">{item.title}</h3>
                  <p className="text-accent font-medium text-sm mb-3">{item.institution}</p>
                  <p className="text-text-secondary text-sm leading-relaxed mb-4">{item.description}</p>

                  <div className={`space-y-2 ${i % 2 === 0 ? 'lg:text-left' : ''}`}>
                    {item.achievements.map((achievement, j) => (
                      <div key={j} className="flex items-start gap-2 text-sm text-text-secondary">
                        <Award className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Empty space for alternating layout */}
              <div className="hidden lg:block flex-1" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
