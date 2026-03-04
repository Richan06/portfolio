import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const categories = [
  {
    title: "Programming Languages",
    skills: ["Python", "Java", "JavaScript", "TypeScript"],
  },
  {
    title: "Frontend",
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js"],
  },
  {
    title: "State Management",
    skills: ["Redux", "Store", "Actions", "Reducers"],
  },
  {
    title: "Backend",
    skills: ["Spring Boot", "Django"],
  },
  {
    title: "Data & Visualization",
    skills: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
  },
  {
    title: "Core Concepts",
    skills: ["OOP", "REST APIs", "Multithreading", "File Handling", "Exception Handling"],
  },
];

const Skills = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="skills" className="py-24 gradient-bg-subtle">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-center text-muted-foreground max-w-md mx-auto mb-12">
            Technologies and tools I work with
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass rounded-2xl p-6"
              >
                <h3 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs font-medium rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
