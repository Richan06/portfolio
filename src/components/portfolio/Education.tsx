import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { GraduationCap } from "lucide-react";

const Education = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="education" className="py-24 gradient-bg-subtle">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="gradient-text">Education</span>
          </h2>
          <p className="text-center text-muted-foreground max-w-md mx-auto mb-12">
            My academic background
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-lg mx-auto glass rounded-2xl p-8 text-center"
          >
            <div className="w-14 h-14 rounded-full gradient-bg flex items-center justify-center mx-auto mb-5">
              <GraduationCap size={24} className="text-primary-foreground" />
            </div>
            <h3 className="text-xl font-bold mb-1">
              Bachelor of Engineering
            </h3>
            <p className="text-primary font-semibold mb-2">
              Computer Science and Engineering
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              University College of Engineering, Nagercoil
            </p>
            <div className="flex items-center justify-center gap-6 text-sm">
              <span className="px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium">
                CGPA: 7.3 / 10
              </span>
              <span className="px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground font-medium">
                2021 – 2025
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
