import { motion } from "framer-motion";
import { Heart, Users, Shield } from "lucide-react";

const stats = [
  { number: "12,000+", label: "Animals Rescued" },
  { number: "8,500+", label: "Successful Adoptions" },
  { number: "200+", label: "Active Volunteers" },
  { number: "15", label: "Years of Service" },
];

const values = [
  {
    icon: Heart,
    title: "Compassion First",
    description: "Every animal receives individual care, love, and attention throughout their journey with us.",
  },
  {
    icon: Shield,
    title: "No-Kill Commitment",
    description: "We believe in giving every animal the time they need to find their forever home.",
  },
  {
    icon: Users,
    title: "Community Driven",
    description: "Our network of volunteers and supporters makes our mission possible every day.",
  },
];

const MissionSection = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center p-6 rounded-2xl bg-card">
              <p className="font-display text-3xl md:text-4xl font-bold text-primary mb-1">
                {stat.number}
              </p>
              <p className="font-body text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Mission text */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-body text-sm font-semibold tracking-widest uppercase text-primary mb-4"
          >
            Our Mission
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6"
          >
            A World Where Every Animal Is{" "}
            <span className="text-gradient">Cherished</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-body text-lg text-muted-foreground leading-relaxed"
          >
            At Paws & Hearts, we envision a world where no animal suffers from
            neglect or abandonment. Through rescue, rehabilitation, and education,
            we work tirelessly to protect the most vulnerable creatures in our communities.
          </motion.p>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((val, i) => (
            <motion.div
              key={val.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card rounded-2xl p-8 border border-border hover:border-primary/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-warm flex items-center justify-center mb-5">
                <val.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                {val.title}
              </h3>
              <p className="font-body text-muted-foreground leading-relaxed">
                {val.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
