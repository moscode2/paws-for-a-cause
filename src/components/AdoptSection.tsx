import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import dogBuddy from "@/assets/dog-buddy.jpg";
import catWhiskers from "@/assets/cat-whiskers.jpg";
import rabbitClover from "@/assets/rabbit-clover.jpg";

const animals = [
  {
    name: "Buddy",
    species: "Golden Retriever",
    age: "3 years",
    image: dogBuddy,
    description: "Gentle, playful, and great with kids. Buddy loves long walks and belly rubs!",
  },
  {
    name: "Whiskers",
    species: "Tabby Cat",
    age: "2 years",
    image: catWhiskers,
    description: "A curious and affectionate cat who loves to curl up on sunny windowsills.",
  },
  {
    name: "Clover",
    species: "Lop-eared Rabbit",
    age: "1 year",
    image: rabbitClover,
    description: "Sweet and gentle, Clover enjoys being held and exploring her surroundings.",
  },
];

const AdoptSection = () => {
  return (
    <section id="adopt" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-body text-sm font-semibold tracking-widest uppercase text-primary mb-4"
          >
            Meet Our Friends
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4"
          >
            Ready for a <span className="text-gradient">Forever Home</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-body text-lg text-muted-foreground max-w-xl mx-auto"
          >
            These lovely animals are waiting for someone special. Could that be you?
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {animals.map((animal, i) => (
            <motion.div
              key={animal.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300"
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={animal.image}
                  alt={`${animal.name} the ${animal.species}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center cursor-pointer hover:bg-primary/20 transition-colors">
                  <Heart className="h-5 w-5 text-primary" />
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display text-xl font-bold text-foreground">
                    {animal.name}
                  </h3>
                  <span className="font-body text-xs font-medium bg-primary/10 text-primary px-3 py-1 rounded-full">
                    {animal.age}
                  </span>
                </div>
                <p className="font-body text-sm text-muted-foreground mb-3">
                  {animal.species}
                </p>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
                  {animal.description}
                </p>
                <button className="w-full bg-gradient-warm text-primary-foreground py-2.5 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity">
                  Learn More
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdoptSection;
