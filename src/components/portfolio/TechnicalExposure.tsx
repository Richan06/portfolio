import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { BarChart3, Layout } from "lucide-react";

const items = [
  {
    icon: BarChart3,
    title: "Python Data Analysis & Visualization",
    description:
      "Data cleaning and analysis using NumPy & Pandas. Created bar charts, line graphs, histograms, and scatter plots for data-driven insights.",
  },
  {
    icon: Layout,
    title: "PyQt5 GUI Applications",
    description:
      "Built desktop applications with form handling, user input validation, and GUI controls using PyQt5 framework.",
  },
];

const TechnicalExposure = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Technical <span className="gradient-text">Exposure</span>
          </h2>
          <p className="text-center text-muted-foreground max-w-md mx-auto mb-12">
            Additional technical experience and explorations
          </p>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.15 }}
                className="glass rounded-2xl p-6 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center mb-4">
                  <item.icon size={18} className="text-primary-foreground" />
                </div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TechnicalExposure;
