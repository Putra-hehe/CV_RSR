import { motion } from 'motion/react';

const skillCategories = [
  {
    title: 'Frontend',
    color: '#8b5cf6',
    skills: [
      { name: 'React / Next.js', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Motion / Framer', level: 80 },
    ],
  },
  {
    title: 'Backend',
    color: '#3b82f6',
    skills: [
      { name: 'Node.js / Express', level: 85 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'Prisma / ORM', level: 85 },
      { name: 'REST / GraphQL', level: 75 },
    ],
  },
  {
    title: 'AI & Tools',
    color: '#10b981',
    skills: [
      { name: 'Python / FastAPI', level: 80 },
      { name: 'NLP Basics', level: 70 },
      { name: 'Git / CI/CD', level: 85 },
      { name: 'Docker', level: 75 },
    ],
  },
  {
    title: 'Creative Tools',
    color: '#f59e0b',
    skills: [
      { name: 'Figma', level: 90 },
      { name: 'Design Systems', level: 85 },
      { name: 'Typography', level: 80 },
      { name: 'Motion Design', level: 75 },
    ],
  },
];

export function Skills() {
  return (
    <section className="px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCategories.map((category, catIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1, duration: 0.6 }}
                className="relative overflow-hidden rounded-2xl p-6"
                style={{
                  background: 'rgba(20, 20, 28, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                {/* Category Title */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ background: category.color }}
                  />
                  <h3
                    className="text-lg"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    {category.title}
                  </h3>
                </div>

                {/* Skills with Proficiency Bars */}
                <div className="space-y-5">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm opacity-80">{skill.name}</span>
                        <span className="text-xs opacity-50">{skill.level}%</span>
                      </div>
                      
                      {/* Proficiency Bar */}
                      <div
                        className="h-1.5 rounded-full overflow-hidden"
                        style={{
                          background: 'rgba(255, 255, 255, 0.05)',
                        }}
                      >
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{
                            delay: catIndex * 0.1 + skillIndex * 0.05,
                            duration: 1,
                            ease: 'easeOut',
                          }}
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, ${category.color}, ${category.color}90)`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Accent Glow */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full -translate-y-1/2 translate-x-1/2"
                  style={{
                    background: `${category.color}20`,
                    filter: 'blur(50px)',
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
