import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Code2, Database, Lightbulb, GraduationCap } from "lucide-react";

const highlights = [
  { icon: Code2, text: "Full-stack web development expertise" },
  { icon: Database, text: "React.js, Java, Spring Boot, Python" },
  { icon: Lightbulb, text: "Clean, efficient, scalable applications" },
  { icon: GraduationCap, text: "Strong academic & internship background" },
];

const About = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-center text-muted-foreground max-w-md mx-auto mb-12">
            Get to know me and what drives my work
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="glass rounded-2xl p-8">
              <p className="text-foreground/90 leading-relaxed">
                Detail-oriented Software Developer with a strong foundation in full-stack web development
                and data analysis. Skilled in building responsive, user-centric applications using modern
                frameworks. Passionate about writing clean code and continuously learning new technologies
                to deliver impactful solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {highlights.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-4 glass rounded-xl p-4"
                >
                  <div className="shrink-0 w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                    <h.icon size={18} className="text-primary-foreground" />
                  </div>
                  <span className="text-sm font-medium text-foreground/90">{h.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
