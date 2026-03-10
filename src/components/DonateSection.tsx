import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Gift, Repeat } from "lucide-react";

const amounts = [25, 50, 100, 250];

const DonateSection = () => {
  const [selected, setSelected] = useState(50);
  const [isMonthly, setIsMonthly] = useState(false);

  return (
    <section id="donate" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-body text-sm font-semibold tracking-widest uppercase text-primary mb-4"
            >
              Make a Difference
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4"
            >
              Support Our <span className="text-gradient">Mission</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-body text-lg text-muted-foreground"
            >
              Your donation feeds, shelters, and heals animals in need.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-background rounded-3xl p-8 md:p-10 border border-border shadow-lg"
          >
            {/* Frequency toggle */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <button
                onClick={() => setIsMonthly(false)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  !isMonthly
                    ? "bg-gradient-warm text-primary-foreground shadow"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                <Gift className="h-4 w-4" />
                One-Time
              </button>
              <button
                onClick={() => setIsMonthly(true)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  isMonthly
                    ? "bg-gradient-warm text-primary-foreground shadow"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                <Repeat className="h-4 w-4" />
                Monthly
              </button>
            </div>

            {/* Amount selection */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
              {amounts.map((amount) => (
                <button
                  key={amount}
                  onClick={() => setSelected(amount)}
                  className={`py-4 rounded-xl text-lg font-bold font-display transition-all ${
                    selected === amount
                      ? "bg-gradient-warm text-primary-foreground shadow-lg scale-105"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
                >
                  ${amount}
                </button>
              ))}
            </div>

            {/* Impact message */}
            <div className="bg-secondary/10 rounded-xl p-4 mb-8 text-center">
              <p className="font-body text-sm text-secondary font-medium">
                {selected <= 25
                  ? "🐾 Feeds a rescued animal for a week"
                  : selected <= 50
                  ? "💉 Covers vaccinations for one animal"
                  : selected <= 100
                  ? "🏥 Funds a medical checkup and treatment"
                  : "🏠 Sponsors an animal's full rehabilitation"}
              </p>
            </div>

            {/* Donate button */}
            <button className="w-full bg-gradient-nature text-secondary-foreground py-4 rounded-full font-semibold text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-lg">
              <Heart className="h-5 w-5 fill-current" />
              Donate ${selected} {isMonthly ? "/ month" : ""}
            </button>

            <p className="text-center font-body text-xs text-muted-foreground mt-4">
              Secure payment. Tax-deductible donation. 100% goes to animal care.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DonateSection;
