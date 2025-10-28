import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import productImage from "@/assets/solar-panel-product.jpg";

const Products = () => {
  const products = [
    {
      name: "Monocrystalline Solar Panels",
      power: "300-500W",
      efficiency: "20-22%",
      warranty: "25 Years",
      features: ["Highest efficiency", "Space-saving design", "Better low-light performance", "Premium quality"],
      recommended: true
    },
    {
      name: "Polycrystalline Solar Panels",
      power: "250-350W",
      efficiency: "15-17%",
      warranty: "25 Years",
      features: ["Cost-effective", "Reliable performance", "Good for large installations", "Proven technology"],
      recommended: false
    },
    {
      name: "Bifacial Solar Panels",
      power: "350-600W",
      efficiency: "21-23%",
      warranty: "25 Years",
      features: ["Dual-sided power generation", "Up to 30% more energy", "Advanced technology", "Commercial-grade"],
      recommended: false
    }
  ];

  return (
    <section id="products" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">Our Solar Products</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Premium quality solar panels from world-leading manufacturers
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {products.map((product, index) => (
            <Card key={index} className={`relative hover:shadow-[var(--shadow-card)] transition-all duration-300 ${product.recommended ? 'border-2 border-primary' : ''}`}>
              {product.recommended && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                  Most Popular
                </Badge>
              )}
              <CardHeader>
                <CardTitle className="text-xl">{product.name}</CardTitle>
                <CardDescription>
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-3xl font-bold text-primary">{product.power}</span>
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Efficiency</span>
                    <span className="font-semibold">{product.efficiency}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Warranty</span>
                    <span className="font-semibold">{product.warranty}</span>
                  </div>
                </div>
                <ul className="space-y-2">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-accent mr-2">✓</span>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="rounded-2xl overflow-hidden">
          <img 
            src={productImage} 
            alt="High-quality solar panel close-up showing photovoltaic cells"
            className="w-full h-64 object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Products;
