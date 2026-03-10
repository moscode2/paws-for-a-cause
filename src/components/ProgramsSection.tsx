import { motion } from "framer-motion";
import { Stethoscope, Home, GraduationCap, Siren } from "lucide-react";

const programs = [
  {
    icon: Siren,
    title: "Animal Rescue",
    description: "We respond to emergency calls and rescue animals from dangerous, abusive, or neglectful situations around the clock.",
    color: "bg-gradient-warm",
  },
  {
    icon: Stethoscope,
    title: "Medical Care",
    description: "Our veterinary team provides comprehensive medical treatment, surgeries, vaccinations, and rehabilitation for rescued animals.",
    color: "bg-gradient-nature",
  },
  {
    icon: Home,
    title: "Foster & Adopt",
    description: "We match animals with loving foster families and permanent homes through our thorough adoption process.",
    color: "bg-gradient-warm",
  },
  {
    icon: GraduationCap,
    title: "Education & Outreach",
    description: "We educate communities about animal welfare, responsible pet ownership, and the importance of spaying and neutering.",
    color: "bg-gradient-nature",
  },
];

const ProgramsSection = () => {
  return (
    <section id="programs" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-body text-sm font-semibold tracking-widest uppercase text-primary mb-4"
          >
            What We Do
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold text-foreground"
          >
            Our Programs
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {programs.map((program, i) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-background rounded-2xl p-8 border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className={`w-14 h-14 rounded-2xl ${program.color} flex items-center justify-center mb-6`}
              >
                <program.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                {program.title}
              </h3>
              <p className="font-body text-muted-foreground leading-relaxed">
                {program.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
