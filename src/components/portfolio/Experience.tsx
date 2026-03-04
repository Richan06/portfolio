import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Trainee – React Developer",
    company: "Tech Neat",
    period: "2025 – Present",
    points: [
      "Working on real-time React.js applications",
      "Implementing state management & REST API integration",
      "Backend exposure using Spring Boot",
    ],
  },
  {
    role: "Frontend Development Intern",
    company: "Agile Tribes",
    period: "Internship",
    points: [
      "Built responsive UIs using HTML, CSS, JavaScript & React",
      "API integration and component-based architecture",
    ],
  },
  {
    role: "Software Development Intern",
    company: "Appin Technology Lab, Coimbatore",
    period: "Internship",
    points: [
      "Core programming training",
      "Developed small applications to strengthen fundamentals",
    ],
  },
];

const Experience = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-center text-muted-foreground max-w-md mx-auto mb-12">
            My professional journey so far
          </p>

          <div className="max-w-3xl mx-auto relative">
            {/* Timeline line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={`relative flex items-start gap-6 mb-12 md:w-1/2 ${
                  i % 2 === 0 ? "md:pr-10 md:ml-0" : "md:pl-10 md:ml-auto"
                }`}
              >
                {/* Dot */}
                <div
                  className={`absolute z-10 w-12 h-12 rounded-full gradient-bg flex items-center justify-center shrink-0 shadow-lg shadow-primary/20 ${
                    i % 2 === 0
                      ? "left-0 md:left-auto md:-right-6"
                      : "left-0 md:-left-6"
                  }`}
                >
                  <Briefcase size={18} className="text-primary-foreground" />
                </div>

                {/* Card */}
                <div className="ml-16 md:ml-0 glass rounded-2xl p-6 w-full">
                  <span className="text-xs font-medium text-primary">{exp.period}</span>
                  <h3 className="text-lg font-bold mt-1">{exp.role}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{exp.company}</p>
                  <ul className="space-y-1.5">
                    {exp.points.map((p, j) => (
                      <li key={j} className="text-sm text-foreground/80 flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
