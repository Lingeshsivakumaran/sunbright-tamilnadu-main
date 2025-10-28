import { Home, Building2, Wrench, LineChart } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import residentialImage from "@/assets/hero-solar.jpg";
import commercialImage from "@/assets/commercial-solar.jpg";

const Services = () => {
  return (
    <section id="services" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive solar solutions tailored for your needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Card className="overflow-hidden group hover:shadow-[var(--shadow-card)] transition-all duration-300">
            <div className="h-64 overflow-hidden">
              <img 
                src={residentialImage} 
                alt="Residential solar panel installation on house rooftop"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Home className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Residential Solar</CardTitle>
              </div>
              <CardDescription className="text-base">
                Transform your home with our premium residential solar panel installation services
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Custom designed systems for maximum efficiency</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Reduce electricity bills by up to 90%</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>25-year warranty on solar panels</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Government subsidy assistance</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="overflow-hidden group hover:shadow-[var(--shadow-card)] transition-all duration-300">
            <div className="h-64 overflow-hidden">
              <img 
                src={commercialImage} 
                alt="Commercial solar panel installation on business building"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Commercial Solar</CardTitle>
              </div>
              <CardDescription className="text-base">
                Scalable solar solutions for businesses and industrial facilities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Large-scale installations from 10kW to 1MW+</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Significant reduction in operational costs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Corporate sustainability goals support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-accent mr-2">✓</span>
                  <span>Fast ROI with tax benefits</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="hover:shadow-[var(--shadow-card)] transition-all duration-300">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Wrench className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Installation & Maintenance</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Expert installation by certified technicians with ongoing maintenance and support to ensure optimal performance.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-[var(--shadow-card)] transition-all duration-300">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <LineChart className="h-6 w-6 text-accent" />
                </div>
                <CardTitle>Performance Monitoring</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Real-time monitoring systems to track your solar panel performance and energy savings with detailed analytics.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Services;
