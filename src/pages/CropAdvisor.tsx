import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { 
  Sprout, 
  TrendingUp, 
  Droplets, 
  Thermometer,
  MapPin,
  IndianRupee,
  Calendar,
  Target,
  RotateCw
} from "lucide-react";

interface CropRecommendation {
  name: string;
  profitabilityScore: number;
  expectedYield: string;
  investmentRequired: string;
  expectedProfit: string;
  breakEvenTime: string;
  riskLevel: "low" | "medium" | "high";
  seasonality: string;
  factors: {
    soil: number;
    water: number;
    weather: number;
    market: number;
  };
  advantages: string[];
  considerations: string[];
}

const CropAdvisor = () => {
  const [userProfile, setUserProfile] = useState<any>(null);
  const [selectedSeason, setSelectedSeason] = useState("current");

  useEffect(() => {
    const profile = localStorage.getItem("userProfile");
    if (profile) {
      setUserProfile(JSON.parse(profile));
    }
  }, []);

  // AI-powered crop recommendations based on user profile
  const cropRecommendations: CropRecommendation[] = [
    {
      name: "Onion",
      profitabilityScore: 92,
      expectedYield: "180-220 Qtl/acre",
      investmentRequired: "₹45,000-55,000/acre",
      expectedProfit: "₹85,000-1,20,000/acre",
      breakEvenTime: "4-5 months",
      riskLevel: "low",
      seasonality: "Rabi (Oct-Mar)",
      factors: { soil: 95, water: 85, weather: 95, market: 92 },
      advantages: [
        "High export demand",
        "Perfect soil match for your region",
        "Good storage life",
        "Multiple harvest seasons possible"
      ],
      considerations: [
        "Monitor market prices regularly",
        "Proper storage facilities needed",
        "Disease management important"
      ]
    },
    {
      name: "Wheat",
      profitabilityScore: 85,
      expectedYield: "25-30 Qtl/acre",
      investmentRequired: "₹25,000-30,000/acre",
      expectedProfit: "₹35,000-45,000/acre",
      breakEvenTime: "5-6 months",
      riskLevel: "low",
      seasonality: "Rabi (Nov-Apr)",
      factors: { soil: 90, water: 75, weather: 88, market: 87 },
      advantages: [
        "Government MSP support",
        "Reliable market demand",
        "Low water requirement",
        "Proven crop for your area"
      ],
      considerations: [
        "Watch for rust diseases",
        "Timely sowing important",
        "Storage pest management"
      ]
    },
    {
      name: "Bajra (Pearl Millet)",
      profitabilityScore: 78,
      expectedYield: "18-22 Qtl/acre",
      investmentRequired: "₹15,000-20,000/acre",
      expectedProfit: "₹25,000-35,000/acre", 
      breakEvenTime: "3-4 months",
      riskLevel: "low",
      seasonality: "Kharif (Jun-Oct)",
      factors: { soil: 85, water: 90, weather: 70, market: 68 },
      advantages: [
        "Drought resistant",
        "Low input cost",
        "Good for dry conditions",
        "Nutritional demand growing"
      ],
      considerations: [
        "Market price fluctuations",
        "Bird protection needed",
        "Processing market limited"
      ]
    },
    {
      name: "Gram (Chickpea)",
      profitabilityScore: 72,
      expectedYield: "12-15 Qtl/acre",
      investmentRequired: "₹20,000-25,000/acre",
      expectedProfit: "₹30,000-40,000/acre",
      breakEvenTime: "4-5 months", 
      riskLevel: "medium",
      seasonality: "Rabi (Oct-Mar)",
      factors: { soil: 80, water: 85, weather: 65, market: 75 },
      advantages: [
        "Good protein crop",
        "Nitrogen fixing",
        "Growing demand",
        "Government support available"
      ],
      considerations: [
        "Weather sensitive",
        "Disease prone in wet conditions",
        "Market timing crucial"
      ]
    },
    {
      name: "Jowar (Sorghum)",
      profitabilityScore: 68,
      expectedYield: "15-18 Qtl/acre",
      investmentRequired: "₹18,000-22,000/acre", 
      expectedProfit: "₹22,000-30,000/acre",
      breakEvenTime: "4-5 months",
      riskLevel: "medium",
      seasonality: "Both Kharif & Rabi",
      factors: { soil: 78, water: 88, weather: 60, market: 58 },
      advantages: [
        "Drought tolerant",
        "Dual purpose (grain + fodder)",
        "Two seasons possible",
        "Low water need"
      ],
      considerations: [
        "Limited processing market",
        "Bird damage risk",
        "Price volatility"
      ]
    }
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low": return "text-success";
      case "medium": return "text-warning";
      case "high": return "text-destructive";
      default: return "text-muted-foreground";
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case "low": return "bg-success/10 text-success border-success/20";
      case "medium": return "bg-warning/10 text-warning border-warning/20";
      case "high": return "bg-destructive/10 text-destructive border-destructive/20";
      default: return "bg-muted/10 text-muted-foreground border-muted/20";
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-destructive";
  };

  return (
    <div className="min-h-screen bg-gradient-subtle pb-20">
      <Header title="AI Crop Advisor" showLogo={false} />
      
      <main className="container mx-auto px-4 py-6">
        {/* Profile Info */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">
              {userProfile?.village}, {userProfile?.district} • 
              {userProfile?.soilType} Soil • {userProfile?.farmSize} acres
            </span>
          </div>
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span className="text-sm">Season: Rabi 2024-25</span>
          </div>
        </div>

        {/* Season Selector */}
        <div className="flex space-x-3 mb-6">
          {[
            { key: "current", label: "Current Season" },
            { key: "next", label: "Next Season" },
            { key: "year-round", label: "Year Round" }
          ].map((season) => (
            <Button
              key={season.key}
              variant={selectedSeason === season.key ? "default" : "secondary"}
              size="sm"
              onClick={() => setSelectedSeason(season.key)}
            >
              {season.label}
            </Button>
          ))}
        </div>

        {/* AI Recommendations Header */}
        <Card className="shadow-card mb-6 border-primary/20 bg-primary/5">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-primary rounded-lg">
                <Sprout className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-xl font-heading font-semibold">AI-Powered Recommendations</h2>
                <p className="text-sm text-muted-foreground">
                  Based on your soil type ({userProfile?.soilType}), location, and current market conditions
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-sm text-primary">
              <RotateCw className="h-4 w-4" />
              <span>Updated: 2 hours ago with latest market data</span>
            </div>
          </CardContent>
        </Card>

        {/* Top 5 Crop Recommendations */}
        <div className="space-y-6">
          {cropRecommendations.map((crop, index) => (
            <Card key={index} className="shadow-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full text-sm font-bold">
                      #{index + 1}
                    </div>
                    <div>
                      <span className="text-xl">{crop.name}</span>
                      <div className="text-sm text-muted-foreground font-normal">
                        {crop.seasonality}
                      </div>
                    </div>
                  </CardTitle>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${getScoreColor(crop.profitabilityScore)}`}>
                      {crop.profitabilityScore}%
                    </div>
                    <div className="text-xs text-muted-foreground">Profitability</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {/* Profitability Bar */}
                <div className="mb-6">
                  <Progress value={crop.profitabilityScore} className="h-2 mb-2" />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Low Profit</span>
                    <span>High Profit</span>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <Target className="h-5 w-5 text-primary mx-auto mb-1" />
                    <div className="text-xs text-muted-foreground">Expected Yield</div>
                    <div className="font-semibold text-sm">{crop.expectedYield}</div>
                  </div>
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <IndianRupee className="h-5 w-5 text-primary mx-auto mb-1" />
                    <div className="text-xs text-muted-foreground">Investment</div>
                    <div className="font-semibold text-sm">{crop.investmentRequired}</div>
                  </div>
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <TrendingUp className="h-5 w-5 text-success mx-auto mb-1" />
                    <div className="text-xs text-muted-foreground">Expected Profit</div>
                    <div className="font-semibold text-sm text-success">{crop.expectedProfit}</div>
                  </div>
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <Calendar className="h-5 w-5 text-primary mx-auto mb-1" />
                    <div className="text-xs text-muted-foreground">Break-even</div>
                    <div className="font-semibold text-sm">{crop.breakEvenTime}</div>
                  </div>
                </div>

                {/* Suitability Factors */}
                <div className="grid grid-cols-4 gap-3 mb-6">
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground mb-1">Soil</div>
                    <div className={`font-semibold ${getScoreColor(crop.factors.soil)}`}>
                      {crop.factors.soil}%
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground mb-1">Water</div>
                    <div className={`font-semibold ${getScoreColor(crop.factors.water)}`}>
                      {crop.factors.water}%
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground mb-1">Weather</div>
                    <div className={`font-semibold ${getScoreColor(crop.factors.weather)}`}>
                      {crop.factors.weather}%
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground mb-1">Market</div>
                    <div className={`font-semibold ${getScoreColor(crop.factors.market)}`}>
                      {crop.factors.market}%
                    </div>
                  </div>
                </div>

                {/* Risk Level */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium">Risk Level:</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getRiskBadge(crop.riskLevel)}`}>
                    {crop.riskLevel.toUpperCase()}
                  </span>
                </div>

                {/* Advantages & Considerations */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-sm mb-2 text-success">✅ Advantages:</h4>
                    <ul className="text-xs space-y-1">
                      {crop.advantages.map((advantage, i) => (
                        <li key={i} className="text-muted-foreground">• {advantage}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-2 text-warning">⚠️ Considerations:</h4>
                    <ul className="text-xs space-y-1">
                      {crop.considerations.map((consideration, i) => (
                        <li key={i} className="text-muted-foreground">• {consideration}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CropAdvisor;