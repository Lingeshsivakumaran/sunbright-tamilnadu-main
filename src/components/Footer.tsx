import { Sun } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sun className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold">Solar Solutions TN</span>
            </div>
            <p className="text-secondary-foreground/80 text-sm">
              Leading solar energy provider in South Tamil Nadu, committed to sustainable and affordable clean energy solutions.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-secondary-foreground/80 hover:text-primary transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-secondary-foreground/80 hover:text-primary transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-secondary-foreground/80 hover:text-primary transition-colors"
                >
                  Products
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li>Residential Solar</li>
              <li>Commercial Solar</li>
              <li>Installation</li>
              <li>Maintenance</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li>+91 98765 43210</li>
              <li>info@solarsolutionstn.com</li>
              <li>South Tamil Nadu</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 pt-8 text-center text-sm text-secondary-foreground/80">
          <p>&copy; {currentYear} Solar Solutions TN. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
