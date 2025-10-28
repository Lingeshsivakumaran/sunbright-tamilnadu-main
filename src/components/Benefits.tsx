import { Zap, Leaf, TrendingDown, Shield, Award, Users } from "lucide-react";

const Benefits = () => {
  const benefits = [
    {
      icon: TrendingDown,
      title: "Reduce Energy Bills",
      description: "Save up to 90% on your electricity costs with our efficient solar solutions"
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description: "Reduce your carbon footprint and contribute to a sustainable future"
    },
    {
      icon: Zap,
      title: "Energy Independence",
      description: "Generate your own clean energy and become less dependent on the grid"
    },
    {
      icon: Shield,
      title: "25-Year Warranty",
      description: "Premium quality panels with comprehensive warranty coverage"
    },
    {
      icon: Award,
      title: "Certified Installation",
      description: "Expert installation by trained and certified professionals"
    },
    {
      icon: Users,
      title: "10+ Years Experience",
      description: "Trusted by 1000+ satisfied customers across South Tamil Nadu"
    }
  ];

  return (
    <section id="benefits" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">Why Choose Us</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience the difference with South Tamil Nadu's leading solar energy provider
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-gradient-to-br from-background to-muted hover:shadow-[var(--shadow-card)] transition-all duration-300 group"
            >
              <div className="p-4 bg-primary/10 rounded-lg w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                <benefit.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-secondary mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">1000+</div>
              <div className="text-muted-foreground">Installations Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">10MW+</div>
              <div className="text-muted-foreground">Total Capacity Installed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">98%</div>
              <div className="text-muted-foreground">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
