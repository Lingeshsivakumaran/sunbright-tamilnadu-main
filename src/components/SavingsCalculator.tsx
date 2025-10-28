import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calculator, TrendingDown, Zap, Sun } from "lucide-react";
import { Label } from "@/components/ui/label";

const SavingsCalculator = () => {
  const [monthlyBill, setMonthlyBill] = useState<string>("");
  const [roofArea, setRoofArea] = useState<string>("");
  const [results, setResults] = useState<{
    systemSize: number;
    monthlySavings: number;
    yearlySavings: number;
    paybackPeriod: number;
    co2Offset: number;
  } | null>(null);

  const calculateSavings = () => {
    const bill = parseFloat(monthlyBill);
    const area = parseFloat(roofArea);

    if (!bill || !area) return;

    // Assumptions for South Tamil Nadu
    const avgCostPerUnit = 6; // ₹ per kWh
    const monthlyConsumption = bill / avgCostPerUnit; // kWh
    const solarPanelWattsPerSqFt = 15; // Watts per sq ft
    const systemSize = (area * solarPanelWattsPerSqFt) / 1000; // kW
    const sunHoursPerDay = 5.5; // Average for South TN
    const monthlyProduction = systemSize * sunHoursPerDay * 30; // kWh
    const savings = Math.min(monthlyProduction, monthlyConsumption) * 0.9; // 90% efficiency
    const monthlySavings = savings * avgCostPerUnit;
    const systemCost = systemSize * 50000; // ₹50,000 per kW average
    const payback = systemCost / (monthlySavings * 12);
    const co2Offset = savings * 0.82 * 12; // kg CO2 per year (0.82 kg per kWh)

    setResults({
      systemSize: Math.round(systemSize * 10) / 10,
      monthlySavings: Math.round(monthlySavings),
      yearlySavings: Math.round(monthlySavings * 12),
      paybackPeriod: Math.round(payback * 10) / 10,
      co2Offset: Math.round(co2Offset),
    });
  };

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
            Calculate Your Savings
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover how much you can save with solar energy
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="hover:shadow-[var(--shadow-card)] transition-all duration-500 animate-scale-in">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Calculator className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-2xl">Solar Savings Calculator</CardTitle>
                  <CardDescription>Get an instant estimate of your potential savings</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="monthly-bill">Monthly Electricity Bill (₹)</Label>
                  <Input
                    id="monthly-bill"
                    type="number"
                    placeholder="e.g., 3000"
                    value={monthlyBill}
                    onChange={(e) => setMonthlyBill(e.target.value)}
                    className="text-lg"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="roof-area">Available Roof Area (sq ft)</Label>
                  <Input
                    id="roof-area"
                    type="number"
                    placeholder="e.g., 500"
                    value={roofArea}
                    onChange={(e) => setRoofArea(e.target.value)}
                    className="text-lg"
                  />
                </div>
              </div>

              <Button
                onClick={calculateSavings}
                className="w-full bg-primary hover:bg-primary-glow text-lg py-6"
                size="lg"
              >
                <Calculator className="mr-2 h-5 w-5" />
                Calculate Savings
              </Button>

              {results && (
                <div className="mt-8 space-y-4 animate-fade-in">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 animate-slide-in-right">
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Recommended System Size</p>
                            <p className="text-3xl font-bold text-primary">{results.systemSize} kW</p>
                          </div>
                          <Sun className="h-12 w-12 text-primary opacity-50" />
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20 animate-slide-in-right delay-100">
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-muted-foreground">Monthly Savings</p>
                            <p className="text-3xl font-bold text-accent">₹{results.monthlySavings}</p>
                          </div>
                          <TrendingDown className="h-12 w-12 text-accent opacity-50" />
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="bg-gradient-to-r from-background to-muted animate-fade-in delay-200">
                    <CardContent className="pt-6">
                      <div className="grid md:grid-cols-3 gap-6 text-center">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Yearly Savings</p>
                          <p className="text-2xl font-bold text-primary">₹{results.yearlySavings}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Payback Period</p>
                          <p className="text-2xl font-bold text-secondary">{results.paybackPeriod} years</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">CO₂ Offset/Year</p>
                          <p className="text-2xl font-bold text-accent">{results.co2Offset} kg</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="bg-primary/5 p-6 rounded-lg border border-primary/20 animate-fade-in delay-300">
                    <div className="flex items-start gap-3">
                      <Zap className="h-6 w-6 text-primary mt-1" />
                      <div>
                        <p className="font-semibold text-secondary mb-2">Your Potential Impact</p>
                        <p className="text-sm text-muted-foreground">
                          With a {results.systemSize}kW solar system, you could save ₹{results.yearlySavings} annually
                          and reduce your carbon footprint by {results.co2Offset}kg of CO₂ each year. 
                          That's equivalent to planting {Math.round(results.co2Offset / 21)} trees!
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SavingsCalculator;
